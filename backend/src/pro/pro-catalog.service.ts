import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import type { ProPlan } from '@prisma/client';
import {
  isFoundingOfferKind,
  PRO_EXIT_COUPON_ID,
  PRO_EXIT_OFFER,
  PRO_FOUNDING_COUPON_ID,
  PRO_FOUNDING_OFFER,
  PRO_PORTAL_CONFIG_KEY,
} from './pro.config';
import { type PricingTier, PRICING_TIERS, TIER_PRICE_LOOKUP_KEYS, TIER_PRICES_MINOR } from './pricing-tiers';
import { StripeProClient } from './stripe/stripe-pro.client';

const CACHE_MS = 10 * 60 * 1000;

/**
 * Resolves Pro's Stripe objects by lookup key / id, never by env price ids.
 * They are created by scripts/stripe-pro-bootstrap.ts. Fails closed: if the
 * live price doesn't match pro.config, checkout refuses rather than charge
 * an amount the paywall didn't show.
 */
@Injectable()
export class ProCatalogService {
  private readonly logger = new Logger(ProCatalogService.name);
  private prices: { at: number; byKey: Map<string, { id: string; amount: number | null; currency: string }> } | null =
    null;
  private portal: { at: number; byKey: Map<string, string> } | null = null;

  constructor(private readonly client: StripeProClient) {}

  /** Every Pro price Stripe has, by lookup key (cached ten minutes). */
  private async livePrices() {
    if (this.prices && Date.now() - this.prices.at < CACHE_MS) return this.prices.byKey;
    const keys = PRICING_TIERS.flatMap((t) => Object.values(TIER_PRICE_LOOKUP_KEYS[t]));
    const list = await this.client.stripe.prices.list({ lookup_keys: keys, active: true, limit: 100 });
    const byKey = new Map(
      list.data
        .filter((p) => p.lookup_key)
        .map((p) => [p.lookup_key!, { id: p.id, amount: p.unit_amount, currency: p.currency }] as const),
    );
    this.prices = { at: Date.now(), byKey };
    return byKey;
  }

  /**
   * The Stripe price for a plan in a tier. Fails closed: a price that is
   * missing or doesn't match pro.config / pricing-tiers is never charged.
   */
  async priceId(plan: ProPlan, tier: PricingTier = 'T1'): Promise<string> {
    const key = TIER_PRICE_LOOKUP_KEYS[tier][plan];
    const want = TIER_PRICES_MINOR[tier][plan];
    const price = (await this.livePrices()).get(key);
    if (!price || price.amount !== want || price.currency !== 'usd') {
      this.logger.error(`Pro price ${key} missing or not ${want} USD — run scripts/stripe-pro-bootstrap.ts`);
      throw new ServiceUnavailableException({
        code: 'PRO_CATALOG_UNAVAILABLE',
        message: 'Payments are not available right now. Please try again later.',
      });
    }
    return price.id;
  }

  /** Whether card checkout can charge this tier's prices right now. */
  async tierReady(tier: PricingTier): Promise<boolean> {
    if (tier === 'T1') return true;
    try {
      await Promise.all([this.priceId('MONTHLY', tier), this.priceId('YEARLY', tier)]);
      return true;
    } catch {
      return false;
    }
  }

  /** Plan and tier for a Stripe price id, or null when it isn't a Pro price. */
  async lookupPrice(priceId: string | null): Promise<{ plan: ProPlan; tier: PricingTier } | null> {
    if (!priceId) return null;
    try {
      for (const tier of PRICING_TIERS) {
        for (const plan of ['MONTHLY', 'YEARLY'] as ProPlan[]) {
          const p = (await this.livePrices()).get(TIER_PRICE_LOOKUP_KEYS[tier][plan]);
          if (p?.id === priceId) return { plan, tier };
        }
      }
    } catch {
      return null;
    }
    return null;
  }

  /** Plan for a Stripe price id, or null when it isn't a Pro price. */
  async planForPrice(priceId: string | null): Promise<ProPlan | null> {
    return (await this.lookupPrice(priceId))?.plan ?? null;
  }

  /** The exit-offer coupon, checked to never exceed the founder's 30% cap. */
  async exitCouponId(): Promise<string> {
    const coupon = await this.client.stripe.coupons.retrieve(PRO_EXIT_COUPON_ID);
    if (!coupon.valid || (coupon.percent_off ?? 0) > PRO_EXIT_OFFER.percentOff) {
      throw new ServiceUnavailableException({
        code: 'PRO_OFFER_UNAVAILABLE',
        message: 'This offer is not available right now.',
      });
    }
    return coupon.id;
  }

  /**
   * The founding coupon, checked to be the promised one: valid, never above
   * 30%, and "forever" so the price really holds for as long as they stay.
   */
  async foundingCouponId(): Promise<string> {
    const coupon = await this.client.stripe.coupons.retrieve(PRO_FOUNDING_COUPON_ID);
    if (!coupon.valid || (coupon.percent_off ?? 0) > PRO_FOUNDING_OFFER.percentOff || coupon.duration !== 'forever') {
      throw new ServiceUnavailableException({
        code: 'PRO_OFFER_UNAVAILABLE',
        message: 'This offer is not available right now.',
      });
    }
    return coupon.id;
  }

  /** The Stripe coupon for an offer row, by its kind. */
  couponIdFor(kind: string): Promise<string> {
    return isFoundingOfferKind(kind) ? this.foundingCouponId() : this.exitCouponId();
  }

  /** The Billing Portal configuration for a tier (falls back to T1's). */
  async portalConfigurationId(tier: PricingTier = 'T1'): Promise<string | null> {
    if (!this.portal || Date.now() - this.portal.at >= CACHE_MS) {
      const configs = await this.client.stripe.billingPortal.configurations.list({ limit: 100 });
      const byKey = new Map<string, string>();
      for (const c of configs.data) if (c.metadata?.teyro_key) byKey.set(c.metadata.teyro_key, c.id);
      this.portal = { at: Date.now(), byKey };
    }
    const key = tier === 'T1' ? PRO_PORTAL_CONFIG_KEY : `${PRO_PORTAL_CONFIG_KEY}_${tier.toLowerCase()}`;
    return this.portal.byKey.get(key) ?? this.portal.byKey.get(PRO_PORTAL_CONFIG_KEY) ?? null;
  }

}
