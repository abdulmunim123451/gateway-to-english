'use client';

import { useEffect } from 'react';

export function ViewTracker({ docId }: { docId: string }) {
  useEffect(() => {
    fetch(`/api/documents/${docId}/view`, { method: 'POST' }).catch(() => {});
  }, [docId]);

  return null;
}

