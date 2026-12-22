/**
 * The homepage, by either of its names. When Vercel rebuilds a page on its
 * hourly timer, usePathname() reads "/index" there instead of "/", so a check
 * for "/" alone brought the site header and footer back on the live homepage.
 */
export const isHomePath = (pathname: string | null | undefined) => pathname === '/' || pathname === '/index';
