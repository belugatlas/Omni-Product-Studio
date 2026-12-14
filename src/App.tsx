import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Loader2,
  ArrowRight,
  ChevronRight,
  Download,
  RotateCcw,
  PencilLine,
} from 'lucide-react';
import { PRODUCTS, ATMOSPHERES, MediaSelection, getClientId } from './data.js';
import { ImageUploader } from './components/ImageUploader.js';
import { VideoOutput } from './components/VideoOutput.js';
import { ScrollRow } from './components/ScrollRow.js';
import { StudioTopBar } from './components/StudioTopBar.js';
import { toInlineImages, InlineImage } from './images.js';
import {
  EuLangCode,
  LANGUAGE_STORAGE_KEY,
  detectInitialLanguage,
  getTranslations,
} from './i18n/translations.js';
import {
  AppState,
  LogType,
  formatVersionLabel,
  getSubmitState,
} from './utils/studioState.js';

interface VideoVersion {
  label: string;
  interactionId: string;
  videoUrl: string;
  prompt: string;
}

export default function App() {
  const [lang, setLang] = useState<EuLangCode>(() => {
    if (typeof window === 'undefined') return 'fr';
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      stored = null;
    }
    return detectInitialLanguage({
      search: window.location.search,
      stored,
      browserLanguages: navigator.languages ?? [navigator.language],
    });
  });

  const t = getTranslations(lang);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore storage failure
    }
  }, [lang, t.htmlLang]);

  const [product, setProduct] = useState<MediaSelection | null>(null);
  const [atmosphere, setAtmosphere] = useState<MediaSelection | null>(null);
  const [appState, setAppState] = useState<AppState>('IDLE');
  const [submittedImages, setSubmittedImages] = useState<string[]>([]);

  const [generateOpen, setGenerateOpen] = useState(false);
  const [generatePrompt, setGeneratePrompt] = useState('');

  const [versions, setVersions] = useState<VideoVersion[]>([]);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const versionCount = useRef(0);

  const [editOpen, setEditOpen] = useState(false);
  const [editText, setEditText] = useState('');
  const [promptOpen, setPromptOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const [logs, setLogs] = useState<
    { id: string; timestamp: string; message: string; type: LogType; image?: string }[]
  >([]);

  const addLog = (message: string, type: LogType = 'info', image?: string) => {
    setLogs((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(7),
        timestamp: new Date().toISOString().split('T')[1].substring(0, 12),
        message,
        type,
        image,
      },
    ]);
  };

  const describe = (sel: MediaSelection) =>
    sel.description || `${sel.images.length}`;

  const selectAtmosphere: React.Dispatch<React.SetStateAction<MediaSelection | null>> = (
    value
  ) => {
    setAtmosphere(value);
    if (typeof value !== 'function' && value) {
      setGenerateOpen(false);
      setGeneratePrompt('');
    }
  };

  const { usingGenerate, isGenerating, canSubmit, submitHint } = getSubmitState({
    product,
    atmosphere,
    generatePrompt,
    appState,
    t,
  });

  const selected = versions.find((v) => v.label === selectedLabel) ?? null;
  const otherVersions = versions.filter((v) => v.label !== selectedLabel);

  const addVersion = (interactionId: string, blobVideoUrl: string, promptText: string) => {
    const label = formatVersionLabel(++versionCount.current);
    setVersions((prev) => [
      ...prev,
      { label, interactionId, videoUrl: blobVideoUrl, prompt: promptText },
    ]);
    setSelectedLabel(label);
  };

  const navigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetBuilder = () => {
    if (isGenerating) return;
    setProduct(null);
    setAtmosphere(null);
    setGenerateOpen(false);
    setGeneratePrompt('');
  };

  const pollVideoStatus = (
    fileId: string,
    interactionId: string,
    promptText: string,
    isInitial: boolean
  ) => {
    addLog(t.logPolling, 'warn');
    let lastState = '';
    let attempts = 0;

    const interval = setInterval(async () => {
      attempts += 1;
      if (attempts > 120) {
        clearInterval(interval);
        addLog(t.logTimedOut, 'error');
        setAppState(isInitial ? 'IDLE' : 'VIDEO_READY');
        return;
      }
      try {
        const res = await fetch(`/api/file-status/${encodeURIComponent(fileId)}`, {
          headers: { 'x-client-id': getClientId() },
        });
        const data = await res.json().catch(() => ({}));
        if (res.status >= 400 && res.status < 500) {
          clearInterval(interval);
          addLog(`${t.logStatusFailed}: ${data.error || res.status}`, 'error');
          setAppState(isInitial ? 'IDLE' : 'VIDEO_READY');
          return;
        }

        if (data.state === 'ACTIVE') {
          clearInterval(interval);
          const vidRes = await fetch(`/api/video/${encodeURIComponent(fileId)}`, {
            headers: { 'x-client-id': getClientId() },
          });
          if (!vidRes.ok) {
            addLog(`${t.logStatusFailed} (HTTP ${vidRes.status}).`, 'error');
            setAppState(isInitial ? 'IDLE' : 'VIDEO_READY');
            return;
          }
          const vidBlob = await vidRes.blob();
          const blobUrl = URL.createObjectURL(vidBlob);
          addLog(t.logRenderComplete, 'success');
          addVersion(interactionId, blobUrl, promptText);
          setAppState('VIDEO_READY');
          if (isInitial) {
            setProduct(null);
            setAtmosphere(null);
            setGenerateOpen(false);
            setGeneratePrompt('');
          }
        } else if (data.state === 'FAILED') {
          clearInterval(interval);
          addLog(t.logRenderFailed, 'error');
          setAppState(isInitial ? 'IDLE' : 'VIDEO_READY');
        } else if (data.state !== lastState) {
          lastState = data.state;
          addLog(`${data.state}`);
        }
      } catch (e: any) {
        addLog(`${e.message}`, 'error');
      }
    }, 5000);
  };

  const handleSubmit = async () => {
    if (!product || (!atmosphere && !generatePrompt.trim())) {
      addLog(t.hintMissingBoth, 'error');
      return;
    }
    const settingInput = generatePrompt.trim();

    versionCount.current = 0;
    setVersions([]);
    setSelectedLabel(null);
    setEditOpen(false);
    setPromptOpen(false);
    setLogs([]);

    try {
      const productImages = await toInlineImages(product.images);
      const productLabel = product.source === 'suggestion' ? product.id : 'product';

      let atmosphereImages: InlineImage[];
      let atmosphereDesc: string;
      let atmosphereSources: string[];

      if (usingGenerate) {
        setAppState('GENERATING_ATMOSPHERE');
        addLog(`${t.logGeneratingAtmo} "${settingInput}"`, 'info');
        addLog(t.logWritingImagePrompt, 'warn');
        addLog(t.logRenderingAtmo, 'warn');

        const atmoRes = await fetch('/api/generate-atmosphere', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-client-id': getClientId() },
          body: JSON.stringify({ input: settingInput }),
        });
        const atmoData = await atmoRes.json();
        if (!atmoRes.ok) throw new Error(atmoData.error || t.generateImageError);

        const atmoDataUrl = `data:${atmoData.image.mimeType};base64,${atmoData.image.data}`;
        addLog(t.logAtmoReady, 'success', atmoDataUrl);
        atmosphereImages = [{ data: atmoData.image.data, mimeType: atmoData.image.mimeType }];
        atmosphereDesc = (atmoData.prompt as string) || settingInput;
        atmosphereSources = [atmoDataUrl];
      } else {
        setAppState('GENERATING_PROMPT');
        addLog(t.logAnalyzing);
        addLog(`${t.navProduct}: ${describe(product)}`, 'info');
        addLog(`${t.navAtmosphere}: ${describe(atmosphere!)}`, 'info');
        atmosphereImages = await toInlineImages(atmosphere!.images);
        atmosphereDesc = atmosphere!.description.replace(/\{product_id\}/g, productLabel);
        atmosphereSources = atmosphere!.images;
      }

      setSubmittedImages([...product.images, ...atmosphereSources]);

      setAppState('GENERATING_PROMPT');
      addLog(t.logWritingVideoPrompt, 'warn');
      const promptRes = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-client-id': getClientId() },
        body: JSON.stringify({
          productDesc: product.description,
          atmosphereDesc,
          productImages,
          atmosphereImages,
        }),
      });
      const promptData = await promptRes.json();
      if (!promptRes.ok) throw new Error(promptData.error || 'Failed to generate prompt');

      const generatedPrompt = promptData.prompt as string;
      addLog(t.logPromptComplete, 'success');

      setAppState('GENERATING_VIDEO');
      addLog(t.logInitVideo);
      addLog(t.logTransmittingVideo, 'warn');

      const videoRes = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-client-id': getClientId() },
        body: JSON.stringify({ prompt: generatedPrompt, productImages, atmosphereImages }),
      });
      const videoData = await videoRes.json();
      if (!videoRes.ok) throw new Error(videoData.error || 'Failed to start video generation');

      addLog(t.logInteractionCreated, 'success');
      pollVideoStatus(videoData.fileId, videoData.interactionId, generatedPrompt, true);
    } catch (e: any) {
      setAppState('IDLE');
      addLog(`${e.message}`, 'error');
    }
  };

  const handleEdit = async () => {
    if (!selected || !editText.trim() || isGenerating) return;
    const instructions = editText.trim();
    const fromLabel = selected.label;
    const fromInteractionId = selected.interactionId;

    setEditOpen(false);
    setEditText('');
    setAppState('GENERATING_VIDEO');
    addLog(`${fromLabel}: ${instructions}`, 'warn');
    addLog(t.logTransmittingVideo, 'warn');

    try {
      const res = await fetch('/api/edit-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-client-id': getClientId() },
        body: JSON.stringify({ previousInteractionId: fromInteractionId, instructions }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Edit failed');

      addLog(t.logEditCreated, 'success');
      pollVideoStatus(data.fileId, data.interactionId, instructions, false);
    } catch (e: any) {
      setAppState('VIDEO_READY');
      addLog(`${e.message}`, 'error');
    }
  };

  const selectVersion = (label: string) => {
    setSelectedLabel(label);
    setEditOpen(false);
  };

  const downloadVideo = async (version: VideoVersion) => {
    setDownloading(true);
    try {
      const res = version.videoUrl.startsWith('blob:')
        ? await fetch(version.videoUrl)
        : await fetch(version.videoUrl, { headers: { 'x-client-id': getClientId() } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `omni-${version.label.toLowerCase()}.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e: any) {
      addLog(`${e.message}`, 'error');
    } finally {
      setDownloading(false);
    }
  };

  const hasAnyInput = !!product || !!atmosphere || generatePrompt.trim().length > 0;

  return (
    <div className="min-h-screen md:h-screen w-full flex flex-col md:overflow-hidden bg-[#03060C] text-slate-100 font-sans">
      <StudioTopBar
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onNavigateSection={navigateSection}
      />

      {/* MAIN WORKBENCH */}
      <main className="flex-1 flex flex-col md:flex-row md:overflow-hidden min-h-0">
        {/* LEFT RAIL — STUDIO BUILDER */}
        <aside className="w-full md:w-[440px] lg:w-[480px] md:shrink-0 md:overflow-y-auto studio-scroll p-5 sm:p-6 bg-[#040813] border-b md:border-b-0 md:border-r border-blue-950/80 flex flex-col">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h1
                className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight"
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                {t.heroTitle}
              </h1>
              <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                {t.heroSubtitle}
              </p>
            </div>
            {hasAnyInput && !isGenerating && (
              <button
                type="button"
                onClick={handleResetBuilder}
                title={t.resetSession}
                aria-label={t.resetSession}
                className="shrink-0 inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#081022] hover:bg-[#0D1A36] border border-blue-900/50 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                <span>{t.resetSession}</span>
              </button>
            )}
          </div>

          <ImageUploader
            id="section-product"
            stepPrefix={t.stepPrefixProduct}
            title={t.productSectionTitle}
            type="product"
            suggestions={PRODUCTS}
            selection={product}
            onSelect={setProduct}
            t={t}
            disabled={isGenerating}
          />

          <ImageUploader
            id="section-atmosphere"
            stepPrefix={t.stepPrefixAtmosphere}
            title={t.atmosphereSectionTitle}
            type="atmosphere"
            suggestions={ATMOSPHERES}
            selection={atmosphere}
            onSelect={selectAtmosphere}
            t={t}
            disabled={isGenerating}
            directScene={{
              active: generateOpen,
              onToggle: (open) => {
                setGenerateOpen(open);
                if (!open) setGeneratePrompt('');
              },
              prompt: generatePrompt,
              onChangePrompt: (val) => {
                if (atmosphere) setAtmosphere(null);
                setGeneratePrompt(val);
              },
            }}
          />

          {/* PRIMARY CTA */}
          <div title={submitHint} className="mt-auto pt-2">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit}
              data-testid="submit-reel-button"
              className="group w-full min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-blue-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040813]"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2.5 w-4 h-4 animate-spin" aria-hidden="true" />
                  {t.generatingVideoBtn}
                </>
              ) : (
                <>
                  {t.submitReelBtn}
                  <ArrowRight
                    className="ml-2.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
            {submitHint && !isGenerating && (
              <p className="mt-2 text-xs text-slate-400 text-center">{submitHint}</p>
            )}
          </div>
        </aside>

        {/* RIGHT PANE — PRODUCTION STAGE */}
        <section
          id="section-stage"
          aria-labelledby="stage-heading"
          className="w-full md:flex-1 studio-stage-backdrop p-5 sm:p-8 lg:p-10 md:overflow-y-auto studio-scroll"
        >
          <div className="max-w-4xl mx-auto">
            {/* Stage Header */}
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-blue-950/70">
              <div className="flex items-center gap-3">
                <h2
                  id="stage-heading"
                  className="text-base sm:text-lg font-semibold tracking-tight text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {t.stageTitle}
                </h2>
              </div>
              <div className="text-xs font-mono tabular-nums text-blue-300">
                {selected ? selected.label : t.statusIdle}
              </div>
            </div>

            {/* PREVIOUS VERSIONS */}
            {otherVersions.length > 0 && (
              <div className="mb-6">
                <div className="text-xs font-medium text-slate-400 mb-2.5">
                  {t.previousVersions}
                </div>
                <ScrollRow rowClassName="gap-3" deps={[otherVersions.length]}>
                  {otherVersions.map((v) => (
                    <button
                      key={v.label}
                      type="button"
                      onClick={() => selectVersion(v.label)}
                      className="group flex-none text-left rounded-lg overflow-hidden border border-blue-900/40 hover:border-blue-500/70 bg-[#060C18] p-1.5 transition-colors cursor-pointer"
                    >
                      <div className="font-mono text-xs tabular-nums text-blue-300 group-hover:text-white mb-1 px-1">
                        {v.label}
                      </div>
                      <video
                        src={v.videoUrl}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-36 aspect-video object-cover rounded bg-black opacity-75 group-hover:opacity-100 transition-opacity"
                      />
                    </button>
                  ))}
                </ScrollRow>
              </div>
            )}

            {/* MAIN VIDEO STAGE */}
            <VideoOutput
              appState={appState}
              videoUrl={selected?.videoUrl ?? null}
              logs={logs}
              t={t}
            />

            {/* ACTION BAR WHEN VIDEO IS READY */}
            {appState === 'VIDEO_READY' && selected && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#070E1C] border border-blue-900/40">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="font-mono font-semibold text-blue-400 tabular-nums">
                    {selected.label}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span>{t.statusVideoReady}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditOpen((o) => !o)}
                    aria-expanded={editOpen}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      editOpen
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-[#0B152A] text-slate-200 border-blue-900/50 hover:border-blue-600/70 hover:text-white'
                    }`}
                  >
                    <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.editBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadVideo(selected)}
                    disabled={downloading}
                    aria-label={`${t.downloadBtnAria} ${selected.label}`}
                    title={t.downloadBtnTitle}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#0B152A] hover:bg-[#122244] text-blue-200 hover:text-white border border-blue-900/50 hover:border-blue-600/70 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {downloading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{t.downloadBtnTitle}</span>
                  </button>
                </div>
              </div>
            )}

            {/* EDIT DRAWER */}
            <AnimatePresence initial={false}>
              {editOpen && appState === 'VIDEO_READY' && selected && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 p-4 rounded-xl bg-[#070E1C] border border-blue-900/40">
                    <textarea
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      placeholder={t.editPlaceholder}
                      className="w-full bg-[#040812] border border-blue-900/40 rounded-lg text-slate-200 p-3.5 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y min-h-[96px] placeholder-slate-600"
                    />
                    <div className="mt-3 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleEdit}
                        disabled={!editText.trim()}
                        className="group min-h-[42px] inline-flex items-center justify-center px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {t.submitEditBtn}
                        <ArrowRight
                          className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditOpen(false)}
                        className="min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-400 hover:text-white bg-[#0B152A] border border-blue-950/80 transition-colors cursor-pointer"
                      >
                        {t.cancelBtn}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* INPUT REFERENCE STRIP */}
            {appState === 'VIDEO_READY' && submittedImages.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-medium text-slate-400 mb-2">
                  {t.referenceInputsLabel}
                </div>
                <ScrollRow rowClassName="gap-2.5" deps={[submittedImages.length]}>
                  {submittedImages.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${t.referenceInputsLabel} ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="flex-none w-24 h-16 object-cover rounded-lg border border-blue-900/40 bg-[#060C18]"
                    />
                  ))}
                </ScrollRow>
              </div>
            )}

            {/* CINEMATIC PROMPT ACCORDION */}
            {appState === 'VIDEO_READY' && selected?.prompt && (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setPromptOpen((o) => !o)}
                  aria-expanded={promptOpen}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-300 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      promptOpen ? 'rotate-90' : ''
                    }`}
                    aria-hidden="true"
                  />
                  {t.promptToggleLabel}
                </button>
                <AnimatePresence initial={false}>
                  {promptOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 bg-[#070E1C] border border-blue-900/40 rounded-xl p-4 font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                        {selected.prompt}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* COMPACT FOOTER */}
      <footer className="shrink-0 border-t border-blue-950/70 bg-[#03060C] px-5 sm:px-8 py-3">
        <div className="max-w-6xl space-y-1 text-[11px] leading-relaxed text-slate-500">
          <p>
            {t.footerRights}{' '}
            <a
              href="https://policies.google.com/terms/generative-ai/use-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-300 transition-colors"
            >
              {t.footerPolicyLink}
            </a>
            .
          </p>
          <p>
            {t.footerTrainingPrefix}{' '}
            <a
              href="https://ai.google.dev/gemini-api/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-300 transition-colors"
            >
              {t.footerTermsLink}
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}