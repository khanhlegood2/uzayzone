import type { LanguageCode, LanguageMeta } from '@/lib/i18n';

type GameFallback = {
  title: string;
  genre: string;
  desc: string;
};

declare global {
  interface Window {
    __uzayStarfieldLoaded?: boolean;
    UzayDil?: {
      LANGUAGES: readonly LanguageMeta[];
      defaultLanguage: LanguageCode;
      getLanguage: () => LanguageCode;
      setLanguage: (value: string) => LanguageCode;
      t: (key: string, variables?: Record<string, string | number>) => string;
      game: (href: string, fallback: GameFallback) => GameFallback;
      searchFields: (href: string, fallback: GameFallback) => GameFallback;
      mount: () => void;
    };
  }
}

export {};
