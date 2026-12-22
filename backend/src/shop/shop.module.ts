import { Module } from '@nestjs/common';
import { ShopService } from './shop.service';
import { ShopController } from './shop.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { StreakModule } from '../streak/streak.module';
import { ProAccessModule } from '../pro/pro-access.module';

@Module({
  imports: [PrismaModule, AuthModule, StreakModule, ProAccessModule],
  controllers: [ShopController],
  providers: [ShopService],
  exports: [ShopService],
})
export class ShopModule {}
