/** The same frame in a browser: only for checking the app's screens on a computer. */
import { useEffect, useImperativeHandle, useRef } from 'react';
import type { EngineEvent } from '~/lib/code/protocol';
import type { WebFrameProps } from './WebFrame';

const BRIDGE = '<script>window.ReactNativeWebView={postMessage:function(t){parent.postMessage({teyroEngine:t},"*")}}</script>';

export function WebFrame({ html, ref, onEvent }: WebFrameProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  useImperativeHandle(ref, () => ({ send: (id, command) => (frame.current?.contentWindow as unknown as { teyro: (i: number, c: unknown) => void } | null)?.teyro(id, command) }), []);
  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (e.source === frame.current?.contentWindow && e.data?.teyroEngine) onEvent(JSON.parse(e.data.teyroEngine) as EngineEvent);
    };
    window.addEventListener('message', hear);
    return () => window.removeEventListener('message', hear);
  }, [onEvent]);
  // Written in, not srcDoc: the page then has a real address to load the runners from.
  useEffect(() => {
    const doc = frame.current?.contentDocument;
    doc?.open();
    doc?.write(html.replace('<head>', `<head>${BRIDGE}`));
    doc?.close();
  }, [html]);
  return <iframe ref={frame} title="code" style={{ border: 0, width: '100%', height: '100%' }} />;
}
