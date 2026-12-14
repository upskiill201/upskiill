import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
  UseGuards,
  Res,
  Req,
  Query,
  BadRequestException,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthGuard } from '@nestjs/passport';
import { ThrottlerGuard, Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyCodeDto, VerifyLinkDto } from './dto/verify-code.dto';
import { ResendVerificationDto } from './dto/resend-verification.dto';
import { BecomeCreatorDto } from './dto/become-creator.dto';
import { GetUser } from './decorator/get-user.decorator';
import type { User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { trialGateApplies } from '../user-onboarding/user-onboarding.service';
import { proLockFor } from '../pro/pro-required';

import { IsString, IsOptional, IsNotEmpty, IsIn, MinLength, IsObject } from 'class-validator';

export class FirebaseLoginDto {
  @IsString()
  @IsNotEmpty()
  idToken: string;

  // ADMIN is never a client-selectable role — validation rejects it with 400
  @IsIn(['STUDENT', 'INSTRUCTOR'])
  @IsString()
  @IsOptional()
  role?: string;

  @IsString()
  @IsOptional()
  draftId?: string;

  // Full onboarding answers — attached by Step 15 Google OAuth flow
  @IsObject()
  @IsOptional()
  onboarding?: Record<string, unknown>;
}

export class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  token: string;

  // Matches the signup password rule.
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  newPassword: string;
}

@UseGuards(ThrottlerGuard)
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly prisma: PrismaService,
  ) {}

  @Throttle({ default: { limit: 5, ttl: 900000 } }) // 5 per 15 mins
  @Post('signup')
  async signup(
    @Body() dto: SignupDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.signup(dto);
    // Unverified signups return no token (verification is still required).
    // The existing-account LINK branch does complete with a live session —
    // set the cookie so the creator isn't bounced to a login wall right
    // after activating their profile.
    const accessToken = (result as { access_token?: string }).access_token;
    if (accessToken) {
      this.setCookie(res, accessToken);
    }
    return this.withoutToken(result);
  }

  @Get('verify-email')
  verifyEmailRedirect(
    @Query('token') token: string,
    @Query('email') email: string,
    @Res() res: Response,
  ) {
    // Legacy emails pointed straight at the API origin, where any session
    // cookie would be set for the wrong domain and verification double-hashed
    // the token. Real verification now happens app-side: this page exchanges
    // the token via the proxied /api route so the cookie lands first-party.
    const appUrl = process.env.APP_URL || 'https://teyro.app';
    const params = new URLSearchParams();
    if (token) params.set('token', token);
    if (email) params.set('email', email);
    const query = params.toString();
    return res.redirect(`${appUrl}/verify-email${query ? `?${query}` : ''}`);
  }

  @Throttle({ default: { limit: 10, ttl: 900000 } }) // 10 per 15 mins
  @HttpCode(HttpStatus.OK)
  @Post('verify-link')
  async verifyLink(
    @Body() dto: VerifyLinkDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    // JSON contract: the app-origin /verify-email page POSTs here through the
    // proxied route so the session cookie lands first-party, then routes by
    // the returned role itself (INSTRUCTOR → creator onboarding, else
    // dashboard). A server-side 302 to appUrl would set nothing useful.
    const result = await this.authService.verifyCode(dto.email, dto.token);
    this.setCookie(res, result.access_token);
    return this.withoutToken(result);
  }

  /** Codes are 6 digits with a 10-minute TTL — cap guesses hard per IP. */
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @Post('verify-code')
  async verifyCode(
    @Body() dto: VerifyCodeDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.verifyCode(dto.email, dto.code);
    this.setCookie(res, result.access_token);
    return this.withoutToken(result);
  }

  @Throttle({ default: { limit: 3, ttl: 3600000 } }) // 3 per hour
  @Post('resend-verification')
  async resendVerification(@Body() dto: ResendVerificationDto) {
    return this.authService.resendVerification(dto.email);
  }

  @Throttle({ default: { limit: 10, ttl: 900000 } }) // 10 per 15 mins
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.login(dto);
    this.setCookie(res, result.access_token);
    return this.withoutToken(result);
  }

  @HttpCode(HttpStatus.OK)
  @Post('firebase')
  async firebaseLogin(
    @Body() dto: FirebaseLoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.firebaseSignIn(
      dto.idToken,
      dto.role || 'STUDENT',
      dto.draftId,
      dto.onboarding,
    );
    this.setCookie(res, result.access_token);
    return this.withoutToken(result);
  }

  @HttpCode(HttpStatus.OK)
  @Post('logout')
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    // Revoke first: clearing the cookie only helps this browser, while a copy
    // of the token elsewhere would have kept working for its full 7 days.
    await this.authService.revokeSession(
      (req as Request & { cookies?: Record<string, string> }).cookies?.access_token,
    );
    res.clearCookie('access_token', {
      path: '/',
    });
    return { message: 'Logged out successfully' };
  }

  /**
   * POST /auth/switch-role
   * Issues a fresh JWT for the requested role (STUDENT or INSTRUCTOR).
   * Only succeeds if the user has the corresponding access flag set.
   */
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @Post('switch-role')
  async switchRole(
    @Body('role') role: string,
    @GetUser() user: User,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.switchRole(user.id, role);
    this.setCookie(res, result.access_token);
    return this.withoutToken(result);
  }

  /**
   * POST /auth/become-creator
   * Adds a creator profile to the signed-in account (no second account, no
   * password prompt) and reissues the session cookie with the INSTRUCTOR role.
   */
  @Throttle({ default: { limit: 10, ttl: 900000 } }) // 10 per 15 mins
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @Post('become-creator')
  async becomeCreator(
    @GetUser() user: User,
    @Body() dto: BecomeCreatorDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.becomeCreator(user.id, dto.onboarding);
    this.setCookie(res, result.access_token);
    return this.withoutToken(result);
  }

  private setCookie(res: Response, token: string) {
    res.cookie('access_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/',
    });
  }

  /**
   * Strips access_token from response payload so it only travels in the
   * httpOnly cookie.
   */
  private withoutToken<T extends object>(result: T): Omit<T, 'access_token'> {
    const { access_token, ...safe } = result as Record<string, any>;
    return safe as Omit<T, 'access_token'>;
  }

  /**
   * GET /auth/me
   * Returns the authenticated user with their full profile joined.
   * Used by: Creator layout sidebar, Step 16 welcome screen, Settings page.
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  async getMe(
    @GetUser() user: User,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    // Every app open calls this — the natural place to slide the session.
    const fresh = await this.authService.refreshTokenIfStale(
      (req as Request & { cookies?: Record<string, string> }).cookies?.access_token,
      user,
    );
    if (fresh) this.setCookie(res, fresh);

    // Return enriched user with both profiles — not just the raw User row
    const enrichedUser = await this.prisma.user.findUnique({
      where: { id: user.id },
      include: { profile: true, studentProfile: true },
    });
    if (enrichedUser) {
      delete (enrichedUser as any).password;
      // Never send secrets back, even to their owner.
      delete (enrichedUser as any).verifyToken;
      delete (enrichedUser as any).tokenExpiry;
    }

    // Onboarding v3 progress, so the app can send a learner who signed up
    // mid-flow back to their step instead of dropping them in the app.
    // Only v3 sessions (they have a goal) are routed; older flows are done.
    const session = await this.prisma.onboardingSession.findUnique({
      where: { userId: user.id },
      select: { onboardingComplete: true, currentStep: true, answers: true },
    });
    const isV3 = !!(session?.answers as { goal?: unknown } | null)?.goal;
    // Teyro has no free plan for new accounts or lapsed trials/plans: the app
    // sends these learners to a paywall they can't close unless Pro is on.
    const lock = enrichedUser
      ? await proLockFor(this.prisma, { id: enrichedUser.id, role: enrichedUser.role, createdAt: enrichedUser.createdAt })
      : { required: false, trialEnded: false };
    return {
      ...enrichedUser,
      access: { proRequired: lock.required, trialEnded: lock.trialEnded },
      onboarding: session
        ? {
            complete: session.onboardingComplete,
            step: session.currentStep,
            version: isV3 ? 3 : 2,
            // New accounts only: the app's free-trial gate (OnboardingGate)
            // never touches anyone who was already in the app.
            trialRequired: trialGateApplies(enrichedUser?.createdAt),
          }
        : null,
    };
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('me/enrollments')
  async getMyEnrollments(@GetUser() user: User) {
    return this.authService.getMyEnrollments(user.id);
  }

  @Throttle({ default: { limit: 3, ttl: 3600000 } }) // 3 per hour
  @Post('forgot-password')
  async forgotPassword(
    @Body('email') email: string,
    @Body('role') role?: string,
  ) {
    if (!email) {
      return { message: 'If that email exists, a reset link has been sent.' };
    }
    return this.authService.forgotPassword(email, role);
  }

  @Get('validate-token')
  async validateResetToken(@Query('token') token: string) {
    if (!token) return { valid: false, reason: 'invalid' };
    return this.authService.validateResetToken(token);
  }

  @Throttle({ default: { limit: 10, ttl: 900000 } }) // 10 per 15 mins
  @Post('reset-password')
  async resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto.token, dto.newPassword);
  }

  /**
   * GET /auth/check-email?email=...
   * Real-time email duplicate check for the Step 15 signup form.
   * Called on email field blur — returns { exists: boolean }.
   */
  // Loose cap: it's a keystroke-level helper, but also an unauthenticated
  // existence oracle, so it must not be freely scriptable.
  @Throttle({ default: { limit: 20, ttl: 60000 } }) // 20 per minute
  @Get('check-email')
  async checkEmail(@Query('email') email: string) {
    if (!email) return { exists: false };
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      select: { id: true },
    });
    // Existence only: the role and verification flags it used to return told
    // anyone which emails belonged to creators, and no screen read them.
    return { exists: !!user };
  }
}
