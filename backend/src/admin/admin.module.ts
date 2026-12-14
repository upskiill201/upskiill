import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { CourseModule } from '../course/course.module';
import { CourseReviewModule } from '../course-review/course-review.module';
import { EarningsModule } from '../earnings/earnings.module';
import { CouponsModule } from '../coupons/coupons.module';
import { SiteModule } from '../site/site.module';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { AdminUsersService } from './admin-users.service';
import { AdminCoursesService } from './admin-courses.service';
import { AdminCreatorsService } from './admin-creators.service';
import { AdminPaymentsService } from './admin-payments.service';
import { AdminPayoutsService } from './admin-payouts.service';
import { AdminCouponsService } from './admin-coupons.service';
import { AdminInsightsService } from './admin-insights.service';
import { AdminRevenueService } from './admin-revenue.service';
import { AdminGrowthService } from './admin-growth.service';
import { ProPoolModule } from '../pro/pool/pro-pool.module';

@Module({
  // CourseModule is imported (not reimplemented) so publish/unpublish reuse
  // CourseService's existing quality-gate validation, CourseReviewModule so
  // review decisions reuse CourseReviewService, EarningsModule so the
  // creators Earnings tab and the Payments/Payouts modules all reuse
  // EarningsService (getAdminCreatorLedger, transitionPayout,
  // revealPayoutDetails) instead of re-deriving financial logic, and
  // CouponsModule so AdminCouponsService reuses
  // CouponsService.deriveCouponStatus()/getPlatformSettings() rather than
  // re-deriving coupon status — see admin-courses.service.ts,
  // admin-creators.service.ts, admin-payments.service.ts,
  // admin-payouts.service.ts, admin-coupons.service.ts.
  imports: [PrismaModule, CourseModule, CourseReviewModule, EarningsModule, CouponsModule, SiteModule, ProPoolModule],
  controllers: [AdminController],
  providers: [
    AdminService,
    AdminUsersService,
    AdminCoursesService,
    AdminCreatorsService,
    AdminPaymentsService,
    AdminPayoutsService,
    AdminCouponsService,
    AdminInsightsService,
    AdminRevenueService,
    AdminGrowthService,
  ],
})
export class AdminModule {}
