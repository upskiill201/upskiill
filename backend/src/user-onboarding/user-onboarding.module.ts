import { Module } from '@nestjs/common';
import { UserOnboardingController } from './user-onboarding.controller';
import { UserOnboardingService } from './user-onboarding.service';
import { PrismaModule } from '../prisma/prisma.module';
import { OnboardingFlowModule } from '../onboarding-flow/onboarding-flow.module';
import { ProAccessModule } from '../pro/pro-access.module';

@Module({
  imports: [PrismaModule, OnboardingFlowModule, ProAccessModule],
  controllers: [UserOnboardingController],
  providers: [UserOnboardingService],
  exports: [UserOnboardingService],
})
export class UserOnboardingModule {}
