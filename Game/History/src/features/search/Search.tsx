import { useMemo, useState } from 'react'
import atlas from '../../data/index'
import type { Locale, SearchEntry } from '../../domain/types'
import { formatYear } from '../../domain/time'
import { messages } from '../../locales/messages'
import { searchAtlas } from '../../domain/search'

export default function Search({
  locale,
  onSelect,
}: {
  locale: Locale
  onSelect: (entry: SearchEntry) => void
}) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => searchAtlas(query), [query])
  const t = messages[locale]
  return (
    <div className="search">
      <label className="sr-only" htmlFor="history-search">
        {t.search}
      </label>
      <input
        id="history-search"
        type="search"
        placeholder={`${t.search}…`}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-controls="search-results"
        onKeyDown={(event) => {
          if (event.key === 'Escape') setQuery('')
        }}
      />
      {query.trim() && (
        <div
          className="search-results"
          id="search-results"
          aria-label={t.results}
        >
          <p className="eyebrow">
            {t.results} · {results.length}
          </p>
          {results.length ? (
            results.map((entry) => (
              <button
                key={`${entry.snapshotId}/${entry.civilizationId}/${entry.eventId ?? 'civilization'}`}
                onClick={() => {
                  onSelect(entry)
                  setQuery('')
                }}
              >
                <span>{entry.title[locale]}</span>
                <small>
                  {formatYear(
                    atlas.snapshots.find(
                      (snapshot) => snapshot.id === entry.snapshotId,
                    )!.year,
                    locale,
                  )}{' '}
                  · {entry.eventId ? t.events : t.civilization}
                </small>
              </button>
            ))
          ) : (
            <p role="status">{t.noResults}</p>
          )}
        </div>
      )}
    </div>
  )
}
