import React, { useState } from 'react';
import { Star, X, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../lib/api';
import { triggerHaptic } from '../lib/telegram';

interface RatingModalProps {
  requestId: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const RatingModal: React.FC<RatingModalProps> = ({ requestId, isOpen, onClose, onSuccess }) => {
  const { t, refreshRequests } = useApp();
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  if (!isOpen) return null;

  const compliments = ['Punctual', 'Clean work', 'Polite', 'Quick service', 'Fair price', 'Professional'];

  const toggleTag = (tag: string) => {
    triggerHaptic('light');
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    triggerHaptic('medium');

    const fullComment = selectedTags.length > 0
      ? `[${selectedTags.join(', ')}] ${comment.trim()}`
      : comment.trim();

    try {
      await api.createReview(requestId, rating, fullComment || undefined);
      await refreshRequests();
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      console.error('Failed to submit review:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-slate-900 text-center mb-1">
          {t.requests.rateMaster}
        </h3>
        <p className="text-xs text-slate-500 text-center mb-5">
          How was the quality of work delivered by the master?
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Star Rating */}
          <div className="flex items-center justify-center gap-2 py-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                id={`rating-star-${star}`}
                onClick={() => {
                  triggerHaptic('light');
                  setRating(star);
                }}
                className="p-1 transition transform hover:scale-110 active:scale-95"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= rating
                      ? 'text-amber-400 fill-amber-400 drop-shadow-sm'
                      : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Compliments / Tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              What did you like most?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {compliments.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition ${
                      active
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-medium'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comment */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Feedback (Optional)
            </label>
            <textarea
              id="review-comment-textarea"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Leave a helpful comment for other customers in Tajikistan..."
              className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          {/* Submit */}
          <button
            id="submit-review-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl font-semibold text-sm shadow-md transition flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Submitting...</span>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>{t.common.submit}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
