import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Throttle } from '@nestjs/throttler';
import { Role } from '@prisma/client';
import { Roles } from '../auth/decorator/roles.decorator';
import { RolesGuard } from '../auth/guard/roles.guard';
import { PartnerService } from './partner.service';

const tzOf = (tz?: string) => {
  const n = Number(tz);
  return Number.isFinite(n) && Math.abs(n) <= 14 * 60 ? Math.round(n) : 0;
};

/** A creator's own dashboard: no account, just the private key in their link. */
@Controller('partners')
export class PartnerController {
  constructor(private readonly partners: PartnerService) {}

  /** GET /partners/:code/stats?key=…&tz=… */
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @Get(':code/stats')
  stats(@Param('code') code: string, @Query('key') key?: string, @Query('tz') tz?: string) {
    return this.partners.statsWithKey(code, key, tzOf(tz));
  }
}

/** Teyro HQ: every partner's tracked link and private dashboard link. */
@Controller('admin/partners')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Role.ADMIN)
export class PartnerAdminController {
  constructor(private readonly partners: PartnerService) {}

  @Get()
  list() {
    return this.partners.links();
  }
}
