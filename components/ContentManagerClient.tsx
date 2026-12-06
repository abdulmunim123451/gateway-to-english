'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Type,
  FileText,
  FolderTree,
  Plus,
  Pencil,
  Trash2,
  EyeOff,
  Eye,
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
  ExternalLink,
  Image as ImageIcon,
} from 'lucide-react';
import type { Category, DocumentItem, SiteContentItem } from '@/types/database';
import { VisualTextEditor } from './VisualTextEditor';

interface ContentManagerClientProps {
  initialContent: SiteContentItem[];
  contentTableReady: boolean;
  initialDocs: DocumentItem[];
  categories: Category[];
}

type AdminTab = 'pdfs' | 'categories' | 'text';

export function ContentManagerClient({
  initialContent,
  contentTableReady,
  initialDocs,
  categories: initialCategories,
}: ContentManagerClientProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('text');

  // 1. Website Text state
  const [contentItems, setContentItems] = useState<SiteContentItem[]>(initialContent);
  const [savingText, setSavingText] = useState(false);
  const [textFeedback, setTextFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  // 2. Categories Control state
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [newCatName, setNewCatName] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('📚');
  const [newCatShort, setNewCatShort] = useState('');
  const [newCatParent, setNewCatParent] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [editCatName, setEditCatName] = useState('');
  const [editCatIcon, setEditCatIcon] = useState('');
  const [editCatShort, setEditCatShort] = useState('');
  const [editCatParent, setEditCatParent] = useState('');
  const [editCatDesc, setEditCatDesc] = useState('');
  const [confirmDeleteCatId, setConfirmDeleteCatId] = useState<string | null>(null);
  const [catFeedback, setCatFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [busyCat, setBusyCat] = useState(false);

  // 3. PDF Management state
  const [docs, setDocs] = useState<DocumentItem[]>(initialDocs);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editCatId, setEditCatId] = useState('');
  const [replaceFile, setReplaceFile] = useState<File | null>(null);
  const [replaceProgress, setReplaceProgress] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [pdfFeedback, setPdfFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [busyDoc, setBusyDoc] = useState(false);

  // 4. Add New PDF state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCatId, setNewCatId] = useState(initialCategories[0]?.id ?? '');
  const [newPdfFile, setNewPdfFile] = useState<File | null>(null);
  const [newThumbFile, setNewThumbFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [addError, setAddError] = useState<string | null>(null);

  const catNameMap = new Map(categories.map((c) => [c.id, c.name]));
  const selectedDoc = docs.find((d) => d.id === selectedDocId) ?? null;

  async function handleSaveSlot(key: string, nextText: string) {
    setSavingText(true);
    setTextFeedback(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, content: nextText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTextFeedback({ type: 'err', msg: data.error || 'Could not save text.' });
      } else {
        setContentItems((prev) =>
          prev.map((item) =>
            item.key === key ? { ...item, content: data.item?.content ?? nextText } : item
          )
        );
        setTextFeedback({ type: 'ok', msg: 'Website text updated and published.' });
      }
    } catch {
      setTextFeedback({ type: 'err', msg: 'Network error while saving text.' });
    } finally {
      setSavingText(false);
    }
  }

  // Category CRUD handlers
  async function handleCreateCategory(e: React.FormEvent) {
    e.preventDefault();
    setCatFeedback(null);
    setBusyCat(true);
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCatName,
          icon: newCatIcon || '📚',
          short_form: newCatShort || undefined,
          parent_id: newCatParent || null,
          description: newCatDesc || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCatFeedback({ type: 'err', msg: data.error || 'Failed to create category.' });
      } else {
        setCategories((prev) => [...prev, data.category]);
        setNewCatName('');
        setNewCatShort('');
        setNewCatParent('');
        setNewCatDesc('');
        setCatFeedback({ type: 'ok', msg: `Category "${data.category.name}" created.` });
      }
    } finally {
      setBusyCat(false);
    }
  }

  function startEditCategory(cat: Category) {
    setEditingCat(cat);
    setEditCatName(cat.name);
    setEditCatIcon(cat.icon ?? '');
    setEditCatShort(cat.short_form ?? '');
    setEditCatParent(cat.parent_id ?? '');
    setEditCatDesc(cat.description ?? '');
    setCatFeedback(null);
  }

  async function handleUpdateCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCat) return;
    setBusyCat(true);
    setCatFeedback(null);
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingCat.id,
          name: editCatName,
          icon: editCatIcon || null,
          short_form: editCatShort || null,
          parent_id: editCatParent || null,
          description: editCatDesc || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCatFeedback({ type: 'err', msg: data.error || 'Failed to update category.' });
      } else {
        setCategories((prev) =>
          prev.map((c) => (c.id === editingCat.id ? { ...c, ...data.category } : c))
        );
        setEditingCat(null);
        setCatFeedback({ type: 'ok', msg: `Category "${data.category.name}" updated.` });
      }
    } finally {
      setBusyCat(false);
    }
  }

  async function handleDeleteCategory(id: string) {
    setBusyCat(true);
    setCatFeedback(null);
    try {
      const res = await fetch(`/api/admin/categories?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        setCatFeedback({ type: 'err', msg: data.error || 'Could not delete category.' });
      } else {
        setCategories((prev) => prev.filter((c) => c.id !== id));
        setConfirmDeleteCatId(null);
        setCatFeedback({ type: 'ok', msg: 'Category deleted.' });
      }
    } finally {
      setBusyCat(false);
    }
  }

  // PDF CRUD handlers
  function selectPdf(doc: DocumentItem) {
    setSelectedDocId(doc.id);
    setEditTitle(doc.title);
    setEditDesc(doc.description);
    setEditCatId(doc.category_id);
    setReplaceFile(null);
    setConfirmDeleteId(null);
    setPdfFeedback(null);
  }

  async function savePdfMetadata(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedDoc) return;
    setBusyDoc(true);
    setPdfFeedback(null);
    try {
      const res = await fetch('/api/admin/documents', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedDoc.id,
          title: editTitle,
          description: editDesc,
          category_id: editCatId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPdfFeedback({ type: 'err', msg: data.error || 'Failed to update PDF details.' });
      } else {
        setDocs((prev) =>
          prev.map((d) => (d.id === selectedDoc.id ? { ...d, ...data.document } : d))
        );
        setPdfFeedback({ type: 'ok', msg: 'PDF details updated.' });
      }
    } catch {
      setPdfFeedback({ type: 'err', msg: 'Network error updating PDF.' });
    } finally {
      setBusyDoc(false);
    }
  }

  async function handleReplacePdfFile() {
    if (!selectedDoc || !replaceFile) return;
    if (replaceFile.type !== 'application/pdf') {
      setPdfFeedback({ type: 'err', msg: 'Only PDF files are allowed.' });
      return;
    }
    if (replaceFile.size > 20 * 1024 * 1024) {
      setPdfFeedback({ type: 'err', msg: 'PDF must be 20MB or smaller.' });
      return;
    }

    setBusyDoc(true);
    setPdfFeedback(null);
    setReplaceProgress(0);

    const fd = new FormData();
    fd.append('id', selectedDoc.id);
    fd.append('file', replaceFile);

    try {
      const result = await uploadWithProgress('/api/admin/documents', 'PATCH', fd, setReplaceProgress);
      setDocs((prev) =>
        prev.map((d) => (d.id === selectedDoc.id ? { ...d, ...result.document } : d))
      );
      setReplaceFile(null);
      setPdfFeedback({ type: 'ok', msg: 'PDF file replaced successfully.' });
    } catch (err) {
      setPdfFeedback({
        type: 'err',
        msg: err instanceof Error ? err.message : 'Failed to replace PDF file.',
      });
    } finally {
      setBusyDoc(false);
      setReplaceProgress(null);
    }
  }

  async function togglePublishStatus(doc: DocumentItem) {
    setBusyDoc(true);
    setPdfFeedback(null);
    const nextPublished = doc.is_published === false ? true : false;
    try {
      const res = await fetch('/api/admin/documents', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: doc.id, is_published: nextPublished }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPdfFeedback({ type: 'err', msg: data.error || 'Could not update visibility.' });
      } else {
        setDocs((prev) =>
          prev.map((d) => (d.id === doc.id ? { ...d, is_published: nextPublished } : d))
        );
        setPdfFeedback({
          type: 'ok',
          msg: nextPublished
            ? 'PDF is now visible on the public website.'
            : 'PDF removed from the public website (kept in Admin).',
        });
      }
    } finally {
      setBusyDoc(false);
    }
  }

  async function handleConfirmDelete(docId: string) {
    setBusyDoc(true);
    setPdfFeedback(null);
    try {
      const res = await fetch(`/api/admin/documents?id=${encodeURIComponent(docId)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        setPdfFeedback({ type: 'err', msg: data.error || 'Delete failed.' });
      } else {
        setDocs((prev) => prev.filter((d) => d.id !== docId));
        setSelectedDocId(null);
        setConfirmDeleteId(null);
        setPdfFeedback({ type: 'ok', msg: 'PDF permanently deleted from database and storage.' });
      }
    } finally {
      setBusyDoc(false);
    }
  }

  async function handleAddNewPdf(e: React.FormEvent) {
    e.preventDefault();
    setAddError(null);

    if (!newPdfFile) {
      setAddError('Please select a PDF file.');
      return;
    }
    if (newPdfFile.type !== 'application/pdf') {
      setAddError('Only .pdf files are allowed.');
      return;
    }
    if (newPdfFile.size > 20 * 1024 * 1024) {
      setAddError('PDF file must be 20MB or smaller.');
      return;
    }
    if (newThumbFile) {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(newThumbFile.type)) {
        setAddError('Thumbnail must be PNG, JPEG, or WebP.');
        return;
      }
      if (newThumbFile.size > 5 * 1024 * 1024) {
        setAddError('Thumbnail must be 5MB or smaller.');
        return;
      }
    }

    const fd = new FormData();
    fd.append('title', newTitle);
    fd.append('description', newDesc);
    fd.append('category_id', newCatId);
    fd.append('file', newPdfFile);
    if (newThumbFile) {
      fd.append('thumbnail', newThumbFile);
    }

    setUploadProgress(0);
    try {
      const result = await uploadWithProgress('/api/admin/documents', 'POST', fd, setUploadProgress);
      setDocs((prev) => [result.document, ...prev]);
      setNewTitle('');
      setNewDesc('');
      setNewPdfFile(null);
      setNewThumbFile(null);
      setShowAddModal(false);
      setPdfFeedback({ type: 'ok', msg: `"${result.document.title}" published to public website!` });
    } catch (err) {
      setAddError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploadProgress(null);
    }
  }

  return (
    <div className="space-y-6">
      {!contentTableReady && (
        <div className="rounded-2xl border-2 border-[#1B1B3A] bg-[#FFC933]/30 p-4 text-xs sm:text-sm font-bold">
          Note: Run <code className="px-1.5 py-0.5 rounded bg-white">supabase/migration_content_manager.sql</code> in your Supabase SQL Editor to persist edited website text and publish/unpublish states.
        </div>
      )}

      {/* Unified Admin Control Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('text')}
            className={`sticker-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black cursor-pointer ${
              activeTab === 'text'
                ? 'bg-[#FFC933] text-[#1B1B3A]'
                : 'bg-white dark:bg-[#212142]'
            }`}
          >
            <Type className="h-4 w-4" />
            Website Text
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('categories')}
            className={`sticker-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black cursor-pointer ${
              activeTab === 'categories'
                ? 'bg-[#3DDC97] text-[#1B1B3A]'
                : 'bg-white dark:bg-[#212142]'
            }`}
          >
            <FolderTree className="h-4 w-4" />
            Categories ({categories.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pdfs')}
            className={`sticker-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black cursor-pointer ${
              activeTab === 'pdfs'
                ? 'bg-[#6BB6FF] text-[#1B1B3A]'
                : 'bg-white dark:bg-[#212142]'
            }`}
          >
            <FileText className="h-4 w-4" />
            PDF Library ({docs.length})
          </button>
        </div>

        <Link
          href="/"
          target="_blank"
          className="sticker-pill inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[#212142] px-4 py-2 text-xs font-black"
        >
          Open Public Site <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* TAB 1: VISUAL USER-PAGE-STYLE TEXT EDITOR */}
      {activeTab === 'text' && (
        <section className="space-y-4">
          {textFeedback && (
            <div
              className={`flex items-center gap-2 rounded-xl border-2 border-[#1B1B3A] p-3 text-xs font-bold ${
                textFeedback.type === 'ok'
                  ? 'bg-[#3DDC97]/25 text-[#1B1B3A] dark:text-[#F6F1E6]'
                  : 'bg-[#FF5A4E]/20 text-[#FF5A4E]'
              }`}
            >
              {textFeedback.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{textFeedback.msg}</span>
            </div>
          )}

          <VisualTextEditor
            items={contentItems}
            onSaveSlot={handleSaveSlot}
            saving={savingText}
          />
        </section>
      )}

      {/* TAB 2: COMPLETE CATEGORY CONTROL */}
      {activeTab === 'categories' && (
        <section className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display font-black text-2xl">
              Category & Shelf Control
            </h2>
            <p className="text-xs text-[#52527A] dark:text-[#B8B5D0]">
              Create, edit, organize parent/child shelves, or remove categories across the website.
            </p>
          </div>

          {catFeedback && (
            <div
              className={`flex items-center gap-2 rounded-xl border-2 border-[#1B1B3A] p-3 text-xs font-bold ${
                catFeedback.type === 'ok'
                  ? 'bg-[#3DDC97]/25 text-[#1B1B3A] dark:text-[#F6F1E6]'
                  : 'bg-[#FF5A4E]/20 text-[#FF5A4E]'
              }`}
            >
              {catFeedback.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{catFeedback.msg}</span>
            </div>
          )}

          {/* Create Category Form */}
          <form
            onSubmit={handleCreateCategory}
            className="rounded-2xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] p-4 sm:p-5 grid gap-3 sm:grid-cols-6"
          >
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-black uppercase mb-1">Name</label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="e.g., Business English"
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-black uppercase mb-1">Icon</label>
              <input
                type="text"
                value={newCatIcon}
                onChange={(e) => setNewCatIcon(e.target.value)}
                placeholder="📚"
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] font-black uppercase mb-1">Short Form</label>
              <input
                type="text"
                value={newCatShort}
                onChange={(e) => setNewCatShort(e.target.value)}
                placeholder="e.g., n."
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-black uppercase mb-1">Parent Shelf (Optional)</label>
              <select
                value={newCatParent}
                onChange={(e) => setNewCatParent(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
              >
                <option value="">Top-Level Shelf</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-5">
              <input
                type="text"
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Short category description..."
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busyCat}
              className="sticker-btn rounded-xl bg-[#3DDC97] px-4 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer disabled:opacity-60"
            >
              Add Category
            </button>
          </form>

          {/* Edit Category Inline Form */}
          {editingCat && (
            <form
              onSubmit={handleUpdateCategory}
              className="rounded-2xl border-2 border-[#1B1B3A] bg-[#FFC933]/25 p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-lg">
                  Editing: {editingCat.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingCat(null)}
                  className="rounded-lg border-2 border-[#1B1B3A] bg-white p-1 text-[#1B1B3A] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  required
                  value={editCatName}
                  onChange={(e) => setEditCatName(e.target.value)}
                  placeholder="Category name"
                  className="rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={editCatIcon}
                  onChange={(e) => setEditCatIcon(e.target.value)}
                  placeholder="Icon"
                  className="rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={editCatShort}
                  onChange={(e) => setEditCatShort(e.target.value)}
                  placeholder="Short form (e.g. n.)"
                  className="rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                />
                <select
                  value={editCatParent}
                  onChange={(e) => setEditCatParent(e.target.value)}
                  className="rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                >
                  <option value="">Top-Level Shelf</option>
                  {categories
                    .filter((c) => c.id !== editingCat.id)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
                <input
                  type="text"
                  value={editCatDesc}
                  onChange={(e) => setEditCatDesc(e.target.value)}
                  placeholder="Description"
                  className="sm:col-span-3 rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={busyCat}
                  className="sticker-btn rounded-xl bg-[#FFC933] px-4 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer"
                >
                  Save Category
                </button>
              </div>
            </form>
          )}

          {/* Categories List */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const parentName = cat.parent_id ? catNameMap.get(cat.parent_id) : null;
              return (
                <div
                  key={cat.id}
                  className="rounded-2xl border-2 border-[#1B1B3A] bg-[#FFF6E5]/60 dark:bg-[#15152B]/60 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-black text-base truncate">
                        {cat.icon ? `${cat.icon} ` : ''}
                        {cat.name}
                      </span>
                      {cat.short_form && (
                        <span className="rounded-full border border-[#1B1B3A] bg-white px-2 py-0.5 text-[10px] font-black text-[#1B1B3A]">
                          {cat.short_form}
                        </span>
                      )}
                    </div>
                    {parentName && (
                      <span className="text-[11px] font-bold text-[#FF5A4E] block mt-0.5">
                        Inside: {parentName}
                      </span>
                    )}
                    {cat.description && (
                      <p className="text-xs text-[#52527A] dark:text-[#B8B5D0] mt-1 line-clamp-2">
                        {cat.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#1B1B3A]/15">
                    <Link
                      href={`/category/${cat.slug}`}
                      target="_blank"
                      className="text-xs font-bold hover:text-[#FF5A4E]"
                    >
                      View Page
                    </Link>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEditCategory(cat)}
                        aria-label={`Edit ${cat.name}`}
                        className="rounded-lg border-2 border-[#1B1B3A] bg-[#6BB6FF] p-1.5 text-[#1B1B3A] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>

                      {confirmDeleteCatId === cat.id ? (
                        <button
                          type="button"
                          disabled={busyCat}
                          onClick={() => handleDeleteCategory(cat.id)}
                          className="rounded-lg border-2 border-[#1B1B3A] bg-[#FF5A4E] px-2 py-1 text-[10px] font-black text-white cursor-pointer"
                        >
                          Confirm
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCatId(cat.id)}
                          aria-label={`Delete ${cat.name}`}
                          className="rounded-lg border-2 border-[#1B1B3A] bg-[#FF5A4E] p-1.5 text-white cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: PDF MANAGEMENT + ADD NEW PDF */}
      {activeTab === 'pdfs' && (
        <section className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[#6BB6FF]" />
              <div>
                <h2 className="font-display font-black text-2xl">
                  PDF Library ({docs.length})
                </h2>
                <p className="text-xs text-[#52527A] dark:text-[#B8B5D0]">
                  Click any PDF item to edit details, replace the file, unpublish, or delete.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowAddModal((v) => !v);
                setAddError(null);
              }}
              className="sticker-btn inline-flex items-center gap-2 rounded-xl bg-[#FF5A4E] px-5 py-2.5 text-sm font-black text-white cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add New PDF
            </button>
          </div>

          {pdfFeedback && (
            <div
              className={`flex items-center gap-2 rounded-xl border-2 border-[#1B1B3A] p-3 text-xs font-bold ${
                pdfFeedback.type === 'ok'
                  ? 'bg-[#3DDC97]/25 text-[#1B1B3A] dark:text-[#F6F1E6]'
                  : 'bg-[#FF5A4E]/20 text-[#FF5A4E]'
              }`}
            >
              {pdfFeedback.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{pdfFeedback.msg}</span>
            </div>
          )}

          {/* Add New PDF Form */}
          {showAddModal && (
            <form
              onSubmit={handleAddNewPdf}
              className="rounded-2xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-xl">Add New PDF</h3>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border-2 border-[#1B1B3A] bg-white p-1 text-[#1B1B3A] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {addError && (
                <p className="rounded-xl border-2 border-[#1B1B3A] bg-[#FF5A4E]/20 p-2.5 text-xs font-bold text-[#FF5A4E]">
                  {addError}
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-black uppercase mb-1">PDF Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g., Modal Verbs Study Guide"
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Category</label>
                  <select
                    value={newCatId}
                    onChange={(e) => setNewCatId(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    required
                    maxLength={400}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Brief summary of this PDF..."
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-1">
                    PDF File (.pdf, max 20MB)
                  </label>
                  <input
                    type="file"
                    accept="application/pdf"
                    required
                    onChange={(e) => setNewPdfFile(e.target.files?.[0] ?? null)}
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-1">
                    Thumbnail (Optional, PNG/JPG/WebP, max 5MB)
                  </label>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => setNewThumbFile(e.target.files?.[0] ?? null)}
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              {uploadProgress !== null && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-black">
                    <span>Uploading...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full border border-[#1B1B3A] bg-white overflow-hidden">
                    <div
                      className="h-full bg-[#3DDC97] transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="sticker-btn rounded-xl bg-white px-4 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadProgress !== null}
                  className="sticker-btn rounded-xl bg-[#3DDC97] px-5 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer disabled:opacity-60"
                >
                  {uploadProgress !== null ? 'Publishing...' : 'Save & Publish PDF'}
                </button>
              </div>
            </form>
          )}

          {/* Selected PDF Action Panel */}
          {selectedDoc && (
            <div className="rounded-2xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display font-black text-xl">
                  Manage: {selectedDoc.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedDocId(null)}
                  className="rounded-lg border-2 border-[#1B1B3A] bg-white p-1 text-[#1B1B3A] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={savePdfMetadata} className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-black uppercase mb-1">PDF Title</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Category</label>
                  <select
                    value={editCatId}
                    onChange={(e) => setEditCatId(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    required
                    maxLength={400}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={busyDoc}
                    className="sticker-btn rounded-xl bg-[#FFC933] px-5 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer disabled:opacity-60"
                  >
                    Save Details
                  </button>
                </div>
              </form>

              {/* Replace PDF File */}
              <div className="pt-4 border-t-2 border-dashed border-[#1B1B3A]/15 space-y-2">
                <label className="block text-xs font-black uppercase">Replace PDF File</label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setReplaceFile(e.target.files?.[0] ?? null)}
                    className="flex-1 rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#212142] px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    disabled={!replaceFile || busyDoc}
                    onClick={handleReplacePdfFile}
                    className="sticker-btn inline-flex items-center gap-1.5 rounded-xl bg-[#6BB6FF] px-4 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer disabled:opacity-50"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    {replaceProgress !== null ? `Uploading ${replaceProgress}%` : 'Replace File'}
                  </button>
                </div>
              </div>

              {/* Visibility & Delete */}
              <div className="pt-4 border-t-2 border-dashed border-[#1B1B3A]/15 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={busyDoc}
                  onClick={() => togglePublishStatus(selectedDoc)}
                  className="sticker-btn inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer"
                >
                  {selectedDoc.is_published === false ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#3DDC97]" />
                      Restore to Public Website
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-[#FF5A4E]" />
                      Remove from Public Website
                    </>
                  )}
                </button>

                {confirmDeleteId === selectedDoc.id ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#FF5A4E]">
                      Permanently delete?
                    </span>
                    <button
                      type="button"
                      disabled={busyDoc}
                      onClick={() => handleConfirmDelete(selectedDoc.id)}
                      className="sticker-btn rounded-xl bg-[#FF5A4E] px-4 py-1.5 text-xs font-black text-white cursor-pointer"
                    >
                      Yes, Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="sticker-btn rounded-xl bg-white px-3 py-1.5 text-xs font-black text-[#1B1B3A] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selectedDoc.id)}
                    className="sticker-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FF5A4E] px-4 py-2 text-xs font-black text-white cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete PDF
                  </button>
                )}
              </div>
            </div>
          )}

          {/* PDF List */}
          <div className="grid gap-4 sm:grid-cols-2">
            {docs.map((doc) => {
              const isSelected = doc.id === selectedDocId;
              const catName = doc.category?.name || catNameMap.get(doc.category_id) || 'Uncategorized';
              const uploadDate = new Date(doc.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });
              const fileName = doc.file_url.split('/').pop() || `${doc.slug}.pdf`;

              return (
                <div
                  key={doc.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => selectPdf(doc)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectPdf(doc);
                    }
                  }}
                  className={`rounded-2xl border-2 border-[#1B1B3A] p-4 transition-all cursor-pointer flex gap-4 items-start ${
                    isSelected
                      ? 'bg-[#FFC933]/35 shadow-[4px_4px_0_#1B1B3A]'
                      : 'bg-[#FFF6E5]/60 dark:bg-[#15152B]/60 hover:bg-[#FFF6E5]'
                  }`}
                >
                  <div className="h-20 w-16 shrink-0 rounded-xl border-2 border-[#1B1B3A] bg-white overflow-hidden flex items-center justify-center">
                    {doc.thumbnail_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={doc.thumbnail_url}
                        alt={doc.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-1">
                        <ImageIcon className="h-5 w-5 mx-auto text-[#1B1B3A]/40" />
                        <span className="text-[9px] font-black text-[#1B1B3A]/60 block mt-0.5">
                          PDF
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#1B1B3A] bg-white px-2 py-0.5 text-[10px] font-black text-[#1B1B3A]">
                        {catName}
                      </span>
                      {doc.is_published === false && (
                        <span className="rounded-full border border-[#1B1B3A] bg-[#FF5A4E] px-2 py-0.5 text-[10px] font-black text-white">
                          Hidden
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-black text-base truncate">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-[#52527A] dark:text-[#B8B5D0] line-clamp-2">
                      {doc.description}
                    </p>
                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#52527A] dark:text-[#B8B5D0]">
                      <span className="truncate max-w-[180px]" title={fileName}>
                        {fileName}
                      </span>
                      <span>{uploadDate}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function uploadWithProgress(
  url: string,
  method: 'POST' | 'PATCH',
  formData: FormData,
  onProgress: (pct: number) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(data);
        } else {
          reject(new Error(data.error || `Request failed (${xhr.status})`));
        }
      } catch {
        reject(new Error(`Server error (${xhr.status})`));
      }
    };
    xhr.onerror = () => reject(new Error('Network error during upload.'));
    xhr.send(formData);
  });
}
