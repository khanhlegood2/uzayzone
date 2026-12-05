'use client';

import {
  type CSSProperties,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { GAMES, type Game } from '@/lib/games';
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  STORAGE_KEY,
  gameCopy,
  getLanguageMeta,
  normalizeLanguage,
  searchFields,
  translate,
  type LanguageCode
} from '@/lib/i18n';

const NEW_COUNT = 3;

const CATEGORIES = [
  { id: 'all', labelKey: 'all', emoji: '🎮' },
  { id: 'iki', labelKey: 'twoPlus', emoji: '👥' },
  { id: 'tek', labelKey: 'single', emoji: '🕹️' },
  { id: 'mobil', labelKey: 'mobile', emoji: '📱' },
  { id: '3d', labelKey: 'threeD', emoji: '🧊' },
  { id: 'aksiyon', labelKey: 'action', emoji: '⚡' },
  { id: 'bulmaca', labelKey: 'puzzle', emoji: '🧩' },
  { id: 'egitici', labelKey: 'educational', emoji: '📚' },
  { id: 'rahat', labelKey: 'relaxing', emoji: '🌈' }
] as const;

type RenderGame = Game & {
  isNew: boolean;
  _i: number;
  _s?: number;
};

function norm(value: string) {
  return String(value || '')
    .toLocaleLowerCase()
    .replace(/[øłđæœß]/g, character => ({
      'ø': 'o',
      'ł': 'l',
      'đ': 'd',
      'æ': 'ae',
      'œ': 'oe',
      'ß': 'ss'
    }[character] || character))
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreGame(game: Game, tokens: string[]) {
  const copy = searchFields(game.href, game);
  const title = norm(copy.title);
  const slug = norm((game.href || '').replace(/\//g, ''));
  const genre = norm(copy.genre);
  const tags = (game.tags || []).map(norm).join(' ');
  const desc = norm(copy.desc);

  let total = 0;
  for (const token of tokens) {
    let score = 0;
    if (title === token) score = 200;
    else if (title.startsWith(token)) score = 120;
    else if (title.includes(token)) score = 80;
    else if (slug.includes(token)) score = 70;
    else if (genre.includes(token)) score = 40;
    else if (tags.includes(token)) score = 25;
    else if (desc.includes(token)) score = 12;
    if (!score) return 0;
    total += score;
  }
  return total;
}

function gamesInCategory(id: string) {
  if (id === 'all') return GAMES;
  return GAMES.filter(game => (game.tags || []).includes(id));
}

function loadScript(src: string, id: string, module = false) {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = false;
  if (module) script.type = 'module';
  document.body.appendChild(script);
}

function SpaceLoader() {
  return (
    <div className="space-loader" aria-hidden="true">
      <div className="ring" />
      <div className="planet" />
      <div className="orbit o1"><span className="moon" /></div>
      <div className="orbit o2"><span className="moon" /></div>
      <div className="orbit o3"><span className="moon" /></div>
    </div>
  );
}

export default function HomePage() {
  const [language, setLanguage] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [languageStatus, setLanguageStatus] = useState('');
  const [showNewsBadge, setShowNewsBadge] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const currentLanguage = useRef<LanguageCode>(DEFAULT_LANGUAGE);
  const deferredQuery = useDeferredValue(query);
  const isSearching = deferredQuery !== query;

  const t = (key: string, variables?: Record<string, string | number>) =>
    translate(language, key, variables);

  useEffect(() => {
    let stored: LanguageCode = DEFAULT_LANGUAGE;
    try {
      stored = normalizeLanguage(localStorage.getItem(STORAGE_KEY));
    } catch {
      // Storage can be unavailable in privacy-restricted contexts.
    }
    currentLanguage.current = stored;
    setLanguage(stored);

    const hashCategory = decodeURIComponent(location.hash.replace('#', ''));
    if (CATEGORIES.some(item => item.id === hashCategory)) setCategory(hashCategory);

    const onHashChange = () => {
      const next = decodeURIComponent(location.hash.replace('#', ''));
      if (CATEGORIES.some(item => item.id === next)) setCategory(next);
    };
    addEventListener('hashchange', onHashChange);
    setReady(true);
    return () => removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!ready) return;
    currentLanguage.current = language;
    const meta = getLanguageMeta(language);
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    document.documentElement.dir = meta.dir;
    document.title = t('pageTitle');
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Keep the in-memory selection when storage is unavailable.
    }

    window.UzayDil = {
      LANGUAGES,
      defaultLanguage: DEFAULT_LANGUAGE,
      getLanguage: () => currentLanguage.current,
      setLanguage: value => {
        const next = normalizeLanguage(value);
        currentLanguage.current = next;
        setLanguage(next);
        return next;
      },
      t: (key, variables) => translate(currentLanguage.current, key, variables),
      game: (href, fallback) => gameCopy(currentLanguage.current, href, fallback),
      searchFields,
      mount: () => undefined
    };

    dispatchEvent(new CustomEvent('uzayzone:languagechange', {
      detail: { language }
    }));
  }, [language, ready]);

  useEffect(() => {
    if (!ready) return;
    loadScript('/starfield.js', 'uzay-starfield');
    loadScript('/hesap.js', 'uzay-hesap');
    loadScript('/destek.js', 'uzay-destek');
    loadScript('/news-badge.js', 'uzay-news-badge', true);

    const onNewsBadge = () => setShowNewsBadge(true);
    addEventListener('uzayzone:newsbadge', onNewsBadge);
    return () => removeEventListener('uzayzone:newsbadge', onNewsBadge);
  }, [ready]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.matches('input, textarea, select, [contenteditable="true"]');
      if (event.key === '/' && !isTyping) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    addEventListener('keydown', onKeyDown);
    return () => removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredGames = useMemo(() => {
    const normalizedQuery = deferredQuery.trim();
    const tokens = normalizedQuery ? norm(normalizedQuery).split(' ').filter(Boolean) : [];
    let ordered: RenderGame[] = GAMES
      .map((game, index) => ({
        ...game,
        isNew: index >= GAMES.length - NEW_COUNT,
        _i: index
      }))
      .filter(game => category === 'all' || (game.tags || []).includes(category));

    if (tokens.length) {
      ordered = ordered
        .map(game => ({ ...game, _s: scoreGame(game, tokens) }))
        .filter(game => (game._s || 0) > 0)
        .sort((a, b) => (b._s || 0) - (a._s || 0) || b._i - a._i);
    } else {
      ordered = ordered.reverse();
    }
    return ordered;
  }, [category, deferredQuery]);

  const changeLanguage = (value: string) => {
    const next = normalizeLanguage(value);
    currentLanguage.current = next;
    setLanguage(next);
    setLanguageStatus(translate(next, 'languageChanged', {
      language: getLanguageMeta(next).label
    }));
  };

  const changeCategory = (id: string) => {
    setQuery('');
    setCategory(id);
    history.replaceState(null, '', id === 'all' ? location.pathname : `#${id}`);
  };

  const clearSearch = (focus = false) => {
    setQuery('');
    if (focus) searchRef.current?.focus();
  };

  const foundTemplate = t('found', { count: '{count}' });
  const [foundBefore, foundAfter] = foundTemplate.split('{count}');
  const notFoundSub = deferredQuery.trim()
    ? t('noResults', { query: deferredQuery.trim() })
    : t('emptyCategory');

  return (
    <>
      <canvas id="starfield" />
      <div className="nebula-overlay" />

      <div className="container">
        <header>
          <img
            className="site-logo"
            src="/logo/logo1-orbit-3d-header.svg"
            alt={t('logoAlt')}
          />
          <h1 className="site-title-fallback">UZAY ZONE</h1>

          <label className="language-picker" htmlFor="languageSelect">
            <span className="language-globe" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
              </svg>
            </span>
            <select
              id="languageSelect"
              className="language-select"
              value={language}
              onChange={event => changeLanguage(event.target.value)}
              aria-label={t('language')}
              title={t('language')}
              dir={getLanguageMeta(language).dir}
            >
              {LANGUAGES.map(item => (
                <option key={item.code} value={item.code} lang={item.code} dir={item.dir}>
                  {item.label}
                </option>
              ))}
            </select>
            <span className="language-chevron" aria-hidden="true">⌄</span>
          </label>
          <p id="languageStatus" className="sr-only" aria-live="polite">{languageStatus}</p>

          <div className="ust-linkler">
            <a className="skor-link haber-link" href="/haberler/">
              📡 <span>{t('news')}</span>
              <span
                className="yeni-rozet"
                id="haberYeniRozet"
                style={{ display: showNewsBadge ? 'inline-block' : 'none' }}
              >
                {t('new')}
              </span>
            </a>
            <a className="skor-link" href="/skor-tablosu/">🏆 <span>{t('leaderboard')}</span></a>
            <a className="skor-link gpt-link" href="/uzaygpt/">🛰️ UZAYGPT</a>
            <a className="skor-link sikayet-link" href="/sikayetler/">💬 <span>{t('feedback')}</span></a>
          </div>
        </header>

        <div className="search-wrap">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              ref={searchRef}
              id="searchInput"
              type="text"
              placeholder={t('searchPlaceholder')}
              autoComplete="off"
              spellCheck={false}
              aria-label={t('searchLabel')}
              value={query}
              onChange={event => {
                const value = event.target.value;
                setQuery(value);
                if (value.trim() && category !== 'all') {
                  setCategory('all');
                  history.replaceState(null, '', location.pathname);
                }
              }}
              onKeyDown={event => {
                if (event.key === 'Escape') clearSearch(true);
              }}
            />
            <button
              type="button"
              id="searchClear"
              className={query.trim() ? 'on' : ''}
              aria-label={t('clearSearch')}
              onClick={() => clearSearch(true)}
            >
              ✕
            </button>
          </div>
        </div>
        <p className="search-hint" id="searchHint">
          {query.trim() && !isSearching ? (
            <>{foundBefore}<b>{filteredGames.length}</b>{foundAfter}</>
          ) : null}
        </p>

        <nav className="filter-bar" id="filterBar" aria-label={t('categories')}>
          {CATEGORIES.map(item => (
            <button
              key={item.id}
              type="button"
              className={`filter-chip${item.id === category ? ' active' : ''}`}
              data-cat={item.id}
              onClick={() => changeCategory(item.id)}
            >
              <span className="chip-emoji">{item.emoji}</span>
              {t(item.labelKey)}
              <span className="chip-count">{gamesInCategory(item.id).length}</span>
            </button>
          ))}
        </nav>

        <section className="games-grid" id="gamesGrid">
          {isSearching ? (
            <div className="search-state" role="status" aria-live="polite">
              <SpaceLoader />
              <p className="search-title">
                {t('searching')}<span className="dot">.</span><span className="dot">.</span><span className="dot">.</span>
              </p>
              <p className="search-sub">{t('searchingSub')}</p>
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="search-state not-found" role="status" aria-live="polite">
              <SpaceLoader />
              <p className="search-title">{t('notFound')}</p>
              <p className="search-sub">{notFoundSub}</p>
            </div>
          ) : (
            filteredGames.map((game, index) => {
              const copy = gameCopy(language, game.href, game);
              const style = {
                '--card-bg': game.colors.bg,
                '--card-accent': game.colors.accent,
                '--card-glow': game.colors.glow,
                '--card-bar': game.colors.bar,
                '--card-border': game.colors.border,
                animationDelay: `${index * 0.12}s`
              } as CSSProperties;

              return (
                <a
                  key={game.href}
                  href={`/${game.href}`}
                  className={`game-card${game.isNew ? ' is-new' : ''}`}
                  style={style}
                >
                  {game.isNew ? <span className="new-badge">{t('new')}</span> : null}
                  <div className="card-top-bar" />
                  <div className="card-body">
                    <div className="card-icon">{game.icon}</div>
                    <h2 className="card-title">{copy.title}</h2>
                    <p className="card-genre">{copy.genre}</p>
                    <p className="card-desc">{copy.desc}</p>
                  </div>
                  <div className="card-footer">
                    <span className="play-btn">{t('play')}</span>
                  </div>
                </a>
              );
            })
          )}
        </section>

        <footer>
          <p>&copy; 2026 Uzay Zone</p>
        </footer>
      </div>
    </>
  );
}
