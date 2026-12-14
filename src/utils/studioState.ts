import type { MediaSelection } from '../data';
import type { StudioTranslations } from '../i18n/translations';

export type LogType = 'info' | 'success' | 'warn' | 'error';
export type AppState =
  | 'IDLE'
  | 'GENERATING_ATMOSPHERE'
  | 'GENERATING_PROMPT'
  | 'GENERATING_VIDEO'
  | 'VIDEO_READY';

export function isGeneratingState(appState: AppState): boolean {
  return (
    appState === 'GENERATING_ATMOSPHERE' ||
    appState === 'GENERATING_PROMPT' ||
    appState === 'GENERATING_VIDEO'
  );
}

export function getSubmitState(params: {
  product: MediaSelection | null;
  atmosphere: MediaSelection | null;
  generatePrompt: string;
  appState: AppState;
  t: StudioTranslations;
}): {
  usingGenerate: boolean;
  hasAtmosphere: boolean;
  isGenerating: boolean;
  canSubmit: boolean;
  submitHint: string | undefined;
} {
  const { product, atmosphere, generatePrompt, appState, t } = params;
  const usingGenerate = !atmosphere && generatePrompt.trim().length > 0;
  const hasAtmosphere = !!atmosphere || usingGenerate;
  const isGenerating = isGeneratingState(appState);
  const canSubmit = !!product && hasAtmosphere && !isGenerating;

  const submitHint = isGenerating
    ? t.hintGenerating
    : !product && !hasAtmosphere
      ? t.hintMissingBoth
      : !product
        ? t.hintMissingProduct
        : !hasAtmosphere
          ? t.hintMissingAtmosphere
          : undefined;

  return {
    usingGenerate,
    hasAtmosphere,
    isGenerating,
    canSubmit,
    submitHint,
  };
}

export function formatVersionLabel(count: number): string {
  const safe = Math.max(1, Math.floor(count));
  return `V${safe}`;
}

/**
 * Errors often arrive as a raw API payload, e.g.
 * `Error: 400 {"error":{"message":"...","code":"..."}}`. Pull out the
 * human-readable message so we don't dump JSON at the user.
 */
export function readableError(raw: string): string {
  const match = raw.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const parsed = JSON.parse(match[0]);
      const message = parsed?.error?.message ?? parsed?.message;
      if (typeof message === 'string' && message.trim()) return message;
    } catch {
      // fall through to the raw string
    }
  }
  return raw.replace(/^Error:\s*/, '').trim();
}
