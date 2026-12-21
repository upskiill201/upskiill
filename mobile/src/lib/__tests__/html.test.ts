import { parseHtml, splitReading, textOf } from '../html';

describe('lesson html', () => {
  it('reads nested tags, entities and attributes', () => {
    const [p] = parseHtml('<p>Pay <strong>yourself &amp; save</strong> 5 &lt; 6</p>');
    expect(textOf([p])).toBe('Pay yourself & save 5 < 6');
    expect(parseHtml('<img src="https://x.y/a.png" alt="A chart">')[0]).toMatchObject({ tag: 'img', attrs: { alt: 'A chart' } });
  });

  it('keeps a bare < as text and drops scripts', () => {
    expect(textOf(parseHtml('<p>if x < 10: go</p>'))).toBe('if x < 10: go');
    expect(textOf(parseHtml('<p>a</p><script>alert(1)</script><p>b</p>'))).toBe('ab');
  });

  it('closes what an author forgot to close', () => {
    expect(parseHtml('<ul><li>one<li>two</ul><p>after</p>').map((n) => ('tag' in n ? n.tag : ''))).toEqual(['ul', 'p']);
  });

  it('cuts long reading into cards and starts one at each heading', () => {
    const para = `<p>${'word '.repeat(60)}</p>`;
    expect(splitReading(para + para + para)).toHaveLength(3);
    expect(splitReading('<h3>One</h3><p>a b</p><h3>Two</h3><p>c d</p>')).toHaveLength(2);
    expect(splitReading('<p>short</p><p></p><p>also short</p>')).toHaveLength(1);
  });
});
