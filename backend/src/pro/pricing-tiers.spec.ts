import { PRO_PRICES_MINOR, discountedMinor } from './pro.config';
import {
  asTier,
  countryFromCookies,
  normalizeCountry,
  TIER_PRICES_MINOR,
  tierAllowsOffers,
  tierForCountry,
  tierPriceMinor,
} from './pricing-tiers';
import {
  bountyCents,
  SCALED_TIER_BOUNTY,
  type Partner,
} from '../partner/partners';

describe('pricing tiers', () => {
  const saved = process.env.PRO_TIERED_PRICING;
  afterEach(() => {
    if (saved === undefined) delete process.env.PRO_TIERED_PRICING;
    else process.env.PRO_TIERED_PRICING = saved;
  });

  it("T1 is exactly today's price, so current subscribers never move", () => {
    expect(TIER_PRICES_MINOR.T1).toEqual(PRO_PRICES_MINOR);
  });

  it('prices the agreed tiers', () => {
    expect(TIER_PRICES_MINOR.T2).toEqual({ MONTHLY: 799, YEARLY: 3599 });
    expect(TIER_PRICES_MINOR.T3).toEqual({ MONTHLY: 399, YEARLY: 1799 });
  });

  it('puts key markets in the right tier', () => {
    delete process.env.PRO_TIERED_PRICING;
    for (const c of [
      'NG',
      'CM',
      'KE',
      'GH',
      'IN',
      'EG',
      'PH',
      'SN',
      'CI',
      'CD',
    ])
      expect(tierForCountry(c)).toBe('T3');
    for (const c of ['ZA', 'BR', 'MX', 'PL', 'SA'])
      expect(tierForCountry(c)).toBe('T2');
    for (const c of ['US', 'GB', 'DE', 'FR', 'CA', 'AU', 'AE'])
      expect(tierForCountry(c)).toBe('T1');
  });

  it('every Mobile Money country is T3', () => {
    for (const c of [
      'CM',
      'KE',
      'RW',
      'UG',
      'CI',
      'BJ',
      'SN',
      'SL',
      'BF',
      'CG',
      'ZM',
      'GA',
      'CD',
    ]) {
      expect(tierForCountry(c)).toBe('T3');
    }
  });

  it('an unknown, missing or junk country pays T1', () => {
    expect(tierForCountry(null)).toBe('T1');
    expect(tierForCountry('ZZ')).toBe('T1');
    expect(tierForCountry('XX')).toBe('T1');
    expect(tierForCountry('nigeria')).toBe('T1');
  });

  it('PRO_TIERED_PRICING=off puts everyone on T1', () => {
    process.env.PRO_TIERED_PRICING = 'off';
    expect(tierForCountry('NG')).toBe('T1');
    expect(tierForCountry('BR')).toBe('T1');
  });

  it('reads the country cookie and normalises codes', () => {
    expect(countryFromCookies({ teyro_country: 'ng' })).toBe('NG');
    expect(countryFromCookies({ teyro_country: '<script>' })).toBeNull();
    expect(countryFromCookies(undefined)).toBeNull();
    expect(normalizeCountry(' ke ')).toBe('KE');
  });

  it('stored tiers read back safely', () => {
    expect(asTier('T3')).toBe('T3');
    expect(asTier(null)).toBe('T1');
    expect(asTier('T9')).toBe('T1');
  });

  it("offers come off the learner's tier price, and T3 has none", () => {
    expect(discountedMinor('MONTHLY', 30, 'T2')).toBe(559);
    expect(discountedMinor('YEARLY', 30, 'T1')).toBe(4199);
    expect(tierPriceMinor('T3', 'YEARLY')).toBe(1799);
    expect(tierAllowsOffers('T3')).toBe(false);
    expect(tierAllowsOffers('T2')).toBe(true);
  });

  it('bounty: flat terms until a partner moves to the scaled ones', () => {
    const flat: Partner = {
      code: 'x',
      name: 'X',
      startsAt: '2026-12-01',
      bountyMonthlyCents: 500,
      bountyYearlyCents: 1800,
    };
    expect(bountyCents(flat, 'YEARLY', 'T3')).toBe(1800);
    const scaled: Partner = { ...flat, tierBounty: SCALED_TIER_BOUNTY };
    expect(bountyCents(scaled, 'MONTHLY', 'T1')).toBe(500);
    expect(bountyCents(scaled, 'MONTHLY', 'T2')).toBe(300);
    expect(bountyCents(scaled, 'YEARLY', 'T3')).toBe(550);
  });
});
