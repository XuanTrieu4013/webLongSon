'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { SEARCH_INDEX } from '@/constants/nav';

const GROUPS = ['Dịch vụ', 'Dự án', 'Tin tức'] as const;

export function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const normalized = query.trim().toLowerCase();

  const grouped = useMemo(() => {
    if (!normalized) return [];
    return GROUPS.map((group) => ({
      group,
      items: SEARCH_INDEX.filter(
        (item) =>
          item.group === group &&
          (item.title.toLowerCase().includes(normalized) ||
            item.keywords.includes(normalized))
      ),
    })).filter((g) => g.items.length > 0);
  }, [normalized]);

  return (
    <div ref={containerRef} className="relative hidden xl:block">
      <input
        ref={inputRef}
        type="search"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        placeholder="Tìm kiếm... (Ctrl+K)"
        aria-label="Tìm kiếm giải pháp, dự án và tin tức"
        className="w-44 focus:w-56 transition-all duration-150 bg-pageBase border border-borderLine focus:border-tealBrand rounded-lg px-3 py-1.5 text-xs text-inkBody placeholder:text-inkMuted/70 focus:outline-none"
      />

      {open && normalized && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-borderLine rounded-xl shadow-lg p-3 z-50 space-y-2.5 max-h-96 overflow-y-auto">
          {grouped.length === 0 ? (
            <p className="text-xs text-inkMuted px-2 py-1.5">
              Không tìm thấy kết quả phù hợp.
            </p>
          ) : (
            grouped.map(({ group, items }) => (
              <div key={group}>
                <p className="font-mono text-[10px] font-semibold uppercase text-tealBrand px-2 pb-1">
                  {group}
                </p>
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch
                    onClick={() => {
                      setOpen(false);
                      setQuery('');
                    }}
                    className="block px-2 py-1.5 rounded-lg text-xs text-navy hover:bg-ice transition-colors line-clamp-1"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
