import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { StorageModule } from '../storage/storage.module';
import { StripeProClient } from '../pro/stripe/stripe-pro.client';
import { AccountDeletionService } from './account-deletion.service';

@Module({
  imports: [PrismaModule, JwtModule, StorageModule],
  controllers: [ProfileController],
  // StripeProClient has no dependencies. Importing ProModule for it would close
  // a circle: AuthModule already imports this one.
  providers: [ProfileService, AccountDeletionService, StripeProClient],
  exports: [ProfileService], // Exported so AuthService can call hydrateFromOnboarding
})
export class ProfileModule {}
