import type { VoteState } from '@/components/board/UpvoteButton';

export interface LocalUser {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface StoredFeatureRequest {
  id: string;
  title: string;
  description: string;
  category: string | null;
  status: string;
  submitter_id: string;
  submitter_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface StoredVote {
  request_id: string;
  user_id: string;
  vote_type: 1 | -1;
}

export interface StoredComment {
  id: string;
  request_id: string;
  user_id: string;
  author_name: string | null;
  text: string;
  created_at: string;
}

const STORAGE_KEYS = {
  USER: 'upvote_local_user',
  REQUESTS: 'upvote_local_requests',
  VOTES: 'upvote_local_votes',
  COMMENTS: 'upvote_local_comments',
} as const;

export const STORE_CHANGE_EVENT = 'upvote-local-store-change';

function notifyStoreChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(STORE_CHANGE_EVENT));
  }
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
  notifyStoreChange();
}

const SEED_REQUESTS: StoredFeatureRequest[] = [
  {
    id: 'req-1',
    title: 'Dark mode for the dashboard',
    description: 'Add a toggleable dark theme across all views to reduce eye strain during late-night sessions.',
    category: 'Design',
    status: 'Planned',
    submitter_id: 'seed-user-1',
    submitter_name: 'Alex Rivera',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: 'req-2',
    title: 'API rate-limit monitoring',
    description: 'Expose real-time usage metrics and alerts when approaching API rate limits.',
    category: 'Backend',
    status: 'In progress',
    submitter_id: 'seed-user-2',
    submitter_name: 'Samira Patel',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
  },
  {
    id: 'req-3',
    title: 'Slack integration for notifications',
    description: 'Send instant Slack messages to a chosen channel when new ideas are submitted or status changes.',
    category: 'Integrations',
    status: 'New',
    submitter_id: 'seed-user-3',
    submitter_name: 'Jordan Lee',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: 'req-4',
    title: 'CSV export for analytics data',
    description: 'Allow exporting filtered feature request lists and vote counts to CSV for quarterly planning.',
    category: 'Analytics',
    status: 'Shipped',
    submitter_id: 'seed-user-1',
    submitter_name: 'Alex Rivera',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    updated_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
  },
];

const SEED_VOTES: StoredVote[] = [
  { request_id: 'req-1', user_id: 'seed-user-1', vote_type: 1 },
  { request_id: 'req-1', user_id: 'seed-user-2', vote_type: 1 },
  { request_id: 'req-1', user_id: 'seed-user-3', vote_type: 1 },
  { request_id: 'req-2', user_id: 'seed-user-1', vote_type: 1 },
  { request_id: 'req-2', user_id: 'seed-user-2', vote_type: 1 },
  { request_id: 'req-3', user_id: 'seed-user-3', vote_type: 1 },
];

function ensureSeeded() {
  if (typeof window === 'undefined') return;
  if (!window.localStorage.getItem(STORAGE_KEYS.REQUESTS)) {
    window.localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(SEED_REQUESTS));
  }
  if (!window.localStorage.getItem(STORAGE_KEYS.VOTES)) {
    window.localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(SEED_VOTES));
  }
  if (!window.localStorage.getItem(STORAGE_KEYS.COMMENTS)) {
    window.localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify([]));
  }
}

export function getLocalUser(): LocalUser | null {
  return readJson<LocalUser | null>(STORAGE_KEYS.USER, null);
}

export function signInLocal(email: string, name?: string): LocalUser {
  const cleanEmail = email.trim().toLowerCase();
  const displayName = name?.trim() || cleanEmail.split('@')[0] || 'User';
  const user: LocalUser = {
    id: `local-${cleanEmail}`,
    email: cleanEmail,
    name: displayName,
    isAdmin: true,
  };
  writeJson(STORAGE_KEYS.USER, user);
  return user;
}

export function signOutLocal() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEYS.USER);
  notifyStoreChange();
}

export function getStoredRequests(): StoredFeatureRequest[] {
  ensureSeeded();
  return readJson<StoredFeatureRequest[]>(STORAGE_KEYS.REQUESTS, SEED_REQUESTS);
}

export function getStoredVotes(): StoredVote[] {
  ensureSeeded();
  return readJson<StoredVote[]>(STORAGE_KEYS.VOTES, SEED_VOTES);
}

export function getStoredComments(requestId: string): StoredComment[] {
  ensureSeeded();
  const all = readJson<StoredComment[]>(STORAGE_KEYS.COMMENTS, []);
  return all
    .filter(c => c.request_id === requestId)
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
}

export function createLocalRequest(input: {
  title: string;
  description: string;
  category: string | null;
  submitter_id: string;
  submitter_name: string | null;
}): StoredFeatureRequest {
  const now = new Date().toISOString();
  const next: StoredFeatureRequest = {
    id: `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: input.title,
    description: input.description,
    category: input.category,
    status: 'New',
    submitter_id: input.submitter_id,
    submitter_name: input.submitter_name,
    created_at: now,
    updated_at: now,
  };
  const all = getStoredRequests();
  writeJson(STORAGE_KEYS.REQUESTS, [next, ...all]);
  return next;
}

export function updateLocalRequest(
  id: string,
  patch: Partial<Pick<StoredFeatureRequest, 'title' | 'description' | 'category' | 'status'>>,
) {
  const all = getStoredRequests();
  const updated = all.map(r =>
    r.id === id ? { ...r, ...patch, updated_at: new Date().toISOString() } : r,
  );
  writeJson(STORAGE_KEYS.REQUESTS, updated);
}

export function deleteLocalRequest(id: string) {
  const all = getStoredRequests().filter(r => r.id !== id);
  writeJson(STORAGE_KEYS.REQUESTS, all);
  const votes = getStoredVotes().filter(v => v.request_id !== id);
  writeJson(STORAGE_KEYS.VOTES, votes);
  const comments = readJson<StoredComment[]>(STORAGE_KEYS.COMMENTS, []).filter(c => c.request_id !== id);
  writeJson(STORAGE_KEYS.COMMENTS, comments);
}

export function setLocalVote(requestId: string, userId: string, voteType: 1 | -1 | null) {
  const votes = getStoredVotes().filter(
    v => !(v.request_id === requestId && v.user_id === userId),
  );
  if (voteType !== null) {
    votes.push({ request_id: requestId, user_id: userId, vote_type: voteType });
  }
  writeJson(STORAGE_KEYS.VOTES, votes);
}

export function getRequestVoteSummary(requestId: string, userId: string | null) {
  const votes = getStoredVotes().filter(v => v.request_id === requestId);
  let up_count = 0;
  let down_count = 0;
  let vote_state: VoteState = null;

  for (const v of votes) {
    if (v.vote_type === 1) up_count++;
    else if (v.vote_type === -1) down_count++;
    if (userId && v.user_id === userId) {
      vote_state = v.vote_type === -1 ? 'down' : 'up';
    }
  }

  return { up_count, down_count, vote_state };
}

export function addLocalComment(input: {
  request_id: string;
  user_id: string;
  author_name: string | null;
  text: string;
}): StoredComment {
  const next: StoredComment = {
    id: `cmt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    request_id: input.request_id,
    user_id: input.user_id,
    author_name: input.author_name,
    text: input.text,
    created_at: new Date().toISOString(),
  };
  const all = readJson<StoredComment[]>(STORAGE_KEYS.COMMENTS, []);
  writeJson(STORAGE_KEYS.COMMENTS, [...all, next]);
  return next;
}

export function deleteLocalComment(commentId: string) {
  const all = readJson<StoredComment[]>(STORAGE_KEYS.COMMENTS, []).filter(
    c => c.id !== commentId,
  );
  writeJson(STORAGE_KEYS.COMMENTS, all);
}
