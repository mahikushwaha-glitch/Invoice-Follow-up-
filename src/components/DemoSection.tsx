import {useEffect, useMemo, useState} from 'react';
import {Play, RotateCcw} from 'lucide-react';
import {DEMO_VIDEO_URL, YOUTUBE_URL, extractYouTubeId} from '../../config';
import {Reveal} from './Reveal';

type MediaMode = 'youtube' | 'mp4' | 'error' | 'placeholder';

const DEMO_POSTER_URL = '/assets/aistudio/demo_poster.jpg';

export function DemoSection() {
  const youtubeId = useMemo(() => extractYouTubeId(YOUTUBE_URL), []);
  const configuredVideoUrl = DEMO_VIDEO_URL.trim();
  const [hasLocalFallbackVideo, setHasLocalFallbackVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (youtubeId || configuredVideoUrl) return;

    let cancelled = false;

    async function checkLocalDemo() {
      try {
        const response = await fetch('/demo.mp4', {method: 'HEAD'});
        const contentType = response.headers.get('content-type') ?? '';
        if (!cancelled && response.ok && contentType.toLowerCase().startsWith('video/')) {
          setHasLocalFallbackVideo(true);
        }
      } catch {
        // Keep clean placeholder when /demo.mp4 is unavailable.
      }
    }

    void checkLocalDemo();
    return () => {
      cancelled = true;
    };
  }, [youtubeId, configuredVideoUrl]);

  const activeVideoSrc = configuredVideoUrl || (hasLocalFallbackVideo ? '/demo.mp4' : '');

  let mode: MediaMode = 'placeholder';
  if (youtubeId) {
    mode = 'youtube';
  } else if (activeVideoSrc) {
    mode = videoFailed ? 'error' : 'mp4';
  }

  return (
    <section
      id="demo"
      aria-labelledby="demo-heading"
      className="border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-emerald-700">Demo</p>
            <h2
              id="demo-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"
            >
              Workflow walkthrough
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Watch how the invoice-to-follow-up workflow moves from invoice intake to follow-up.
            </p>
          </div>
        </Reveal>

        <Reveal delayClass="delay-75">
          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-navy-800/15 bg-navy-900">
            <div className="relative aspect-video w-full">
              {mode === 'youtube' && youtubeId ? (
                <iframe
                  title="Code Catalyst workflow demo video"
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : mode === 'mp4' ? (
                <video
                  key={`${activeVideoSrc}-${retryCount}`}
                  controls
                  playsInline
                  preload="metadata"
                  src={activeVideoSrc}
                  poster={configuredVideoUrl ? DEMO_POSTER_URL : undefined}
                  onError={(event) => {
                    const mediaError = event.currentTarget.error;
                    console.error('Demo video load error:', mediaError?.code, mediaError?.message, activeVideoSrc);
                    setVideoFailed(true);
                  }}
                  className="absolute inset-0 h-full w-full bg-navy-950 object-contain"
                >
                  Your browser does not support video playback.
                </video>
              ) : mode === 'error' ? (
                <div className="hero-grid absolute inset-0 flex flex-col items-center justify-center bg-navy-900 px-6 text-center">
                  <p className="font-display text-2xl font-bold tracking-tight text-white">
                    Unable to load demo video
                  </p>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-300">
                    The video could not be loaded right now. Try reloading it or open the video file directly.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setVideoFailed(false);
                        setRetryCount((count) => count + 1);
                      }}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors duration-150 hover:bg-emerald-400"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Retry video
                    </button>
                    <a
                      href={activeVideoSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/10"
                    >
                      Open video file
                    </a>
                  </div>
                </div>
              ) : (
                <div className="hero-grid absolute inset-0 flex flex-col items-center justify-center bg-navy-900 px-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                    <Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                    Demo coming soon
                  </p>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-300">
                    Place a video at <span className="font-mono text-emerald-300">/demo.mp4</span> or set{' '}
                    <span className="font-mono text-emerald-300">YOUTUBE_URL</span> in{' '}
                    <span className="font-mono text-white">config.ts</span> to play the walkthrough here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
