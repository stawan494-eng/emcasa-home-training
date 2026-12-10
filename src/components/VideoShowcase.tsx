import { useState } from 'react';
import { Play, Volume2 } from 'lucide-react';
import { BRAND_ASSETS } from '../data/landingContent';

export function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/20 bg-purple-950 shadow-2xl shadow-purple-950/50">
      <div className="relative aspect-video w-full">
        {isPlaying ? (
          <iframe
            src={BRAND_ASSETS.videoEmbedUrl}
            title="Vídeo de apresentação Exercício em Casa"
            className="h-full w-full border-0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label="Assistir apresentação em vídeo do programa Exercício em Casa"
            className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-gradient-to-br from-purple-950 via-purple-900 to-fuchsia-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {!coverFailed && (
              <img
                src={BRAND_ASSETS.videoCover}
                alt="Apresentação Exercício em Casa"
                referrerPolicy="no-referrer"
                onError={() => setCoverFailed(true)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/85 via-purple-950/35 to-purple-950/25" />

            <div className="relative z-10 flex flex-col items-center justify-center px-6 py-5 text-center">
              <div className="rounded-2xl border-2 border-white/80 bg-purple-800/85 px-6 py-5 shadow-xl backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 sm:px-8 sm:py-6">
                <p className="text-sm font-bold tracking-wide text-white sm:text-base">
                  Seu vídeo já começou
                </p>
                <div className="my-3 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-purple-800 shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="ml-0.5 h-7 w-7 fill-purple-800" aria-hidden="true" />
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-200">
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  Clique para ouvir
                </span>
              </div>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
