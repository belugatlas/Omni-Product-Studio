import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EU_LANGUAGES,
  TRANSLATIONS,
  detectInitialLanguage,
  isSupportedLanguage,
  normalizeLanguageTag,
} from './translations';

test('all 8 EU languages have complete non-empty translation keys matching French baseline', () => {
  const baseline = TRANSLATIONS.fr;
  const scalarKeys = Object.keys(baseline).filter(
    (k) => k !== 'products' && k !== 'atmospheres'
  ) as Array<keyof typeof baseline>;

  assert.equal(EU_LANGUAGES.length, 8);

  for (const { code } of EU_LANGUAGES) {
    const dict = TRANSLATIONS[code];
    assert.ok(dict, `Missing dictionary for ${code}`);

    for (const key of scalarKeys) {
      const val = dict[key];
      assert.equal(typeof val, 'string', `${code}.${String(key)} must be string`);
      assert.ok((val as string).trim().length > 0, `${code}.${String(key)} must not be empty`);
    }

    for (const prodKey of Object.keys(baseline.products)) {
      const item = dict.products[prodKey];
      assert.ok(item, `Missing product translation ${code}.products.${prodKey}`);
      assert.ok(item.label.trim().length > 0);
      assert.ok(item.prompt.trim().length > 0);
      assert.ok(item.description.trim().length > 0);
    }

    for (const atmoKey of Object.keys(baseline.atmospheres)) {
      const item = dict.atmospheres[atmoKey];
      assert.ok(item, `Missing atmosphere translation ${code}.atmospheres.${atmoKey}`);
      assert.ok(item.label.trim().length > 0);
      assert.ok(item.prompt.trim().length > 0);
      assert.ok(item.description.trim().length > 0);
    }
  }
});

test('language detection respects priority: query > stored > browser > fallback fr', () => {
  assert.equal(
    detectInitialLanguage({
      search: '?lang=de',
      stored: 'es',
      browserLanguages: ['en-US'],
    }),
    'de'
  );

  assert.equal(
    detectInitialLanguage({
      search: '',
      stored: 'it',
      browserLanguages: ['en-US'],
    }),
    'it'
  );

  assert.equal(
    detectInitialLanguage({
      search: '?lang=unknown',
      stored: null,
      browserLanguages: ['pt-PT', 'en-US'],
    }),
    'pt'
  );

  assert.equal(
    detectInitialLanguage({
      search: '',
      stored: null,
      browserLanguages: ['ja-JP'],
    }),
    'fr'
  );
});

test('normalizeLanguageTag and isSupportedLanguage validate regional EU tags', () => {
  assert.equal(isSupportedLanguage('fr'), true);
  assert.equal(isSupportedLanguage('pl'), true);
  assert.equal(isSupportedLanguage('xx'), false);
  assert.equal(normalizeLanguageTag('de-AT'), 'de');
  assert.equal(normalizeLanguageTag('nl_BE'), 'nl');
  assert.equal(normalizeLanguageTag('sv-SE'), null);
});
