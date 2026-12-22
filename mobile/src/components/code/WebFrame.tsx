/** A web view that holds Teyro's code engine (scripts/engine) and nothing else. */
import { useImperativeHandle, useRef, useState, type ComponentType, type Ref, type RefAttributes } from 'react';
import { WebView as AnyWebView } from 'react-native-webview';
import type { AndroidWebViewProps, IOSWebViewProps } from 'react-native-webview/lib/WebViewTypes';
import { Platform, StyleSheet } from 'react-native';
import { apiOrigin } from '~/lib/api';
import type { EngineCommand, EngineEvent } from '~/lib/code/protocol';
import { color } from '~/theme/tokens';

// Its published props mix every platform and cancel out to `never`.
const WebView = AnyWebView as unknown as ComponentType<IOSWebViewProps & Partial<Pick<AndroidWebViewProps, 'nestedScrollEnabled' | 'textZoom' | 'overScrollMode' | 'setSupportMultipleWindows' | 'onRenderProcessGone'>> & RefAttributes<AnyWebView>>;

const isAndroid = Platform.OS === 'android';
/** The page scrolls inside the lesson, and its letters keep the size their author gave them, as on an iPhone. */
const ANDROID = isAndroid ? ({ nestedScrollEnabled: true, textZoom: 100, overScrollMode: 'never', setSupportMultipleWindows: false } as const) : null;

/** The engine's own document, and the frames it makes. Nothing a learner writes can take the view anywhere. */
function stays(url: string, isTopFrame: boolean): boolean {
  if (url === 'about:blank' || url.replace(/\/$/, '') === apiOrigin) return true;
  // Android calls every frame the top one; the frames made here are written in place, never fetched.
  return isAndroid ? url.startsWith('about:') : !isTopFrame;
}

export interface FrameHandle {
  send: (id: number, command: EngineCommand) => void;
}
export interface WebFrameProps {
  html: string;
  ref: Ref<FrameHandle>;
  onEvent: (e: EngineEvent) => void;
  /** The phone took its memory back: whatever it held is gone. */
  onLost: () => void;
}

export function WebFrame({ html, ref, onEvent, onLost }: WebFrameProps) {
  const view = useRef<AnyWebView>(null);
  const [life, setLife] = useState(0);
  useImperativeHandle(ref, () => ({ send: (id, command) => view.current?.injectJavaScript(`window.teyro(${id},${JSON.stringify(command)});true;`) }), []);
  return (
    <WebView
      key={life}
      ref={view}
      source={{ html, baseUrl: apiOrigin }}
      originWhitelist={['*']}
      onShouldStartLoadWithRequest={(r) => stays(r.url, r.isTopFrame)}
      scrollEnabled={false}
      bounces={false}
      allowsLinkPreview={false}
      allowsInlineMediaPlayback
      onMessage={(e) => onEvent(JSON.parse(e.nativeEvent.data) as EngineEvent)}
      onContentProcessDidTerminate={() => {
        onLost();
        view.current?.reload();
      }}
      // On Android a view that lost its memory is dead for good: a new one takes its place.
      onRenderProcessGone={() => {
        onLost();
        setLife((n) => n + 1);
      }}
      {...ANDROID}
      style={styles.view}
    />
  );
}

const styles = StyleSheet.create({ view: { flex: 1, backgroundColor: color.white } });
