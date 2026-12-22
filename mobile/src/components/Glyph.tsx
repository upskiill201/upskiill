/**
 * Teyro's own UI glyphs, the same drawings as the website's
 * (frontend/components/art/Glyph.tsx). Never an icon pack.
 */
import type { ReactNode } from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { color as tokens } from '~/theme/tokens';

const shapes = {
  back: () => <Path d="M19.5 12H5.5M11.5 5.5L5 12l6.5 6.5" />,
  close: () => <Path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  check: () => <Path d="M5 12.6l4.6 4.6L19.2 7.4" />,
  chevron: () => <Path d="M9.5 5.5L16 12l-6.5 6.5" />,
  chevronDown: () => <Path d="M5.5 9.5L12 16l6.5-6.5" />,
  arrowDown: () => <Path d="M12 4.5v14M6.5 13l5.5 5.5 5.5-5.5" />,
  arrowUp: () => <Path d="M12 19.5v-14M6.5 11L12 5.5l5.5 5.5" />,
  plus: () => <Path d="M12 5v14M5 12h14" />,
  code: () => <Path d="M8.5 6.8L3.6 12l4.9 5.2M15.5 6.8l4.9 5.2-4.9 5.2" />,
  eye: (c: string) => (
    <>
      <Path d="M2.5 12S6.2 5.5 12 5.5 21.5 12 21.5 12 17.8 18.5 12 18.5 2.5 12 2.5 12Z" />
      <Circle cx="12" cy="12" r="3" fill={c} stroke="none" />
    </>
  ),
  eyeOff: () => (
    <>
      <Path d="M2.5 12S6.2 5.5 12 5.5 21.5 12 21.5 12 17.8 18.5 12 18.5 2.5 12 2.5 12Z" />
      <Path d="M4.5 4.5l15 15" />
    </>
  ),
  lock: (c: string) => (
    <>
      <Rect x="4.5" y="10.5" width="15" height="10" rx="3" fill={c} stroke="none" />
      <Path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  star: (c: string) => <Path d="M12 3L14.6 9L21.1 9.6L16.2 14L17.6 20.4L12 17L6.4 20.4L7.8 14L2.9 9.6L9.4 9Z" fill={c} />,
  book: (c: string) => (
    <>
      <Path d="M3.5 6c3-1.3 5.8-1.1 8.5 1v12.5c-2.7-2-5.5-2.2-8.5-1Z" fill={c} />
      <Path d="M20.5 6c-3-1.3-5.8-1.1-8.5 1v12.5c2.7-2 5.5-2.2 8.5-1Z" fill={c} />
    </>
  ),
  headphones: (c: string) => (
    <>
      <Path d="M4.6 15.5v-3a7.4 7.4 0 0 1 14.8 0v3" />
      <Rect x="3" y="13.6" width="4.6" height="7" rx="2" fill={c} />
      <Rect x="16.4" y="13.6" width="4.6" height="7" rx="2" fill={c} />
    </>
  ),
  dumbbell: (c: string) => (
    <>
      <Rect x="2.6" y="9.2" width="2.6" height="5.6" rx="1" fill={c} />
      <Rect x="5.8" y="6.4" width="3.2" height="11.2" rx="1.2" fill={c} />
      <Rect x="15" y="6.4" width="3.2" height="11.2" rx="1.2" fill={c} />
      <Rect x="18.8" y="9.2" width="2.6" height="5.6" rx="1" fill={c} />
      <Path d="M9 12h6" />
    </>
  ),
  bulb: (c: string) => (
    <>
      <Path d="M12 3a6.4 6.4 0 0 0-3.9 11.5c.9.7 1.4 1.5 1.4 2.5h5c0-1 .5-1.8 1.4-2.5A6.4 6.4 0 0 0 12 3Z" fill={c} />
      <Path d="M10 20.6h4" />
    </>
  ),
  trophy: (c: string) => <Path d="M6.6 2.4H17.4A1.2 1.2 0 0 1 18.6 3.6V4.4H20.6A1.6 1.6 0 0 1 22.2 6C22.2 9.4 20.4 11.6 17.5 12.1A6.5 6.5 0 0 1 13.4 14.7V17.4H15.2A2.2 2.2 0 0 1 17.4 19.6V20.4A1.2 1.2 0 0 1 16.2 21.6H7.8A1.2 1.2 0 0 1 6.6 20.4V19.6A2.2 2.2 0 0 1 8.8 17.4H10.6V14.7A6.5 6.5 0 0 1 6.5 12.1C3.6 11.6 1.8 9.4 1.8 6A1.6 1.6 0 0 1 3.4 4.4H5.4V3.6A1.2 1.2 0 0 1 6.6 2.4ZM5.4 6.8H4.2C4.4 8.3 5 9.2 5.8 9.6A8 8 0 0 1 5.4 6.8ZM18.6 6.8A8 8 0 0 1 18.2 9.6C19 9.2 19.6 8.3 19.8 6.8Z" fill={c} fillRule="evenodd" stroke="none" />,
  medal: (c: string) => <Path d="M5.2 1.8H9.4A1 1 0 0 1 10.3 2.4L12 6.2L13.7 2.4A1 1 0 0 1 14.6 1.8H18.8A1 1 0 0 1 19.7 3.2L16.9 9A7.2 7.2 0 1 1 7.1 9L4.3 3.2A1 1 0 0 1 5.2 1.8ZM12 10.8L10.9 13.2L8.3 13.5L10.2 15.3L9.7 17.9L12 16.6L14.3 17.9L13.8 15.3L15.7 13.5L13.1 13.2Z" fill={c} fillRule="evenodd" stroke="none" />,
  sprout: (c: string) => (
    <>
      <Path d="M12 20.5v-8" />
      <Path d="M12 12.6C12 8.4 9 6 4.6 6c0 4.4 2.8 6.6 7.4 6.6Z" fill={c} />
      <Path d="M12 10.6c.2-3.6 2.8-5.8 7.4-5.6-.2 3.8-2.8 5.8-7.4 5.6Z" fill={c} />
    </>
  ),
  trees: (c: string) => (
    <>
      <Path d="M8 3.6L3 13h10Z" fill={c} />
      <Path d="M8 13v7" />
      <Path d="M16.4 7.4L12.4 15h8Z" fill={c} />
      <Path d="M16.4 15v5.2" />
    </>
  ),
  mountain: (c: string) => <Path d="M2.6 19.4L9 8.2l3.4 5.4 2.4-3.4 6.6 9.2Z" fill={c} />,
  mountainSnow: (c: string) => <Path d="M9.2 4.6A1.8 1.8 0 0 1 12.3 4.6L15.6 10.1L16.6 8.7A1.6 1.6 0 0 1 19.2 8.7L23 17.8A1.8 1.8 0 0 1 21.4 20.4H2.6A1.8 1.8 0 0 1 1 17.7ZM10.7 6.8L7.7 11.9L9.2 12.9L10.7 11.5L12.2 12.9L13.7 11.9Z" fill={c} fillRule="evenodd" stroke="none" />,
  flag: (c: string) => (
    <>
      <Path d="M6 21V4" />
      <Path d="M6 4.6h11l-2.4 4.2L17 13H6Z" fill={c} />
    </>
  ),
  play: (c: string) => <Path d="M8.5 5.8v12.4L18.4 12Z" fill={c} />,
  refresh: () => (
    <>
      <Path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
      <Path d="M19.6 4.2v4.4h-4.4" />
    </>
  ),
  heart: (c: string) => <Path d="M12 20s-8-4.6-8-10.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6C20 15.4 12 20 12 20Z" fill={c} />,
  flame: (c: string) => <Path d="M12.7 1.6C13.2 5.8 20 8 20 14.4C20 19 16.5 22.2 12 22.2C7.5 22.2 4 19 4 14.4C4 11.2 5.6 9.2 7 6.8C7.8 8.8 8.9 9.8 10 9.4C11.8 8.6 11 4.8 12.7 1.6ZM12.3 12.4C11.7 14.6 9 15.2 9 17.4C9 19.1 10.3 20.2 12 20.2C13.7 20.2 15 19.1 15 17.4C15 15.2 12.9 14.6 12.3 12.4Z" fill={c} fillRule="evenodd" stroke="none" />,
  snowflake: () => <Path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.6 4.6L12 6.6l2.4-2M9.6 19.4l2.4-2 2.4 2" />,
  wrench: (c: string) => <Path d="M15.5 1.9C16.7 1.8 17.8 2 18.8 2.5A0.8 0.8 0 0 1 19 3.8L15.9 6.9L17.1 8.1L20.2 5A0.8 0.8 0 0 1 21.5 5.2A6.2 6.2 0 0 1 13.9 13.6L7.3 20.2A2.8 2.8 0 0 1 3.3 16.2L10 9.6A6.2 6.2 0 0 1 15.5 1.9ZM5.3 17.4A1.2 1.2 0 1 0 5.3 19.2A1.2 1.2 0 0 0 5.3 17.4Z" fill={c} fillRule="evenodd" stroke="none" />,
  users: (c: string) => (
    <>
      <Circle cx="9" cy="8" r="3.6" fill={c} />
      <Path d="M2.6 20a6.4 6.4 0 0 1 12.8 0Z" fill={c} />
      <Path d="M15.8 4.8a3.4 3.4 0 0 1 0 6.4M17.8 13.8a6.2 6.2 0 0 1 3.6 5.8" />
    </>
  ),
  clock: (c: string) => (
    <>
      <Circle cx="12" cy="12" r="9.5" fill={c} stroke="none" />
      <Path d="M12 7.4V12l3.2 2.2" stroke={tokens.white} strokeWidth={2.6} />
    </>
  ),
  gear: (c: string) => <Path d="M10.3 1.8H13.7A1 1 0 0 1 14.7 2.6L15.1 4.7L16.9 5.7L18.9 5A1 1 0 0 1 20.1 5.4L21.8 8.4A1 1 0 0 1 21.6 9.7L20 11V13L21.6 14.3A1 1 0 0 1 21.8 15.6L20.1 18.6A1 1 0 0 1 18.9 19L16.9 18.3L15.1 19.3L14.7 21.4A1 1 0 0 1 13.7 22.2H10.3A1 1 0 0 1 9.3 21.4L8.9 19.3L7.1 18.3L5.1 19A1 1 0 0 1 3.9 18.6L2.2 15.6A1 1 0 0 1 2.4 14.3L4 13V11L2.4 9.7A1 1 0 0 1 2.2 8.4L3.9 5.4A1 1 0 0 1 5.1 5L7.1 5.7L8.9 4.7L9.3 2.6A1 1 0 0 1 10.3 1.8ZM12 8.2A3.8 3.8 0 1 0 12 15.8A3.8 3.8 0 0 0 12 8.2Z" fill={c} fillRule="evenodd" stroke="none" />,
  pencil: (c: string) => <Path d="M15.3 3.3A2.6 2.6 0 0 1 19 3.3L20.7 5A2.6 2.6 0 0 1 20.7 8.7L19.3 10.1L13.9 4.7ZM12.5 6.1L17.9 11.5L9.3 20.1A2 2 0 0 1 8.3 20.6L4.2 21.5A1.4 1.4 0 0 1 2.5 19.8L3.4 15.7A2 2 0 0 1 3.9 14.7Z" fill={c} fillRule="evenodd" stroke="none" />,
  send: (c: string) => <Path d="M4.2 3.4L21 11a1.1 1.1 0 0 1 0 2L4.2 20.6A1.2 1.2 0 0 1 2.6 19.1L5 13.4L13 12L5 10.6L2.6 4.9A1.2 1.2 0 0 1 4.2 3.4Z" fill={c} stroke="none" />,
  share: () => (
    <>
      <Path d="M12 15V3.6M7.4 7.6L12 3.2l4.6 4.4" />
      <Path d="M5 12.4v5.4A2.8 2.8 0 0 0 7.8 20.6h8.4a2.8 2.8 0 0 0 2.8-2.8v-5.4" />
    </>
  ),
  more: (c: string) => (
    <>
      <Circle cx="5" cy="12" r="2.3" fill={c} stroke="none" />
      <Circle cx="12" cy="12" r="2.3" fill={c} stroke="none" />
      <Circle cx="19" cy="12" r="2.3" fill={c} stroke="none" />
    </>
  ),
  image: (c: string) => (
    <>
      <Rect x="3.4" y="4.6" width="17.2" height="14.8" rx="3" />
      <Circle cx="9" cy="9.8" r="1.9" fill={c} stroke="none" />
      <Path d="M4 17.4l5-4.6 3.4 3 2.8-2.6 4.8 4.4" />
    </>
  ),
  bubble: (c: string) => <Path d="M4 6.6A2.6 2.6 0 0 1 6.6 4h10.8A2.6 2.6 0 0 1 20 6.6v7.8a2.6 2.6 0 0 1-2.6 2.6H11l-5 3.6V17A2.6 2.6 0 0 1 4 14.4Z" fill={c} />,
  userPlus: (c: string) => (
    <>
      <Circle cx="9.5" cy="8" r="4" fill={c} />
      <Path d="M2.8 20.4a6.8 6.8 0 0 1 13.4 0Z" fill={c} />
      <Path d="M19 7.6v6M16 10.6h6" />
    </>
  ),
  search: () => (
    <>
      <Circle cx="10.6" cy="10.6" r="6.4" />
      <Path d="M15.4 15.4l4.6 4.6" />
    </>
  ),
  bookmark: (c: string) => <Path d="M7.2 3.8h9.6a1.2 1.2 0 0 1 1.2 1.2v15.2l-6-4.4-6 4.4V5a1.2 1.2 0 0 1 1.2-1.2Z" fill={c} />,
  pin: (c: string) => (
    <>
      <Path d="M9 3.6h6l-1.2 5.2 3.6 3.6v1.6H6.6v-1.6l3.6-3.6Z" fill={c} />
      <Path d="M12 14v6.4" />
    </>
  ),
  chevronUp: () => <Path d="M5.5 14.5L12 8l6.5 6.5" />,
} satisfies Record<string, (c: string) => ReactNode>;

export type GlyphName = keyof typeof shapes;

export function Glyph({ name, size = 24, strokeWidth = 3, color = tokens.ink }: { name: GlyphName; size?: number; strokeWidth?: number; color?: string }) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" accessible={false}>
      {shapes[name](color)}
    </Svg>
  );
}
