import test from 'node:test';
import assert from 'node:assert/strict';
import { getSubmitState, formatVersionLabel, readableError, isGeneratingState } from './studioState';
import { getTranslations } from '../i18n/translations';
import type { MediaSelection } from '../data';

const sampleProduct: MediaSelection = {
  id: 'p1',
  source: 'upload',
  images: ['data:image/jpeg;base64,abc'],
  description: 'Sample product',
};

const sampleAtmosphere: MediaSelection = {
  id: 'a1',
  source: 'upload',
  images: ['data:image/jpeg;base64,def'],
  description: 'Sample atmosphere',
};

test('getSubmitState requires product and atmosphere or direct scene prompt', () => {
  const t = getTranslations('fr');

  const bothMissing = getSubmitState({
    product: null,
    atmosphere: null,
    generatePrompt: '',
    appState: 'IDLE',
    t,
  });
  assert.equal(bothMissing.canSubmit, false);
  assert.equal(bothMissing.submitHint, t.hintMissingBoth);

  const onlyProduct = getSubmitState({
    product: sampleProduct,
    atmosphere: null,
    generatePrompt: '   ',
    appState: 'IDLE',
    t,
  });
  assert.equal(onlyProduct.canSubmit, false);
  assert.equal(onlyProduct.submitHint, t.hintMissingAtmosphere);

  const directSceneReady = getSubmitState({
    product: sampleProduct,
    atmosphere: null,
    generatePrompt: 'Obsidian plinth under cobalt rim light',
    appState: 'IDLE',
    t,
  });
  assert.equal(directSceneReady.usingGenerate, true);
  assert.equal(directSceneReady.hasAtmosphere, true);
  assert.equal(directSceneReady.canSubmit, true);
  assert.equal(directSceneReady.submitHint, undefined);

  const imageAtmosphereReady = getSubmitState({
    product: sampleProduct,
    atmosphere: sampleAtmosphere,
    generatePrompt: 'ignored when image selected',
    appState: 'IDLE',
    t,
  });
  assert.equal(imageAtmosphereReady.usingGenerate, false);
  assert.equal(imageAtmosphereReady.canSubmit, true);

  const generatingLock = getSubmitState({
    product: sampleProduct,
    atmosphere: sampleAtmosphere,
    generatePrompt: '',
    appState: 'GENERATING_VIDEO',
    t,
  });
  assert.equal(generatingLock.canSubmit, false);
  assert.equal(generatingLock.isGenerating, true);
  assert.equal(generatingLock.submitHint, t.hintGenerating);
});

test('isGeneratingState identifies active generation phases', () => {
  assert.equal(isGeneratingState('IDLE'), false);
  assert.equal(isGeneratingState('VIDEO_READY'), false);
  assert.equal(isGeneratingState('GENERATING_ATMOSPHERE'), true);
  assert.equal(isGeneratingState('GENERATING_PROMPT'), true);
  assert.equal(isGeneratingState('GENERATING_VIDEO'), true);
});

test('formatVersionLabel and readableError normalize outputs cleanly', () => {
  assert.equal(formatVersionLabel(1), 'V1');
  assert.equal(formatVersionLabel(3), 'V3');
  assert.equal(formatVersionLabel(0), 'V1');

  assert.equal(
    readableError('Error: 400 {"error":{"message":"Quota limit exceeded","code":400}}'),
    'Quota limit exceeded'
  );
  assert.equal(readableError('Error: Network failure'), 'Network failure');
});
