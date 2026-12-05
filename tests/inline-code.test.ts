import { describe, expect, it } from 'vitest';
import { inlineCodeToHtml } from '../src/lib/inline-code';

describe('inlineCodeToHtml', () => {
  it('wraps backtick spans in <code>', () => {
    expect(inlineCodeToHtml('fix `a` and `b`')).toBe('fix <code>a</code> and <code>b</code>');
  });

  it('escapes HTML in plain text', () => {
    expect(inlineCodeToHtml('a < b & c')).toBe('a &lt; b &amp; c');
  });

  it('escapes HTML inside code spans', () => {
    expect(inlineCodeToHtml('`<String>` tag')).toBe('<code>&lt;String&gt;</code> tag');
  });

  it('leaves an unmatched backtick literal', () => {
    expect(inlineCodeToHtml('odd ` tick')).toBe('odd ` tick');
  });

  it('wraps **double-asterisk** spans in <strong>', () => {
    expect(inlineCodeToHtml('flags **deprecated models** fast')).toBe(
      'flags <strong>deprecated models</strong> fast',
    );
  });

  it('escapes HTML inside bold spans', () => {
    expect(inlineCodeToHtml('**<b>**')).toBe('<strong>&lt;b&gt;</strong>');
  });

  it('leaves unmatched double asterisks literal', () => {
    expect(inlineCodeToHtml('a ** b')).toBe('a ** b');
  });
});
