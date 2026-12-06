'use client';

import { useState, useRef } from 'react';
import {
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  ExternalLink,
} from 'lucide-react';

interface PdfViewerProps {
  docId: string;
  slug: string;
  title: string;
  fileUrl: string;
  pages: number;
  fileSize: string;
}

export function PdfViewer({
  docId,
  slug,
  title,
  fileUrl,
  pages,
  fileSize,
}: PdfViewerProps) {
  const [zoom, setZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  async function handleDownload() {
    setDownloading(true);
    try {
      await fetch(`/api/documents/${docId}/download`, { method: 'POST' });
    } catch {
      // Allow download even if analytics increment fails
    }
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = `${slug}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloading(false);
  }

  async function toggleFullscreen() {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  }

  return (
    <div
      ref={containerRef}
      className="sticker-card bg-white dark:bg-[#212142] overflow-hidden"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-[2.5px] border-[#1B1B3A] bg-[#FFF6E5] dark:bg-[#15152B] px-4 py-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
          <span className="rounded-lg border-2 border-[#1B1B3A] bg-[#FF5A4E] px-2 py-0.5 text-white font-black">
            PDF
          </span>
          <span>
            {pages} pages • {fileSize}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(70, z - 15))}
            aria-label="Zoom out PDF"
            className="sticker-btn rounded-lg bg-white dark:bg-[#212142] p-1.5 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="text-xs font-black min-w-[42px] text-center">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(160, z + 15))}
            aria-label="Zoom in PDF"
            className="sticker-btn rounded-lg bg-white dark:bg-[#212142] p-1.5 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen PDF'}
            className="sticker-btn rounded-lg bg-white dark:bg-[#212142] p-1.5 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open PDF in new tab"
            className="sticker-btn rounded-lg bg-white dark:bg-[#212142] p-1.5"
          >
            <ExternalLink className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="sticker-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFC933] px-4 py-1.5 text-xs sm:text-sm font-black text-[#1B1B3A] cursor-pointer disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {downloading ? 'Starting...' : 'Download PDF'}
          </button>
        </div>
      </div>

      {/* Embedded PDF Frame */}
      <div className="bg-[#eae4d7] dark:bg-[#0e0e1e] overflow-auto h-[520px] sm:h-[620px] flex justify-center">
        <iframe
          src={`${fileUrl}#toolbar=0&view=FitH`}
          title={`${title} PDF Preview`}
          style={{ width: `${zoom}%`, minWidth: '100%' }}
          className="h-full border-0"
        />
      </div>
    </div>
  );
}

