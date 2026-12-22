import { useState, useEffect, useCallback } from 'react';
import {
  getStoredComments,
  addLocalComment,
  deleteLocalComment,
  getLocalUser,
  STORE_CHANGE_EVENT,
  type StoredComment,
} from '@/lib/local-store';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';
import { Trash2, Send, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface CommentSectionProps {
  requestId: string;
  userId: string;
}

export function CommentSection({ requestId, userId }: CommentSectionProps) {
  const [comments, setComments] = useState<StoredComment[]>([]);
  const [newComment, setNewComment] = useState('');

  const fetchComments = useCallback(() => {
    setComments(getStoredComments(requestId));
  }, [requestId]);

  useEffect(() => {
    fetchComments();
    window.addEventListener(STORE_CHANGE_EVENT, fetchComments);
    return () => window.removeEventListener(STORE_CHANGE_EVENT, fetchComments);
  }, [fetchComments]);

  const handleSubmit = () => {
    const trimmed = newComment.trim();
    if (!trimmed) return;

    const currentUser = getLocalUser();
    addLocalComment({
      request_id: requestId,
      user_id: userId,
      author_name: currentUser?.name ?? 'User',
      text: trimmed,
    });
    setNewComment('');
  };

  const handleDelete = (commentId: string) => {
    deleteLocalComment(commentId);
    toast.success('Comment deleted');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold text-foreground">
          Discussion{comments.length > 0 ? ` (${comments.length})` : ''}
        </h2>
      </div>

      {/* Comment input */}
      <div className="space-y-2">
        <Textarea
          placeholder="Share your thoughts..."
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
          className="resize-none text-sm"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {typeof navigator !== 'undefined' && navigator.platform.includes('Mac') ? '⌘' : 'Ctrl'}+Enter to submit
          </span>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={!newComment.trim()}
            className="gap-1.5"
          >
            <Send className="h-3.5 w-3.5" />
            Comment
          </Button>
        </div>
      </div>

      {/* Comments list */}
      {comments.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border bg-muted/30 p-5 text-center">
          <p className="text-sm text-muted-foreground">
            No comments yet. Be the first to share your thoughts!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {comments.map(comment => (
            <div key={comment.id} className="group rounded-lg border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {(comment.author_name ?? 'A').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-sm font-medium text-foreground">
                      {comment.author_name ?? 'Anonymous'}
                    </span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                    </span>
                  </div>
                </div>
                {comment.user_id === userId && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive p-1 rounded"
                    title="Delete comment"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground whitespace-pre-wrap pl-9">
                {comment.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
