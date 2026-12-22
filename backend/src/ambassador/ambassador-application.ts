import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Injectable,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Throttle } from '@nestjs/throttler';
import { Prisma, Role } from '@prisma/client';
import { Transform, Type } from 'class-transformer';
import {
  IsEmail,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import { Roles } from '../auth/decorator/roles.decorator';
import { RolesGuard } from '../auth/guard/roles.guard';
import { PrismaService } from '../prisma/prisma.service';

/**
 * The paid ambassador program's applications (founder, 2026-12-22). Anyone can
 * apply at teyro.app/ambassadors/apply without an account; the team picks in
 * Teyro HQ → Ambassadors and contacts people themselves. Nothing is sent
 * automatically, and selecting someone doesn't create their tracked link
 * (src/partner/partners.ts).
 */

/** Keep in step with PLATFORMS in frontend/lib/ambassadors.ts. */
export const PLATFORMS = [
  'TIKTOK',
  'INSTAGRAM',
  'YOUTUBE',
  'FACEBOOK',
  'X',
  'LINKEDIN',
  'WHATSAPP',
  'NONE',
] as const;
export const APPLICATION_STATUSES = ['NEW', 'SELECTED', 'DECLINED'] as const;
type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

const PAGE = 50;
const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );

export class ApplyDto {
  @Trim() @IsString() @Length(2, 80) name!: string;
  @Trim() @IsEmail() @MaxLength(160) email!: string;
  @IsString() @Matches(/^\+[1-9]\d{7,14}$/) whatsapp!: string;
  @IsString() @Matches(/^[A-Z]{2}$/) country!: string;
  @IsIn(PLATFORMS) platform!: (typeof PLATFORMS)[number];
  @ValidateIf((o: ApplyDto) => o.platform !== 'NONE')
  @Trim()
  @IsString()
  @Length(2, 200)
  handle?: string;
  @Trim() @IsString() @Length(20, 1500) plan!: string;
  /** Honeypot: hidden on the page, so only scripts fill it in. */
  @IsOptional() @IsString() @MaxLength(500) website?: string;
}

export class ListDto {
  @IsOptional() @IsIn(APPLICATION_STATUSES) status?: ApplicationStatus;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) page?: number;
}

export class ReviewDto {
  @IsIn(APPLICATION_STATUSES) status!: ApplicationStatus;
}

@Injectable()
export class AmbassadorApplicationService {
  constructor(private readonly prisma: PrismaService) {}

  /** Always the same answer, so it can't be used to check who has applied. */
  async apply(dto: ApplyDto): Promise<{ ok: true }> {
    if (dto.website) return { ok: true };
    const email = dto.email.toLowerCase();
    const data = {
      name: dto.name,
      email,
      whatsapp: dto.whatsapp,
      country: dto.country,
      platform: dto.platform,
      handle: dto.platform === 'NONE' ? null : (dto.handle ?? null),
      plan: dto.plan,
    };
    // A double tap or a retry on a bad connection: the same words twice in a day.
    const twin = await this.prisma.ambassadorApplication.findFirst({
      where: {
        email,
        plan: dto.plan,
        createdAt: { gte: new Date(Date.now() - 86_400_000) },
      },
      select: { id: true },
    });
    if (!twin) await this.prisma.ambassadorApplication.create({ data });
    return { ok: true };
  }

  async list({ status, page = 1 }: ListDto) {
    const where: Prisma.AmbassadorApplicationWhereInput = status
      ? { status }
      : {};
    const [items, groups] = await Promise.all([
      this.prisma.ambassadorApplication.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * PAGE,
        take: PAGE,
      }),
      this.prisma.ambassadorApplication.groupBy({
        by: ['status'],
        _count: { _all: true },
      }),
    ]);
    const counts = Object.fromEntries(
      APPLICATION_STATUSES.map((s) => [
        s,
        groups.find((g) => g.status === s)?._count._all ?? 0,
      ]),
    ) as Record<ApplicationStatus, number>;
    const total = status
      ? counts[status]
      : counts.NEW + counts.SELECTED + counts.DECLINED;
    return {
      items,
      counts,
      total,
      page,
      pageCount: Math.max(1, Math.ceil(total / PAGE)),
    };
  }

  async review(id: string, status: ApplicationStatus, reviewerId: string) {
    const back = status === 'NEW';
    const { count } = await this.prisma.ambassadorApplication.updateMany({
      where: { id },
      data: {
        status,
        reviewedAt: back ? null : new Date(),
        reviewedById: back ? null : reviewerId,
      },
    });
    if (!count) throw new NotFoundException('That application is gone.');
    return { ok: true };
  }
}

/** Public: the form on teyro.app/ambassadors/apply. */
@Controller('ambassador/applications')
export class AmbassadorApplicationController {
  constructor(private readonly applications: AmbassadorApplicationService) {}

  // Roomy on purpose: visitors can reach us through the website's shared address.
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @HttpCode(HttpStatus.OK)
  @Post()
  apply(@Body() dto: ApplyDto) {
    return this.applications.apply(dto);
  }
}

/** Teyro HQ. The class-level @Roles is load-bearing: RolesGuard allows everything without it. */
@Controller('ambassador/admin/applications')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Role.ADMIN)
export class AmbassadorApplicationAdminController {
  constructor(private readonly applications: AmbassadorApplicationService) {}

  @Get()
  list(@Query() query: ListDto) {
    return this.applications.list(query);
  }

  @Patch(':id')
  review(
    @Req() req: { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ReviewDto,
  ) {
    return this.applications.review(id, dto.status, req.user.id);
  }
}
