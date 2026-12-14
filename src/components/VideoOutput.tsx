import React from 'react';
import { Loader2, AlertTriangle, Film } from 'lucide-react';
import { StudioTranslations } from '../i18n/translations.js';
import { AppState, LogType, isGeneratingState, readableError } from '../utils/studioState.js';

interface LogEntry {
  id: string;
  message: string;
  type: LogType;
  image?: string;
}

interface VideoOutputProps {
  appState: AppState;
  videoUrl: string | null;
  logs: LogEntry[];
  t: StudioTranslations;
}

const logColor = (type: LogType) =>
  type === 'error'
    ? 'text-red-400'
    : type === 'warn'
      ? 'text-blue-300'
      : type === 'success'
        ? 'text-emerald-400'
        : 'text-slate-400';

export function VideoOutput({ appState, videoUrl, logs, t }: VideoOutputProps) {
  const generating = isGeneratingState(appState);
  const lastLog = logs[logs.length - 1];
  const recentLogs = logs.slice(-6);
  const hasError = lastLog?.type === 'error';

  const stageStatusLabel =
    appState === 'GENERATING_ATMOSPHERE'
      ? t.statusGeneratingAtmosphere
      : appState === 'GENERATING_PROMPT'
        ? t.statusGeneratingPrompt
        : appState === 'GENERATING_VIDEO'
          ? t.statusGeneratingVideo
          : appState === 'VIDEO_READY'
            ? t.statusVideoReady
            : t.statusIdle;

  return (
    <div
      data-testid="video-output-stage"
      data-state={appState}
      className={`w-full relative flex items-center justify-center rounded-xl border border-blue-900/40 bg-[#050A14] transition-all ${
        hasError && !generating && !(appState === 'VIDEO_READY' && videoUrl)
          ? 'min-h-[260px] h-auto py-8 overflow-y-auto'
          : 'aspect-video overflow-hidden'
      }`}
    >
      {appState === 'VIDEO_READY' && videoUrl ? (
        <video
          // Omni always returns audio and offers no way to disable it; mute on
          // playback. Set via ref too — React's `muted` prop alone is unreliable.
          ref={(el) => {
            if (el) el.muted = true;
          }}
          src={videoUrl}
          controls
          controlsList="nodownload"
          autoPlay
          loop
          playsInline
          muted
          className="w-full h-full object-contain bg-black"
        />
      ) : generating ? (
        <div className="absolute inset-0 studio-architectural-grid flex flex-col items-center justify-center gap-4 px-6 py-6 overflow-hidden">
          <div className="w-12 h-12 rounded-xl bg-blue-950/70 border border-blue-700/50 flex items-center justify-center shrink-0">
            <Loader2 className="w-6 h-6 text-blue-400 animate-spin" aria-hidden="true" />
          </div>
          <div
            className="text-sm font-semibold tracking-tight text-white shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {stageStatusLabel}
          </div>
          <div className="w-full max-w-md min-h-0 space-y-1.5 font-mono text-xs text-left bg-[#03060C]/80 border border-blue-950/80 rounded-lg p-3.5">
            {recentLogs.map((log) => (
              <div key={log.id} className={logColor(log.type)}>
                <div className="truncate">
                  <span className="text-blue-600 mr-1.5">›</span>
                  {log.message}
                </div>
                {log.image && (
                  <img
                    src={log.image}
                    alt={t.atmosphereSectionTitle}
                    referrerPolicy="no-referrer"
                    className="mt-2.5 h-36 md:h-44 w-auto rounded-md border border-blue-900/50 bg-[#040812]"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="w-full h-full studio-architectural-grid flex flex-col items-center justify-center text-center px-6 py-8">
          <div className="max-w-lg w-full flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl bg-[#091429] border border-blue-800/50 flex items-center justify-center mb-4">
              <Film className="w-5 h-5 text-blue-400" aria-hidden="true" />
            </div>

            <h3
              className="text-lg sm:text-xl font-semibold text-white tracking-tight mb-1.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {t.stageIdleTitle}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md mb-6">
              {t.stageIdleSubtitle}
            </p>

            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="p-3.5 rounded-lg bg-[#070E1C]/90 border border-blue-950/90">
                <div className="text-xs font-semibold text-blue-400 mb-1">
                  {t.stageStep1Title}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{t.stageStep1Desc}</p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#070E1C]/90 border border-blue-950/90">
                <div className="text-xs font-semibold text-blue-400 mb-1">
                  {t.stageStep2Title}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{t.stageStep2Desc}</p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#070E1C]/90 border border-blue-950/90">
                <div className="text-xs font-semibold text-blue-400 mb-1">
                  {t.stageStep3Title}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{t.stageStep3Desc}</p>
              </div>
            </div>

            {lastLog?.type === 'error' && (
              <div
                role="alert"
                className="mt-5 w-full flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-3 text-left"
              >
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
                <p className="font-mono text-xs leading-relaxed text-red-200 break-words">
                  {readableError(lastLog.message)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}