import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import {
  ONBOARDING_LESSON_SETTLED,
  type OnboardingLessonSettledEvent,
} from '../onboarding-flow/onboarding-flow.service';
import { TestOutService } from '../originals/test-out.service';
import { ProgressService } from '../progress/progress.service';
import { StreakService } from '../streak/streak.service';
import { CourseService } from './course.service';

/**
 * Onboarding v3: what a learner did before signing up becomes real in their
 * new account, through the same code as the app, so XP, streaks, quests,
 * leagues and the first-lesson journey behave as if it happened in the app.
 *
 *   TASTE      enrol, lesson 1 is started (it opens on its questions next)
 *              and the streak starts: day 1 (founder, 2026-12-10)
 *   PLACEMENT  enrol, and the placement result places them in the course
 *   LESSON     enrol, and lesson 1 is complete (XP, streak day 1)
 */
@Injectable()
export class OnboardingLessonListener {
  private readonly logger = new Logger(OnboardingLessonListener.name);

  constructor(
    private readonly courses: CourseService,
    private readonly testOut: TestOutService,
    private readonly streak: StreakService,
    private readonly progress: ProgressService,
  ) {}

  @OnEvent(ONBOARDING_LESSON_SETTLED, { async: true, promisify: true })
  async settle(event: OnboardingLessonSettledEvent): Promise<void> {
    try {
      await this.courses.enrollInCourse(event.userId, event.courseId);

      // The gift for coming this far: enrolled, nothing played yet.
      if (event.mode === 'GIFT') return;

      if (event.mode === 'TASTE') {
        await this.courses.recordLessonOpen(event.userId, event.courseId, event.lessonId);
        // Day 1: the streak fields, then today's activity row, which is what
        // the streak calendar reads to draw the day as a lesson day.
        if (await this.streak.startFirstDay(event.userId)) {
          await this.progress.recordLearningActivity(
            event.userId,
            0,
            event.timezoneOffsetMinutes,
            event.timeSpentSeconds ?? 180,
          );
        }
        return;
      }

      if (event.mode === 'PLACEMENT') {
        if (!event.placement) return;
        await this.testOut.submit(event.userId, event.courseId, {
          mode: 'placement',
          targetSectionId: event.placement.targetSectionId,
          correct: event.placement.correct,
          total: event.placement.total,
        });
        return;
      }

      await this.courses.markLessonComplete(
        event.userId,
        event.courseId,
        event.lessonId,
        event.timezoneOffsetMinutes,
        false,
        event.timeSpentSeconds,
        undefined,
        event.quizScorePct,
        event.correctAnswers,
        undefined,
        { bestCombo: event.bestCombo ?? 0, hintsUsed: 0, skipped: 0 },
      );
    } catch (err) {
      this.logger.error(
        `Onboarding ${event.mode} for ${event.userId} (${event.courseId}/${event.lessonId}) did not settle: ${(err as Error).message}`,
      );
    }
  }
}
