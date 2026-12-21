import { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { ENGINE_PAGE } from '~/lib/code/page';
import { attach, detach, receive, useEngineView } from '~/lib/code/runner';
import { WebFrame, type FrameHandle } from './WebFrame';

/** The hidden view that runs and grades code. Never on screen. */
export function CodeRunnerHost() {
  const view = useEngineView();
  const frame = useRef<FrameHandle>(null);
  if (view === 0) return null;
  return (
    <View style={styles.hidden} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <WebFrame
        key={view}
        ref={frame}
        html={ENGINE_PAGE}
        onLost={detach}
        onEvent={(e) => {
          if (e.type === 'up') attach((id, c) => frame.current?.send(id, c));
          else receive(e);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ hidden: { position: 'absolute', width: 1, height: 1, opacity: 0 } });
