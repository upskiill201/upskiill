/** The home map as list rows: a banner per unit, then its land cut into pieces. */
import { layoutUnit, type UnitLayout } from '@/lib/path/journey';
import { certificateGoal, type CertificateGoal, type PathModel, type PathNode, type PathUnit } from '@/lib/path/model';

/**
 * One lesson per row: the map bends like a globe as it scrolls (components/map/Globe),
 * and thin rows make that bend smooth.
 */
const NODES_PER_ROW = 1;
/** The line between two chapters (the chapter itself is pinned in the card above the map). */
export const BANNER_H = 96;
const SWING = 66;

export interface BannerRow {
  type: 'banner';
  key: string;
  unit: PathUnit;
  height: number;
  offset: number;
}

export interface LandRow {
  type: 'land';
  key: string;
  unit: PathUnit;
  layout: UnitLayout;
  /** This row shows the unit's land from `top` to `top + height`. */
  top: number;
  height: number;
  offset: number;
  nodes: { node: PathNode; x: number; y: number }[];
  chest: { x: number; y: number } | null;
}

/** The end of the road: the certificate. */
export interface GoalRow {
  type: 'goal';
  key: string;
  unit: PathUnit;
  goal: CertificateGoal;
  height: number;
  offset: number;
}
export const GOAL_H = 340;

export type MapRow = BannerRow | LandRow | GoalRow;

export interface MapRows {
  rows: MapRow[];
  /** Scroll position of the current lesson's node, or null when all done. */
  currentY: number | null;
  currentRow: number;
}

export function mapRows(model: PathModel): MapRows {
  const rows: MapRow[] = [];
  let offset = 0;
  let currentY: number | null = null;
  let currentRow = 0;

  for (const unit of model.units) {
    rows.push({ type: 'banner', key: `b-${unit.sectionId}`, unit, height: BANNER_H, offset });
    offset += BANNER_H;

    const at = unit.nodes.findIndex((n) => n.state === 'current' || n.state === 'paywalled');
    const layout = layoutUnit(unit.nodes.length, at >= 0 ? at : null, SWING);
    const landTop = offset;
    let top = 0;
    for (let i = 0; i < unit.nodes.length; i += NODES_PER_ROW) {
      const end = Math.min(i + NODES_PER_ROW, unit.nodes.length);
      const isLast = end === unit.nodes.length;
      // Cut above the next node, and above its START bubble if it has one.
      const bottom = isLast ? layout.height : layout.nodes[end].y - (end === at ? 72 : 12);
      if (at >= i && at < end) {
        currentY = landTop + layout.nodes[at].y;
        currentRow = rows.length;
      }
      const rowTop = top;
      rows.push({
        type: 'land',
        key: `l-${unit.sectionId}-${i}`,
        unit,
        layout,
        top: rowTop,
        height: bottom - rowTop,
        offset,
        nodes: unit.nodes.slice(i, end).map((node, k) => ({ node, x: layout.nodes[i + k].x, y: layout.nodes[i + k].y - rowTop })),
        chest: isLast ? { x: layout.chest.x, y: layout.chest.y - rowTop } : null,
      });
      offset += bottom - rowTop;
      top = bottom;
    }
  }
  const goal = certificateGoal(model);
  const last = model.units.at(-1);
  if (goal && last) rows.push({ type: 'goal', key: 'goal', unit: last, goal, height: GOAL_H, offset });
  return { rows, currentY, currentRow };
}
