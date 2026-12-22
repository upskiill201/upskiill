import { IsIn, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export const REPORT_TARGETS = ['USER', 'POST', 'COMMENT', 'ACTIVITY', 'SQUAD'] as const;
export const REPORT_REASONS = ['UNKIND', 'SPAM', 'UNSAFE', 'OTHER'] as const;
export type ReportTarget = (typeof REPORT_TARGETS)[number];
export type ReportReason = (typeof REPORT_REASONS)[number];

export class ReportDto {
  @IsIn(REPORT_TARGETS)
  target: ReportTarget;

  @IsString()
  @Length(1, 100)
  targetId: string;

  @IsIn(REPORT_REASONS)
  reason: ReportReason;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  note?: string;
}
