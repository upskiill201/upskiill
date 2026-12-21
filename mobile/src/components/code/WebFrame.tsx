/** A web view that holds Teyro's code engine (scripts/engine) and nothing else. */
import { useImperativeHandle, useRef, type ComponentType, type Ref, type RefAttributes } from 'react';
import { WebView as AnyWebView } from 'react-native-webview';
import type { IOSWebViewProps } from 'react-native-webview/lib/WebViewTypes';
import { StyleSheet } from 'react-native';
import { apiOrigin } from '~/lib/api';
import type { EngineCommand, EngineEvent } from '~/lib/code/protocol';
import { color } from '~/theme/tokens';

// Its published props mix every platform and cancel out to `never`.
const WebView = AnyWebView as unknown as ComponentType<IOSWebViewProps & RefAttributes<AnyWebView>>;

export interface FrameHandle {
  send: (id: number, command: EngineCommand) => void;
}
export interface WebFrameProps {
  html: string;
  ref: Ref<FrameHandle>;
  onEvent: (e: EngineEvent) => void;
  /** iOS took its memory back: whatever it held is gone. */
  onLost: () => void;
}

export function WebFrame({ html, ref, onEvent, onLost }: WebFrameProps) {
  const view = useRef<AnyWebView>(null);
  useImperativeHandle(ref, () => ({ send: (id, command) => view.current?.injectJavaScript(`window.teyro(${id},${JSON.stringify(command)});true;`) }), []);
  return (
    <WebView
      ref={view}
      source={{ html, baseUrl: apiOrigin }}
      originWhitelist={['*']}
      // The engine's own document, and the frames it makes. Nothing a learner writes can take the view anywhere.
      onShouldStartLoadWithRequest={(r) => !r.isTopFrame || r.url === 'about:blank' || r.url.replace(/\/$/, '') === apiOrigin}
      scrollEnabled={false}
      bounces={false}
      allowsLinkPreview={false}
      allowsInlineMediaPlayback
      onMessage={(e) => onEvent(JSON.parse(e.nativeEvent.data) as EngineEvent)}
      onContentProcessDidTerminate={() => {
        onLost();
        view.current?.reload();
      }}
      style={styles.view}
    />
  );
}

const styles = StyleSheet.create({ view: { flex: 1, backgroundColor: color.white } });
