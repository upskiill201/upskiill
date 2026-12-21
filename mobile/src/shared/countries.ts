/** The website's country list for a profile's location (EditProfileModal.tsx). */
export const COUNTRIES = [
  'Algeria', 'Argentina', 'Australia', 'Bangladesh', 'Brazil', 'Cameroon', 'Canada', 'China', 'Colombia',
  'Congo', "Côte d'Ivoire", 'Egypt', 'Ethiopia', 'France', 'Gabon', 'Germany', 'Ghana', 'India', 'Indonesia',
  'Italy', 'Japan', 'Kenya', 'Malaysia', 'Mexico', 'Morocco', 'Nepal', 'Netherlands', 'Nigeria', 'Pakistan',
  'Peru', 'Philippines', 'Poland', 'Rwanda', 'Saudi Arabia', 'Senegal', 'Sierra Leone', 'Singapore',
  'South Africa', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Tanzania', 'Thailand', 'Turkey', 'Uganda',
  'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Vietnam', 'Zambia', 'Zimbabwe',
];

/** Ignores case and accents, so "cote" finds Côte d'Ivoire. */
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const findCountries = (query: string) => {
  const q = plain(query.trim());
  return q ? COUNTRIES.filter((c) => plain(c).includes(q)) : COUNTRIES;
};
