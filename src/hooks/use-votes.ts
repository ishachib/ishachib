import { useCallback, useState } from 'react';
import type { VoteState } from '@/components/board/UpvoteButton';
import { setLocalVote } from '@/lib/local-store';

export function useVotes(userId: string | null) {
  const [optimisticVotes, setOptimisticVotes] = useState<Map<string, VoteState>>(new Map());

  const handleVote = useCallback(async (requestId: string, currentState: VoteState, type: 'up' | 'down') => {
    if (!userId) return;

    const voteType: 1 | -1 = type === 'up' ? 1 : -1;
    const isSameType = (currentState === 'up' && type === 'up') || (currentState === 'down' && type === 'down');
    const newState: VoteState = isSameType ? null : type;

    setOptimisticVotes(prev => new Map(prev).set(requestId, newState));
    setLocalVote(requestId, userId, isSameType ? null : voteType);
  }, [userId]);

  const getVoteState = useCallback((requestId: string, serverState: VoteState): VoteState => {
    return optimisticVotes.has(requestId) ? optimisticVotes.get(requestId)! : serverState;
  }, [optimisticVotes]);

  return { handleVote, getVoteState };
}
