import React, { useMemo } from 'react';
import type { AvatarConfig } from '@/lib/avatar/avatar';
import { AVATAR_BG, avatarSvg } from '@/lib/avatar/draw';

/** A character standing on their own colour, edge to edge: no circle. Fills its box. */
export function AvatarArt({ config, close, className }: { config: AvatarConfig; /** Zoom in on the face. */ close?: boolean; className?: string }) {
  const svg = useMemo(() => avatarSvg(config, { shape: 'bare', close }), [config, close]);
  return (
    <span
      aria-hidden
      className={className}
      // The drawing's own ink (lib/avatar/draw.ts). Built from fixed tables: no user text.
      style={{ background: AVATAR_BG[config.bg] }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
