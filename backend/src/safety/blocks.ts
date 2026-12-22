import { ConflictException } from '@nestjs/common';
import type { PrismaService } from '../prisma/prisma.service';

/**
 * Refuses when either person has blocked the other. The words never say who
 * blocked whom: being blocked isn't announced.
 */
export async function assertNotBlocked(prisma: PrismaService, a: string, b: string) {
  const row = await prisma.userBlock.findFirst({
    where: {
      OR: [
        { blockerId: a, blockedId: b },
        { blockerId: b, blockedId: a },
      ],
    },
    select: { blockerId: true },
  });
  if (row) throw new ConflictException("You can't connect with this learner.");
}
