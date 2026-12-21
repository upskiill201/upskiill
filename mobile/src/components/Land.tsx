/** A stretch of one unit's land: ground, winding road and scenery. */
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Ellipse, G, Path } from 'react-native-svg';
import { hashSeed, scatterProps, seeded, smoothPath, walkedTo, type LandId, type Prop, type Pt, type UnitLayout } from '@/lib/path/journey';
import type { PathUnit } from '@/lib/path/model';
import { LAND } from '~/theme/lands';
import { Castle, Cottage, PropAt } from './Scenery';

const LANDMARK_R = 58;
/** The tallest drawing, so a prop is kept in every row it reaches into. */
const REACH = 120;

interface Scene {
  cottage: Pt | null;
  castle: Pt | null;
  props: Prop[];
  patches: (Pt & { rx: number })[];
  ahead: string;
  behind: string;
}

/** Tey stands on the side of the road with more room. */
export const teySide = (nodeX: number): 1 | -1 => (nodeX > 0 ? -1 : 1);

// A unit's scenery is worked out once and shared by all its rows.
const scenes = new Map<string, Scene>();

function sceneFor(unit: PathUnit, land: LandId, layout: UnitLayout, width: number, isLast: boolean): Scene {
  const walked = walkedTo(unit);
  const key = `${unit.sectionId}:${walked}:${layout.height}:${width}:${isLast}`;
  const held = scenes.get(key);
  if (held) return held;

  const seed = hashSeed(unit.sectionId);
  const half = width / 2;
  const cottage = unit.unitNumber === 1 ? { x: -half + 56, y: 104 } : null;
  const castle = isLast ? { x: layout.chest.x > 0 ? -half + 64 : half - 64, y: layout.chest.y + 70 } : null;
  const at = unit.nodes.findIndex((n) => n.state === 'current' || n.state === 'paywalled');
  const start = layout.nodes[at];
  const keepouts = [
    ...[cottage, castle].flatMap((m) => (m ? [{ x: m.x, y: m.y - 40, r: LANDMARK_R }] : [])),
    // Room for the START bubble and for Tey beside the lesson.
    ...(start ? [{ x: start.x, y: start.y - 30, r: 50 }, { x: teySide(start.x) * (half - 58), y: start.y + 30, r: 62 }] : []),
  ];
  const rand = seeded(seed ^ 0x9e37);
  const scene: Scene = {
    cottage,
    castle,
    props: scatterProps({ seed, land, layout, halfWidth: half, roadClear: 26, keepouts }),
    patches: Array.from({ length: Math.round(layout.height / 260) }, () => ({ x: (rand() - 0.5) * width, y: rand() * layout.height, rx: 46 + rand() * 50 })),
    ahead: smoothPath(layout.trail, walked),
    behind: smoothPath(layout.trail, 0, walked),
  };
  if (scenes.size > 40) scenes.clear();
  scenes.set(key, scene);
  return scene;
}

interface LandProps {
  unit: PathUnit;
  land: LandId;
  layout: UnitLayout;
  width: number;
  top: number;
  height: number;
  isLast: boolean;
}

function LandImpl({ unit, land, layout, width, top, height, isLast }: LandProps) {
  const c = LAND[land];
  const scene = sceneFor(unit, land, layout, width, isLast);
  const seen = (y: number) => y > top - 20 && y < top + height + REACH;

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.ground }]}>
      <Svg width={width} height={height}>
        <G transform={`translate(${width / 2} ${-top})`}>
          {scene.patches
            .filter((p) => p.y > top - 60 && p.y < top + height + 60)
            .map((p, i) => (
              <Ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.rx * 0.4} fill={c.patch} />
            ))}
          {scene.ahead !== '' && (
            <>
              <Path d={scene.ahead} stroke={c.patch} strokeWidth={26} strokeLinecap="round" fill="none" />
              <Path d={scene.ahead} stroke={c.stone} strokeWidth={11} strokeLinecap="round" strokeDasharray="0.1 21" fill="none" />
            </>
          )}
          {scene.behind !== '' && (
            <>
              <Path d={scene.behind} stroke={c.dirtEdge} strokeWidth={34} strokeLinecap="round" fill="none" />
              <Path d={scene.behind} stroke={c.dirt} strokeWidth={26} strokeLinecap="round" fill="none" />
              <Path d={scene.behind} stroke={c.dirtLine} strokeWidth={3} strokeLinecap="round" strokeDasharray="8 14" fill="none" />
            </>
          )}
          {scene.cottage && seen(scene.cottage.y) && <Cottage c={c} {...scene.cottage} />}
          {scene.props
            .filter((p) => seen(p.y))
            .map((p, i) => (
              <PropAt key={i} prop={p} c={c} />
            ))}
          {scene.castle && seen(scene.castle.y) && <Castle c={c} {...scene.castle} />}
        </G>
      </Svg>
    </View>
  );
}

export const Land = memo(LandImpl);
