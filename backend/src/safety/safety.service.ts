import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { pairKeyOf } from '../network/network.constants';
import { SupportService } from '../support/support.service';
import type { ReportDto, ReportReason, ReportTarget } from './safety.dto';

const WHAT: Record<ReportTarget, string> = {
  USER: 'a learner',
  POST: 'a community post',
  COMMENT: 'a comment',
  ACTIVITY: 'a feed card',
  SQUAD: 'a squad',
};
const WHY: Record<ReportReason, string> = {
  UNKIND: 'Unkind or bullying',
  SPAM: 'Spam or selling',
  UNSAFE: 'Unsafe or not okay for learners',
  OTHER: 'Something else',
};

/**
 * What the App Store asks of any app where people post: a way to report it,
 * and a way to block who wrote it. Reports open a conversation in the support
 * inbox, so the team sees them where it already works, and can answer.
 */
@Injectable()
export class SafetyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly support: SupportService,
  ) {}

  async report(userId: string, dto: ReportDto) {
    const seen = await this.find(dto.target, dto.targetId);
    if (!seen) throw new NotFoundException('That is already gone.');
    const ticket = await this.support.create(userId, {
      audience: 'LEARNER',
      kind: 'HELP',
      subject: `Report: ${WHAT[dto.target]}`,
      message: [
        `I'm reporting ${WHAT[dto.target]}.`,
        `Why: ${WHY[dto.reason]}`,
        ...(dto.note?.trim() ? [`More: ${dto.note.trim()}`] : []),
        `Written by: ${seen.by}`,
        `Id: ${dto.targetId}`,
        ...(seen.text ? [`What it said: ${seen.text.slice(0, 600)}`] : []),
      ].join('\n'),
    });
    return { reported: true, reference: ticket.publicId };
  }

  async blocked(userId: string) {
    const rows = await this.prisma.userBlock.findMany({
      where: { blockerId: userId },
      orderBy: { createdAt: 'desc' },
      select: {
        blocked: { select: { id: true, fullName: true, avatarUrl: true, profile: { select: { avatarUrl: true } } } },
      },
    });
    return {
      people: rows.map(({ blocked: b }) => ({
        id: b.id,
        name: b.fullName ?? 'Learner',
        avatar: b.profile?.avatarUrl ?? b.avatarUrl ?? null,
      })),
    };
  }

  /** Blocking also ends the friendship, both ways. */
  async block(userId: string, targetId: string) {
    if (userId === targetId) throw new BadRequestException("You can't block yourself.");
    const target = await this.prisma.user.findUnique({ where: { id: targetId }, select: { id: true } });
    if (!target) throw new NotFoundException('Learner not found.');
    await this.prisma.$transaction([
      this.prisma.userBlock.upsert({
        where: { blockerId_blockedId: { blockerId: userId, blockedId: targetId } },
        create: { blockerId: userId, blockedId: targetId },
        update: {},
      }),
      this.prisma.studyBuddy.deleteMany({ where: { pairKey: pairKeyOf(userId, targetId) } }),
      this.prisma.userFollow.deleteMany({
        where: {
          OR: [
            { followerId: userId, followingId: targetId },
            { followerId: targetId, followingId: userId },
          ],
        },
      }),
    ]);
    return { blocked: true };
  }

  async unblock(userId: string, targetId: string) {
    await this.prisma.userBlock.deleteMany({ where: { blockerId: userId, blockedId: targetId } });
    return { blocked: false };
  }

  private async find(target: ReportTarget, id: string): Promise<{ by: string; text: string | null } | null> {
    const who = (u: { fullName: string | null } | null, userId: string) => `${u?.fullName ?? 'Learner'} (${userId})`;
    switch (target) {
      case 'USER': {
        const u = await this.prisma.user.findUnique({ where: { id }, select: { fullName: true, profile: { select: { bio: true } } } });
        return u && { by: who(u, id), text: u.profile?.bio ?? null };
      }
      case 'POST': {
        const p = await this.prisma.post.findUnique({ where: { id }, select: { userId: true, title: true, contentText: true, user: { select: { fullName: true } } } });
        return p && { by: who(p.user, p.userId), text: [p.title, p.contentText].filter(Boolean).join('\n') };
      }
      case 'COMMENT': {
        const c = await this.prisma.comment.findUnique({ where: { id }, select: { userId: true, contentText: true, user: { select: { fullName: true } } } });
        return c && { by: who(c.user, c.userId), text: c.contentText };
      }
      case 'ACTIVITY': {
        const a = await this.prisma.activityFeed.findUnique({ where: { id }, select: { userId: true, activityType: true, metadata: true, user: { select: { fullName: true } } } });
        return a && { by: who(a.user, a.userId), text: `${a.activityType} ${JSON.stringify(a.metadata ?? {})}` };
      }
      case 'SQUAD': {
        const s = await this.prisma.squad.findUnique({ where: { id }, select: { name: true } });
        return s && { by: 'A squad', text: s.name };
      }
    }
  }
}
