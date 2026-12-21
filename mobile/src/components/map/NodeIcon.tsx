/** The solid white marks on the lesson buttons: chunky, filled, drawn for Teyro (24 × 24). */
import { G, Path, Rect } from 'react-native-svg';

export type NodeIconName = 'star' | 'book' | 'dumbbell' | 'bulb' | 'headphones' | 'play' | 'code' | 'trophy' | 'medal' | 'lock' | 'check';

const round = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Drawn inside a 24 × 24 box; `ink` is the mark, `cut` the colour of the button behind it (for details cut into the mark). */
export function NodeIcon({ name, ink, cut }: { name: NodeIconName; ink: string; cut: string }) {
  switch (name) {
    case 'star':
      return <Path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill={ink} stroke={ink} strokeWidth={2.6} {...round} />;
    case 'book':
      return (
        <G>
          <Path d="M2.8 5.6c3.3-1.3 6.4-1 9.2 1 2.8-2 5.9-2.3 9.2-1v12.6c-3.3-1.2-6.4-.9-9.2 1.1-2.8-2-5.9-2.3-9.2-1.1z" fill={ink} stroke={ink} strokeWidth={1.6} {...round} />
          <Path d="M12 7.4v11.2" stroke={cut} strokeWidth={1.8} {...round} />
        </G>
      );
    case 'dumbbell':
      return (
        <G>
          <Rect x={2.2} y={8.6} width={3.6} height={6.8} rx={1.4} fill={ink} />
          <Rect x={5.2} y={6.2} width={4} height={11.6} rx={1.6} fill={ink} />
          <Rect x={14.8} y={6.2} width={4} height={11.6} rx={1.6} fill={ink} />
          <Rect x={18.2} y={8.6} width={3.6} height={6.8} rx={1.4} fill={ink} />
          <Rect x={8.6} y={10.6} width={6.8} height={2.8} rx={1} fill={ink} />
        </G>
      );
    case 'bulb':
      return (
        <G>
          <Path d="M12 2.6a7 7 0 0 0-4.2 12.6c.8.6 1.2 1.4 1.2 2.3h6c0-.9.4-1.7 1.2-2.3A7 7 0 0 0 12 2.6z" fill={ink} />
          <Rect x={9} y={18.6} width={6} height={2.8} rx={1.4} fill={ink} />
          <Path d="M9.6 9.2a2.8 2.8 0 0 1 2.4-2" stroke={cut} strokeWidth={1.7} fill="none" {...round} />
        </G>
      );
    case 'headphones':
      return (
        <G>
          <Path d="M4 15v-3a8 8 0 0 1 16 0v3" stroke={ink} strokeWidth={2.8} fill="none" {...round} />
          <Rect x={2.8} y={12.8} width={5.4} height={8} rx={2.2} fill={ink} />
          <Rect x={15.8} y={12.8} width={5.4} height={8} rx={2.2} fill={ink} />
        </G>
      );
    case 'play':
      return <Path d="M8 4.6v14.8L19.6 12z" fill={ink} stroke={ink} strokeWidth={3} {...round} />;
    case 'code':
      return <Path d="M8.4 6.4L3 12l5.4 5.6M15.6 6.4L21 12l-5.4 5.6M13.4 4.4l-2.8 15.2" stroke={ink} strokeWidth={2.9} fill="none" {...round} />;
    case 'trophy':
      return (
        <G>
          <Path d="M6.4 3.4h11.2v5.4a5.6 5.6 0 0 1-11.2 0z" fill={ink} />
          <Path d="M6.6 5.4H3.8v1.4a3.6 3.6 0 0 0 3.4 3.6M17.4 5.4h2.8v1.4a3.6 3.6 0 0 1-3.4 3.6" stroke={ink} strokeWidth={2} fill="none" {...round} />
          <Rect x={10.6} y={13.6} width={2.8} height={4} fill={ink} />
          <Rect x={7.2} y={17.6} width={9.6} height={3.2} rx={1.4} fill={ink} />
        </G>
      );
    case 'medal':
      return (
        <G>
          <Path d="M7.4 2.8h3.4l1.2 5-3 1.6zM16.6 2.8h-3.4l-1.2 5 3 1.6z" fill={ink} />
          <Path d="M12 8.6a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4z" fill={ink} />
          <Path d="M12 12.2l1.1 2.2 2.4.3-1.7 1.6.4 2.3L12 17.5l-2.2 1.1.4-2.3-1.7-1.6 2.4-.3z" fill={cut} />
        </G>
      );
    case 'lock':
      return (
        <G>
          <Path d="M7.6 10.4V8a4.4 4.4 0 0 1 8.8 0v2.4" stroke={ink} strokeWidth={2.8} fill="none" {...round} />
          <Rect x={4.6} y={10} width={14.8} height={11} rx={3.2} fill={ink} />
          <Rect x={10.8} y={13.6} width={2.4} height={4} rx={1.2} fill={cut} />
        </G>
      );
    case 'check':
      return <Path d="M4.6 12.6l4.6 4.6 10.2-10.4" stroke={ink} strokeWidth={3.8} fill="none" {...round} />;
  }
}
