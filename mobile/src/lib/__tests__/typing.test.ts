import { typed } from '../code/typing';

const enter = (text: string, language: Parameters<typeof typed>[3], late = false) => {
  const at = text.indexOf('|');
  const before = text.replace('|', '');
  return typed(before, `${before.slice(0, at)}\n${before.slice(at)}`, late ? at + 1 : at, language);
};

test('a new line starts where the last one did, and one step in after something opens', () => {
  expect(enter('for i in x:|', 'python')).toBe('for i in x:\n    ');
  expect(enter('    total += 1|', 'python', true)).toBe('    total += 1\n    ');
  expect(enter('if (ok) {|\n}', 'javascript')).toBe('if (ok) {\n  \n}');
  expect(enter('int main(void) {|', 'c')).toBe('int main(void) {\n    ');
  expect(enter('<ul>|', 'html')).toBe('<ul>\n  ');
  expect(enter('<br>|', 'html')).toBe('<br>\n');
  expect(enter('<p>Hi</p>|', 'html')).toBe('<p>Hi</p>\n');
  expect(enter('  <View>|', 'react-native')).toBe('  <View>\n    ');
  expect(enter('SELECT (|', 'sql')).toBe('SELECT (\n');
});

test('everything else is left as typed, with straight quotes', () => {
  expect(typed('print()', 'print(“)', 6, 'python')).toBe('print(")');
  expect(typed('i-', 'i—', 2, 'c')).toBe('i--');
  expect(typed('a', 'a\nb\nc', 1, 'python')).toBe('a\nb\nc');
  expect(typed('ab', 'a', 1, 'python')).toBe('a');
});
