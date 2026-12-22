import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Throttle } from '@nestjs/throttler';
import { ReportDto } from './safety.dto';
import { SafetyService } from './safety.service';

@Controller('safety')
@UseGuards(AuthGuard('jwt'))
export class SafetyController {
  constructor(private readonly safety: SafetyService) {}

  @Throttle({ default: { limit: 20, ttl: 3_600_000 } })
  @Post('reports')
  report(@Req() req: any, @Body() dto: ReportDto) {
    return this.safety.report(req.user.id as string, dto);
  }

  @Get('blocks')
  blocked(@Req() req: any) {
    return this.safety.blocked(req.user.id as string);
  }

  @Post('blocks/:userId')
  block(@Req() req: any, @Param('userId') userId: string) {
    return this.safety.block(req.user.id as string, userId);
  }

  @Delete('blocks/:userId')
  unblock(@Req() req: any, @Param('userId') userId: string) {
    return this.safety.unblock(req.user.id as string, userId);
  }
}
