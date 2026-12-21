/** Someone's face: their photo, or the character Teyro drew for them, drawn here so it needs no network. */
import { Image } from 'expo-image';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { avatarFromUrl, seedAvatar } from '@/lib/avatar/avatar';
import { avatarSvg } from '@/lib/avatar/draw';
import { Frame } from '~/components/wear/Frame';
import { onSite } from '~/lib/onboarding';
import { color } from '~/theme/tokens';

export const Face = memo(function Face({ userId, url, size, frame, turning }: { userId: string; url: string | null | undefined; size: number; /** The frame they're wearing. */ frame?: string | null; turning?: boolean }) {
  const drawn = avatarFromUrl(url) ?? (url ? null : seedAvatar(userId));
  const face = (
    <View style={[styles.box, { width: size, height: size, borderRadius: size / 2 }]} accessible={false}>
      {drawn ? <SvgXml xml={avatarSvg(drawn)} width={size} height={size} /> : <Image source={onSite(url ?? null)} style={StyleSheet.absoluteFill} contentFit="cover" transition={120} recyclingKey={userId} />}
    </View>
  );
  if (!frame) return face;
  return (
    <View style={{ width: size, height: size }}>
      {face}
      <Frame art={frame} size={size} turning={turning} />
    </View>
  );
});

const styles = StyleSheet.create({ box: { overflow: 'hidden', backgroundColor: color.band } });
