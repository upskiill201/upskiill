import { findCountries } from '~/shared/countries';
import { newDeviceId, SITE_STEP, SOURCES } from '../onboardingTrack';
import { STEPS } from '../onboarding';

jest.mock('../api', () => ({ api: jest.fn(() => Promise.resolve()) }));

describe('onboarding steps for Teyro HQ', () => {
  it('makes ids the server takes as version 4', () => {
    for (let i = 0; i < 50; i++) expect(newDeviceId()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
  it('names every app step the way the website does', () => {
    for (const s of STEPS) expect(SITE_STEP[s].id.length).toBeGreaterThan(0);
    // How they found us never stands between them and the first lesson.
    expect(STEPS.indexOf('source')).toBeGreaterThan(STEPS.indexOf('lesson'));
  });
  it('asks the same question the website asks', () => {
    expect(SOURCES.map((s) => s.id)).toEqual(['tiktok', 'instagram', 'youtube', 'google', 'friend', 'x', 'linkedin', 'app-store', 'other']);
  });
});

describe('finding a country', () => {
  it('ignores case and accents', () => {
    expect(findCountries('COTE')).toEqual(["Côte d'Ivoire"]);
    expect(findCountries('  ')).toContain('United States');
    expect(findCountries('zzz')).toEqual([]);
  });
});
