'use client';

import { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import type { SiteContentItem } from '@/types/database';

interface VisualTextEditorProps {
  items: SiteContentItem[];
  onSaveSlot: (key: string, nextText: string) => Promise<void>;
  saving: boolean;
}

interface EditableSlotProps {
  slotKey: string;
  value: string;
  multiline?: boolean;
  className?: string;
  editingKey: string | null;
  draft: string;
  saving: boolean;
  onStart: (key: string, current: string) => void;
  onDraftChange: (val: string) => void;
  onCancel: () => void;
  onSave: (key: string) => void;
}

function EditableSlot({
  slotKey,
  value,
  multiline = false,
  className = '',
  editingKey,
  draft,
  saving,
  onStart,
  onDraftChange,
  onCancel,
  onSave,
}: EditableSlotProps) {
  if (editingKey === slotKey) {
    return (
      <span className="inline-flex flex-col gap-2 w-full max-w-lg rounded-xl border-2 border-[#1B1B3A] bg-white p-2.5 text-[#1B1B3A] shadow-[4px_4px_0_#1B1B3A] not-italic font-sans text-sm font-medium">
        {multiline ? (
          <textarea
            rows={3}
            value={draft}
            onChange={(e) => onDraftChange(e.target.value)}
            className="w-full rounded-lg border-2 border-[#1B1B3A] bg-[#FFF6E5] px-2.5 py-1.5 text-sm text-[#1B1B3A]"
          />
        ) : (
          <input
            type="text"
            value={draft}
            onChange={(e) => onDraftChange(e.target.value)}
            className="w-full rounded-lg border-2 border-[#1B1B3A] bg-[#FFF6E5] px-2.5 py-1.5 text-sm text-[#1B1B3A]"
          />
        )}
        <span className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1 rounded-lg border-2 border-[#1B1B3A] bg-white px-2.5 py-1 text-xs font-black text-[#1B1B3A] cursor-pointer"
          >
            <X className="h-3 w-3" /> Cancel
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => onSave(slotKey)}
            className="inline-flex items-center gap-1 rounded-lg border-2 border-[#1B1B3A] bg-[#3DDC97] px-2.5 py-1 text-xs font-black text-[#1B1B3A] cursor-pointer disabled:opacity-60"
          >
            <Check className="h-3 w-3" /> {saving ? 'Saving...' : 'Save'}
          </button>
        </span>
      </span>
    );
  }

  return (
    <span
      role="button"
      tabIndex={0}
      onClick={() => onStart(slotKey, value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onStart(slotKey, value);
        }
      }}
      title="Click to edit text"
      className={`group relative inline-flex items-center gap-1.5 cursor-pointer rounded-lg outline-dashed outline-2 outline-transparent hover:outline-[#FF5A4E] transition-all ${className}`}
    >
      <span>{value}</span>
      <span className="opacity-75 group-hover:opacity-100 inline-flex items-center gap-0.5 rounded-full border border-[#1B1B3A] bg-[#FFC933] px-1.5 py-0.5 text-[10px] font-sans font-black text-[#1B1B3A] align-middle">
        <Pencil className="h-2.5 w-2.5" /> Edit
      </span>
    </span>
  );
}

export function VisualTextEditor({
  items,
  onSaveSlot,
  saving,
}: VisualTextEditorProps) {
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const map = new Map(items.map((i) => [i.key, i.content]));
  const get = (key: string, fallback: string) => map.get(key) ?? fallback;

  function start(key: string, current: string) {
    setEditingKey(key);
    setDraft(current);
  }

  async function save(key: string) {
    await onSaveSlot(key, draft);
    setEditingKey(null);
  }

  const shared = {
    editingKey,
    draft,
    saving,
    onStart: start,
    onDraftChange: setDraft,
    onCancel: () => setEditingKey(null),
    onSave: save,
  };

  return (
    <div className="rounded-2xl border-[2.5px] border-[#1B1B3A] bg-[#FFF6E5] text-[#1B1B3A] overflow-hidden shadow-[6px_6px_0_#1B1B3A]">
      <div className="border-b-2 border-[#1B1B3A] bg-[#1B1B3A] px-4 py-2 text-xs font-bold text-[#FFF6E5] flex items-center justify-between">
        <span>Interactive User-Page Text Preview (Click any highlighted text to edit)</span>
        <span className="rounded-full bg-[#3DDC97] px-2.5 py-0.5 text-[10px] font-black text-[#1B1B3A]">
          Layout Locked
        </span>
      </div>

      {/* Hero Preview */}
      <div className="p-6 sm:p-8 space-y-5 border-b-2 border-dashed border-[#1B1B3A]/20">
        <div>
          <span className="sticker-pill inline-flex items-center gap-2 rounded-full bg-[#3DDC97] px-4 py-1.5 text-xs font-black uppercase tracking-wide text-[#1B1B3A]">
            <EditableSlot
              slotKey="hero_badge"
              value={get('hero_badge', '100% free PDFs')}
              {...shared}
            />
          </span>
        </div>

        <h3 className="font-display font-black text-3xl sm:text-4xl leading-tight">
          <EditableSlot
            slotKey="hero_title_prefix"
            value={get('hero_title_prefix', 'Learn English')}
            {...shared}
          />{' '}
          <span className="inline-block -rotate-1 rounded-2xl border-[2.5px] border-[#1B1B3A] bg-[#FFC933] px-3 py-0.5 shadow-[4px_4px_0_#1B1B3A]">
            <EditableSlot
              slotKey="hero_title_highlight"
              value={get('hero_title_highlight', 'your way.')}
              {...shared}
            />
          </span>
        </h3>

        <p className="text-sm sm:text-base text-[#52527A] max-w-2xl font-medium">
          <EditableSlot
            slotKey="hero_subtitle"
            value={get(
              'hero_subtitle',
              'Crisp grammar charts, creative writing blueprints, idioms, and exam prep notes—ready to read online or download as printable PDFs. No paywalls, ever.'
            )}
            multiline
            {...shared}
          />
        </p>
      </div>

      {/* Shelves & POS Section Headers Preview */}
      <div className="p-6 sm:p-8 grid gap-6 sm:grid-cols-3 border-b-2 border-dashed border-[#1B1B3A]/20">
        <div className="rounded-2xl border-2 border-[#1B1B3A] bg-white p-4 space-y-1.5">
          <h4 className="font-display font-black text-lg">
            <EditableSlot
              slotKey="shelves_heading"
              value={get('shelves_heading', 'Pick a shelf')}
              {...shared}
            />
          </h4>
          <p className="text-xs text-[#52527A]">
            <EditableSlot
              slotKey="shelves_subheading"
              value={get(
                'shelves_subheading',
                'Jump straight into organized, downloadable study notes.'
              )}
              multiline
              {...shared}
            />
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#1B1B3A] bg-white p-4 space-y-1.5">
          <h4 className="font-display font-black text-lg">
            <EditableSlot
              slotKey="pos_heading"
              value={get('pos_heading', 'The 8 parts of speech')}
              {...shared}
            />
          </h4>
          <p className="text-xs text-[#52527A]">
            <EditableSlot
              slotKey="pos_subheading"
              value={get(
                'pos_subheading',
                'Click any tile to explore rules, examples, and free PDFs.'
              )}
              multiline
              {...shared}
            />
          </p>
        </div>

        <div className="rounded-2xl border-2 border-[#1B1B3A] bg-white p-4 space-y-1.5">
          <h4 className="font-display font-black text-lg">
            <EditableSlot
              slotKey="trending_heading"
              value={get('trending_heading', 'Trending PDFs')}
              {...shared}
            />
          </h4>
          <p className="text-xs text-[#52527A]">
            <EditableSlot
              slotKey="trending_subheading"
              value={get(
                'trending_subheading',
                'Most viewed & downloaded study notes this week.'
              )}
              multiline
              {...shared}
            />
          </p>
        </div>
      </div>

      {/* Footer Preview */}
      <div className="bg-[#1B1B3A] p-6 text-[#FFF6E5] space-y-2">
        <span className="font-display font-black text-base text-[#FFC933] block">
          Footer Tagline
        </span>
        <p className="text-sm text-[#FFF6E5]/85 max-w-xl">
          <EditableSlot
            slotKey="footer_tagline"
            value={get(
              'footer_tagline',
              '100% free, printable English grammar, creative writing, and exam prep PDFs—crafted for students, teachers, and lifelong learners.'
            )}
            multiline
            {...shared}
          />
        </p>
      </div>
    </div>
  );
}
