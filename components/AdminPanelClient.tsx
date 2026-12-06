'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Upload,
  Trash2,
  Star,
  FolderPlus,
  FileText,
  Eye,
  Download,
  CheckCircle2,
  AlertCircle,
  Pencil,
  X,
} from 'lucide-react';
import type { Category, DocumentItem } from '@/types/database';

interface AdminPanelClientProps {
  initialDocs: DocumentItem[];
  initialCategories: Category[];
}

export function AdminPanelClient({
  initialDocs,
  initialCategories,
}: AdminPanelClientProps) {
  const [docs, setDocs] = useState<DocumentItem[]>(initialDocs);
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  // Upload form state
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(initialCategories[0]?.id ?? '');
  const [level, setLevel] = useState<'beginner' | 'medium' | 'advanced'>('beginner');
  const [pages, setPages] = useState('8');
  const [tags, setTags] = useState('');
  const [description, setDescription] = useState('');
  const [bodyHtml, setBodyHtml] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  // Edit document state
  const [editingDoc, setEditingDoc] = useState<DocumentItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editLevel, setEditLevel] = useState<'beginner' | 'medium' | 'advanced'>('beginner');
  const [editCategoryId, setEditCategoryId] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  // Category form state
  const [catName, setCatName] = useState('');
  const [catIcon, setCatIcon] = useState('📚');
  const [catDesc, setCatDesc] = useState('');
  const [catFeedback, setCatFeedback] = useState<string | null>(null);

  const totalViews = docs.reduce((s, d) => s + d.view_count, 0);
  const totalDownloads = docs.reduce((s, d) => s + d.download_count, 0);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    if (!file) {
      setFeedback({ type: 'err', msg: 'Please choose a PDF file to upload.' });
      return;
    }
    if (file.type !== 'application/pdf') {
      setFeedback({ type: 'err', msg: 'Only PDF files are allowed.' });
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setFeedback({ type: 'err', msg: 'PDF must be 20MB or smaller.' });
      return;
    }

    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', title);
    fd.append('category_id', categoryId);
    fd.append('level', level);
    fd.append('pages', pages);
    fd.append('tags', tags);
    fd.append('description', description);
    fd.append('body_html', bodyHtml);
    fd.append('is_featured', String(isFeatured));

    try {
      const res = await fetch('/api/admin/documents', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', msg: data.error || 'Upload failed' });
      } else {
        setDocs((prev) => [data.document, ...prev]);
        setTitle('');
        setTags('');
        setDescription('');
        setBodyHtml('');
        setFile(null);
        setFeedback({ type: 'ok', msg: 'PDF uploaded and published!' });
      }
    } catch {
      setFeedback({ type: 'err', msg: 'Network error during upload.' });
    } finally {
      setUploading(false);
    }
  }

  function startEdit(doc: DocumentItem) {
    setEditingDoc(doc);
    setEditTitle(doc.title);
    setEditDesc(doc.description);
    setEditLevel(doc.level);
    setEditCategoryId(doc.category_id);
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingDoc) return;
    setSavingEdit(true);
    try {
      const res = await fetch('/api/admin/documents', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingDoc.id,
          title: editTitle,
          description: editDesc,
          level: editLevel,
          category_id: editCategoryId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.document) {
        setDocs((prev) =>
          prev.map((d) => (d.id === editingDoc.id ? { ...d, ...data.document } : d))
        );
        setEditingDoc(null);
      } else {
        setFeedback({ type: 'err', msg: data.error || 'Could not update document.' });
      }
    } finally {
      setSavingEdit(false);
    }
  }

  async function toggleFeatured(doc: DocumentItem) {
    const res = await fetch('/api/admin/documents', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: doc.id, is_featured: !doc.is_featured }),
    });
    if (res.ok) {
      setDocs((prev) =>
        prev.map((d) => (d.id === doc.id ? { ...d, is_featured: !d.is_featured } : d))
      );
    }
  }

  async function deleteDoc(id: string) {
    const res = await fetch(`/api/admin/documents?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setDocs((prev) => prev.filter((d) => d.id !== id));
    }
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault();
    setCatFeedback(null);
    if (!catName.trim()) return;
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: catName, icon: catIcon, description: catDesc }),
    });
    const data = await res.json();
    if (res.ok && data.category) {
      setCategories((prev) => [...prev, data.category]);
      setCatName('');
      setCatDesc('');
      setCatFeedback(`Added category "${data.category.name}".`);
    } else {
      setCatFeedback(data.error || 'Could not create category.');
    }
  }

  async function deleteCategory(id: string) {
    const res = await fetch(`/api/admin/categories?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  }

  return (
    <div className="space-y-10">
      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sticker-card bg-[#FFC933] text-[#1B1B3A] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase">Total PDFs</span>
            <FileText className="h-5 w-5" />
          </div>
          <p className="font-display font-black text-4xl mt-2">{docs.length}</p>
        </div>
        <div className="sticker-card bg-[#3DDC97] text-[#1B1B3A] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase">Total Downloads</span>
            <Download className="h-5 w-5" />
          </div>
          <p className="font-display font-black text-4xl mt-2">
            {totalDownloads.toLocaleString()}
          </p>
        </div>
        <div className="sticker-card bg-[#6BB6FF] text-[#1B1B3A] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase">Total Views</span>
            <Eye className="h-5 w-5" />
          </div>
          <p className="font-display font-black text-4xl mt-2">
            {totalViews.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Upload PDF Form */}
      <section className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <Upload className="h-5 w-5 text-[#FF5A4E]" />
          <h2 className="font-display font-black text-2xl">Upload New Study PDF</h2>
        </div>

        {feedback && (
          <div
            className={`flex items-center gap-2 rounded-xl border-2 border-[#1B1B3A] p-3 text-sm font-bold ${
              feedback.type === 'ok'
                ? 'bg-[#3DDC97]/25 text-[#1B1B3A] dark:text-[#F6F1E6]'
                : 'bg-[#FF5A4E]/20 text-[#FF5A4E]'
            }`}
          >
            {feedback.type === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.msg}</span>
          </div>
        )}

        <form onSubmit={handleUpload} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-black uppercase mb-1">Note Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Modals: Can, Could, May & Might Guide"
              className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase mb-1">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-black uppercase mb-1">Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as 'beginner' | 'medium' | 'advanced')}
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2 text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="medium">Medium</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-black uppercase mb-1">Pages</label>
              <input
                type="number"
                min={1}
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase mb-1">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="modals, grammar, beginner"
              className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase mb-1">
              PDF File (max 20MB)
            </label>
            <input
              type="file"
              accept="application/pdf"
              required
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3 py-1.5 text-xs"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-black uppercase mb-1">
              SEO Meta Description (under 160 chars)
            </label>
            <input
              type="text"
              required
              maxLength={160}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Clear summary shown on Google and note cards..."
              className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-black uppercase mb-1">
              Full Study Notes HTML (300+ words recommended for SEO)
            </label>
            <textarea
              rows={6}
              required
              value={bodyHtml}
              onChange={(e) => setBodyHtml(e.target.value)}
              placeholder="<h2>Definition</h2><p>...</p>"
              className="w-full rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3.5 py-2 text-sm font-mono"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-sm font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4"
              />
              Feature on Home Page
            </label>

            <button
              type="submit"
              disabled={uploading}
              className="sticker-btn rounded-xl bg-[#FF5A4E] px-6 py-2.5 text-sm font-black text-white cursor-pointer disabled:opacity-60"
            >
              {uploading ? 'Uploading...' : 'Publish PDF Note'}
            </button>
          </div>
        </form>
      </section>

      {/* Edit Modal / Inline Card */}
      {editingDoc && (
        <section className="sticker-card bg-[#FFF6E5] dark:bg-[#212142] p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-black text-xl">
              Edit: {editingDoc.title}
            </h2>
            <button
              type="button"
              onClick={() => setEditingDoc(null)}
              aria-label="Close edit form"
              className="rounded-lg border-2 border-[#1B1B3A] p-1 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleSaveEdit} className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-black uppercase mb-1">Title</label>
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#15152B] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-black uppercase mb-1">Category</label>
              <select
                value={editCategoryId}
                onChange={(e) => setEditCategoryId(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#15152B] px-3.5 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-black uppercase mb-1">Level</label>
              <select
                value={editLevel}
                onChange={(e) => setEditLevel(e.target.value as 'beginner' | 'medium' | 'advanced')}
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#15152B] px-3.5 py-2 text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="medium">Medium</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-black uppercase mb-1">Description</label>
              <input
                type="text"
                required
                maxLength={400}
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className="w-full rounded-xl border-2 border-[#1B1B3A] bg-white dark:bg-[#15152B] px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingDoc(null)}
                className="sticker-btn rounded-xl bg-white px-4 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="sticker-btn rounded-xl bg-[#3DDC97] px-5 py-2 text-xs font-black text-[#1B1B3A] cursor-pointer disabled:opacity-60"
              >
                {savingEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Manage Documents Table */}
      <section className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-4">
        <h2 className="font-display font-black text-2xl">Manage Documents</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[#1B1B3A]">
                <th className="py-2 pr-4 font-black">Title</th>
                <th className="py-2 px-3 font-black">Level</th>
                <th className="py-2 px-3 font-black">Downloads</th>
                <th className="py-2 px-3 font-black">Featured</th>
                <th className="py-2 pl-3 font-black text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B1B3A]/10 dark:divide-white/10">
              {docs.map((doc) => (
                <tr key={doc.id}>
                  <td className="py-3 pr-4 font-bold">
                    <Link href={`/notes/${doc.slug}`} className="hover:text-[#FF5A4E]">
                      {doc.title}
                    </Link>
                  </td>
                  <td className="py-3 px-3 capitalize">{doc.level}</td>
                  <td className="py-3 px-3">{doc.download_count}</td>
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(doc)}
                      aria-label="Toggle featured"
                      className={`rounded-lg border-2 border-[#1B1B3A] px-2.5 py-1 text-xs font-black cursor-pointer ${
                        doc.is_featured ? 'bg-[#FFC933] text-[#1B1B3A]' : 'bg-transparent'
                      }`}
                    >
                      <Star className="h-3.5 w-3.5 inline mr-1" />
                      {doc.is_featured ? 'Featured' : 'Standard'}
                    </button>
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(doc)}
                        aria-label={`Edit ${doc.title}`}
                        className="rounded-lg border-2 border-[#1B1B3A] bg-[#6BB6FF] p-1.5 text-[#1B1B3A] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDoc(doc.id)}
                        aria-label={`Delete ${doc.title}`}
                        className="rounded-lg border-2 border-[#1B1B3A] bg-[#FF5A4E] p-1.5 text-white cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Manage Categories */}
      <section className="sticker-card bg-white dark:bg-[#212142] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2">
          <FolderPlus className="h-5 w-5 text-[#3DDC97]" />
          <h2 className="font-display font-black text-2xl">
            Manage Categories ({categories.length})
          </h2>
        </div>

        <form onSubmit={handleAddCategory} className="grid gap-3 sm:grid-cols-4">
          <input
            type="text"
            required
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            placeholder="Category name"
            className="rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={catIcon}
            onChange={(e) => setCatIcon(e.target.value)}
            placeholder="Icon (e.g. 📚)"
            className="rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={catDesc}
            onChange={(e) => setCatDesc(e.target.value)}
            placeholder="Short description"
            className="rounded-xl border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="sticker-btn rounded-xl bg-[#3DDC97] px-4 py-2 text-sm font-black text-[#1B1B3A] cursor-pointer"
          >
            Create Category
          </button>
        </form>

        {catFeedback && (
          <p className="text-xs font-bold text-[#3DDC97]">{catFeedback}</p>
        )}

        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-3 py-1 text-xs font-bold"
            >
              <span>
                {cat.icon ? `${cat.icon} ` : ''}
                {cat.name}
              </span>
              <button
                type="button"
                onClick={() => deleteCategory(cat.id)}
                aria-label={`Delete category ${cat.name}`}
                className="text-[#FF5A4E] hover:opacity-75 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
