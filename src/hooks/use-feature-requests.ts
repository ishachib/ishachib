import { useState, useEffect, useCallback } from 'react';
import type { VoteState } from '@/components/board/UpvoteButton';
import {
  getStoredRequests,
  getRequestVoteSummary,
  STORE_CHANGE_EVENT,
} from '@/lib/local-store';

export interface FeatureRequest {
  id: string;
  title: string;
  description: string;
  category: string | null;
  status: string;
  submitter_id: string;
  created_at: string;
  updated_at: string;
  up_count: number;
  down_count: number;
  vote_state: VoteState;
  submitter_name: string | null;
}

interface UseFeatureRequestsOptions {
  statusFilter?: string | null;
  categoryFilter?: string | null;
  searchQuery?: string;
  sortBy?: 'votes' | 'date';
  userId?: string | null;
}

export function useFeatureRequests(options: UseFeatureRequestsOptions = {}) {
  const { statusFilter, categoryFilter, searchQuery, sortBy = 'votes', userId } = options;
  const [requests, setRequests] = useState<FeatureRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRequests = useCallback(() => {
    const rawRequests = getStoredRequests();

    const filtered = rawRequests.filter(r => {
      if (statusFilter && r.status !== statusFilter) return false;
      if (categoryFilter && r.category !== categoryFilter) return false;
      if (searchQuery?.trim()) {
        const term = searchQuery.trim().toLowerCase();
        const matchesTitle = r.title.toLowerCase().includes(term);
        const matchesDesc = r.description.toLowerCase().includes(term);
        if (!matchesTitle && !matchesDesc) return false;
      }
      return true;
    });

    const enriched: FeatureRequest[] = filtered.map(r => {
      const summary = getRequestVoteSummary(r.id, userId ?? null);
      return {
        ...r,
        ...summary,
      };
    });

    enriched.sort((a, b) => {
      if (sortBy === 'votes') {
        const netA = a.up_count - a.down_count;
        const netB = b.up_count - b.down_count;
        return netB - netA;
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    setRequests(enriched);
    setIsLoading(false);
  }, [statusFilter, categoryFilter, searchQuery, sortBy, userId]);

  useEffect(() => {
    fetchRequests();
    window.addEventListener(STORE_CHANGE_EVENT, fetchRequests);
    return () => window.removeEventListener(STORE_CHANGE_EVENT, fetchRequests);
  }, [fetchRequests]);

  return { requests, isLoading, refetch: fetchRequests };
}
