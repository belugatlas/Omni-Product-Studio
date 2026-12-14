import React, { useRef, useState } from 'react';
import { Plus, X, Loader2, Image as ImageIcon, Wand2 } from 'lucide-react';
import { SuggestionChip, MediaSelection, getClientId } from '../data.js';
import { fileToDownscaledDataUrl } from '../images.js';
import { StudioTranslations } from '../i18n/translations.js';

interface DirectSceneConfig {
  active: boolean;
  onToggle: (active: boolean) => void;
  prompt: string;
  onChangePrompt: (value: string) => void;
}

interface ImageUploaderProps {
  id?: string;
  stepPrefix: string;
  title: string;
  type: 'product' | 'atmosphere';
  suggestions: SuggestionChip[];
  selection: MediaSelection | null;
  onSelect: React.Dispatch<React.SetStateAction<MediaSelection | null>>;
  t: StudioTranslations;
  disabled?: boolean;
  directScene?: DirectSceneConfig;
}

export function ImageUploader({
  id,
  stepPrefix,
  title,
  type,
  suggestions,
  selection,
  onSelect,
  t,
  disabled = false,
  directScene,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [promptText, setPromptText] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getLocalizedSuggestion = (item: SuggestionChip) => {
    const map = type === 'product' ? t.products : t.atmospheres;
    return map[item.id] ?? { label: item.label, prompt: item.prompt, description: item.description };
  };

  const handleChipClick = (suggestion: SuggestionChip) => {
    const localized = getLocalizedSuggestion(suggestion);
    setPromptText(localized.prompt);
    setError(null);
  };

  const handleGenerate = async () => {
    const prompt = promptText.trim();
    if (!prompt) {
      setError(t.promptRequiredError);
      return;
    }

    setGenerating(true);
    setError(null);

    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-client-id': getClientId() },
        body: JSON.stringify({ prompt, type }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t.generateImageError);
      }

      if (data.imageUrl) {
        const matched = suggestions.find((s) => {
          const loc = getLocalizedSuggestion(s);
          return loc.prompt === prompt || s.prompt === prompt;
        });
        const localizedDesc = matched ? getLocalizedSuggestion(matched).description : prompt;
        onSelect({
          id: `generated-${Date.now()}`,
          source: 'upload',
          images: [data.imageUrl],
          description: localizedDesc,
        });
      } else {
        throw new Error(t.generateImageError);
      }
    } catch (err: any) {
      console.error('Error in image generation:', err);
      setError(err.message || t.generateImageError);
    } finally {
      setGenerating(false);
    }
  };

  const handleFiles = async (fileList: FileList | null) => {
    const picked = Array.from(fileList ?? []).filter((f) =>
      f.type.startsWith('image/')
    );
    if (picked.length === 0) return;

    try {
      const dataUrl = await fileToDownscaledDataUrl(picked[0]);
      onSelect({
        id: `upload-${Date.now()}`,
        source: 'upload',
        images: [dataUrl],
        description: t.uploadedReferenceDesc,
      });
      setError(null);
    } catch {
      setError(t.uploadProcessError);
    } finally {
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleClear = () => {
    onSelect(null);
    setError(null);
  };

  const hasSelection = !!selection && selection.images.length > 0;
  const showDirectScene = !!directScene && directScene.active && !hasSelection;

  return (
    <section
      id={id}
      aria-labelledby={`${id || type}-heading`}
      className="mb-4 p-4 bg-[#070E1C] rounded-xl border border-blue-900/35 shadow-[0_1px_0_rgba(59,130,246,0.06)_inset]"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2
          id={`${id || type}-heading`}
          className="text-sm font-semibold tracking-tight text-slate-100 flex items-center gap-2.5"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="font-mono text-xs tabular-nums text-blue-400 font-semibold">
            {stepPrefix}.
          </span>
          <span>{title}</span>
        </h2>

        {generating ? (
          <span className="flex items-center gap-1.5 text-xs text-blue-300 font-mono">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" aria-hidden="true" />
            {t.generatingBtn}
          </span>
        ) : hasSelection ? (
          <span className="text-xs font-mono text-blue-400">OK</span>
        ) : null}
      </div>

      {/* Mode switcher for Atmosphere: Reference Image vs Direct Scene Prompt */}
      {directScene && !hasSelection && (
        <div
          role="tablist"
          aria-label={title}
          className="grid grid-cols-2 gap-1 p-1 mb-4 rounded-lg bg-[#040812] border border-blue-950/80"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!directScene.active}
            disabled={disabled || generating}
            onClick={() => directScene.onToggle(false)}
            className={`flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              !directScene.active
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.tabReferenceImage}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={directScene.active}
            disabled={disabled || generating}
            onClick={() => directScene.onToggle(true)}
            className={`flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              directScene.active
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.tabDirectScene}</span>
          </button>
        </div>
      )}

      {hasSelection ? (
        <div className="space-y-3">
          <div className="relative group w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#03060C] border border-blue-900/40">
            <img
              src={selection.images[0]}
              alt={selection.description}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {!disabled && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute top-2.5 right-2.5 w-9 h-9 flex items-center justify-center bg-[#040812]/90 hover:bg-blue-600 text-white rounded-lg transition-colors border border-blue-800/60 cursor-pointer"
                aria-label={t.removeImageAria}
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#020409]/95 via-[#020409]/65 to-transparent p-3.5 pt-8">
              <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                {selection.description}
              </p>
            </div>
          </div>
          {!disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="w-full min-h-[42px] py-2 px-4 text-xs font-medium text-slate-300 hover:text-white transition-colors bg-[#0B152A] border border-blue-900/40 rounded-lg hover:border-blue-600/60 hover:bg-[#101E3A] cursor-pointer"
            >
              {t.resetAndNew}
            </button>
          )}
        </div>
      ) : showDirectScene && directScene ? (
        <div className="space-y-3">
          <label
            htmlFor="direct-scene-textarea"
            className="block text-xs font-medium text-slate-300"
          >
            {t.directSceneLabel}
          </label>
          <textarea
            id="direct-scene-textarea"
            value={directScene.prompt}
            onChange={(e) => directScene.onChangePrompt(e.target.value)}
            disabled={disabled}
            placeholder={t.directScenePlaceholder}
            rows={4}
            className="w-full bg-[#040812] border border-blue-900/40 text-slate-100 p-3 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg resize-none placeholder-slate-600"
          />
          <p className="text-xs text-slate-400 leading-relaxed">
            {directScene.prompt.trim() ? (
              <span className="text-blue-300 font-medium">{t.directSceneReady}</span>
            ) : (
              t.directSceneHint
            )}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <label htmlFor={`${type}-prompt-input`} className="sr-only">
              {title}
            </label>
            <textarea
              id={`${type}-prompt-input`}
              value={promptText}
              onChange={(e) => {
                setPromptText(e.target.value);
                setError(null);
              }}
              disabled={disabled || generating}
              placeholder={
                type === 'product' ? t.placeholderProduct : t.placeholderAtmosphere
              }
              rows={2}
              className="w-full bg-[#040812] border border-blue-900/40 text-slate-100 p-2.5 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg resize-none placeholder-slate-600"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-400">{t.suggestionsLabel}</p>
            <div className="grid grid-cols-2 gap-1.5">
              {suggestions.map((item) => {
                const localized = getLocalizedSuggestion(item);
                const isSelected =
                  promptText === localized.prompt || promptText === item.prompt;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleChipClick(item)}
                    disabled={disabled || generating}
                    className={`min-h-[36px] px-2.5 py-1.5 text-xs font-medium rounded-md border text-left transition-colors truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-[#040812] text-slate-300 border-blue-950/90 hover:border-blue-700/70 hover:text-white hover:bg-[#0A1326]'
                    }`}
                  >
                    {localized.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={disabled || generating || !promptText.trim()}
            className="w-full min-h-[42px] flex items-center justify-center gap-2 py-2 px-4 bg-[#0E1C38] hover:bg-[#152850] text-blue-100 border border-blue-600/45 hover:border-blue-500 text-xs sm:text-sm font-semibold rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-300" aria-hidden="true" />
                {t.generatingBtn}
              </>
            ) : type === 'product' ? (
              t.generateProductBtn
            ) : (
              t.generateAtmosphereBtn
            )}
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-blue-950/80" />
            <span className="flex-shrink mx-3 text-xs text-slate-500">
              {t.orUploadOwn}
            </span>
            <div className="flex-grow border-t border-blue-950/80" />
          </div>

          <button
            type="button"
            onClick={() => !generating && !disabled && inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              if (!generating && !disabled) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              if (!generating && !disabled) handleFiles(e.dataTransfer.files);
            }}
            disabled={disabled || generating}
            className={`w-full min-h-[54px] border border-dashed p-3 text-center rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${
              dragging
                ? 'border-blue-400 bg-blue-950/40'
                : 'border-blue-900/50 hover:border-blue-600/60 bg-[#040812]/70 hover:bg-[#091224]'
            }`}
          >
            <div className="flex flex-col items-center justify-center gap-1.5">
              <Plus className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span className="text-xs text-slate-400">{t.dropzoneText}</span>
            </div>
          </button>

          {error && (
            <p
              role="alert"
              className="text-xs text-red-200 bg-red-950/50 border border-red-800/60 p-3 rounded-lg"
            >
              {error}
            </p>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </section>
  );
}
