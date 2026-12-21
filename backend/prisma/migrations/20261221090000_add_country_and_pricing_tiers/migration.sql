-- Type: ADDITIVE ONLY
-- Prices by country (founder, 2026-12-21): three price tiers for Teyro Pro,
-- and the visitor's country on onboarding and paywall events so Teyro HQ can
-- show onboarding, trials and payments by country. Nullable columns only;
-- existing rows are untouched (null tier = today's prices, T1).
--
-- Rollback:
--   ALTER TABLE "User" DROP COLUMN IF EXISTS "signupCountry";
--   ALTER TABLE "paywall_events" DROP COLUMN IF EXISTS "country";
--   ALTER TABLE "onboarding_events" DROP COLUMN IF EXISTS "country";
--   ALTER TABLE "pro_checkout_attempts" DROP COLUMN IF EXISTS "pricingTier", DROP COLUMN IF EXISTS "pricingCountry";
--   ALTER TABLE "pro_subscriptions" DROP COLUMN IF EXISTS "pricingTier", DROP COLUMN IF EXISTS "pricingCountry";

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "signupCountry" TEXT;
ALTER TABLE "paywall_events" ADD COLUMN IF NOT EXISTS "country" TEXT;
ALTER TABLE "onboarding_events" ADD COLUMN IF NOT EXISTS "country" TEXT;
ALTER TABLE "pro_checkout_attempts" ADD COLUMN IF NOT EXISTS "pricingTier" TEXT;
ALTER TABLE "pro_checkout_attempts" ADD COLUMN IF NOT EXISTS "pricingCountry" TEXT;
ALTER TABLE "pro_subscriptions" ADD COLUMN IF NOT EXISTS "pricingTier" TEXT;
ALTER TABLE "pro_subscriptions" ADD COLUMN IF NOT EXISTS "pricingCountry" TEXT;
