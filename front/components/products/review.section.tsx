'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Star, Send } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import toast from 'react-hot-toast'
import { clsx } from 'clsx'
import { CreateReviewDto } from '@/types/CreateReviewDto'
import { productsApi } from '@/lib/Api'

export function ReviewSection({ productId }: { productId: number }) {
  const { isAuthenticated, user } = useAuthStore()
  const qc = useQueryClient()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [form, setForm] = useState<CreateReviewDto>({ rating: 0, title: '', comment: '' })

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => productsApi.getReviews(productId).then(r => r.data.data ?? []),
  })

  const mutation = useMutation({
    mutationFn: (data: CreateReviewDto) => productsApi.createReview(productId, data),
    onSuccess: () => {
      toast.success('Review submitted!')
      setForm({ rating: 0, title: '', comment: '' })
      setRating(0)
      qc.invalidateQueries({ queryKey: ['reviews', productId] })
      qc.invalidateQueries({ queryKey: ['product'] })
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message ?? 'Could not submit review')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) { toast.error('Please select a rating'); return }
    mutation.mutate({ ...form, rating })
  }

  return (
    <section className="mt-16 pt-12 border-t border-coffee-100">
      <h2 className="section-title mb-8">Customer Reviews</h2>

      {isAuthenticated && (
        <div className="card p-6 mb-8 bg-cream-50">
          <h3 className="font-semibold text-espresso mb-4">Write a Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Star picker */}
            <div>
              <label className="text-sm text-coffee-500 mb-2 block">Your Rating</label>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(s => (
                <button
                    key={s}
                    type="button"
                    onClick={() => {
                        setRating(s)
                        setForm(f => ({ ...f, rating: s }))
                    }}
                    onMouseEnter={() => setHoverRating(s)}
                    onMouseLeave={() => setHoverRating(0)}
                    aria-label={`Rate ${s} out of 5`}
                    className="p-1 transition-transform hover:scale-110"
                    >
                    <Star
                        className={clsx(
                        'w-7 h-7 fill-current transition-colors',
                        s <= (hoverRating || rating) ? 'star-filled' : 'star-empty'
                        )}
                    />
                </button>
                ))}
              </div>
            </div>

            <div>
              <input
                type="text"
                placeholder="Review title (optional)"
                value={form.title ?? ''}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                className="input"
                maxLength={100}
              />
            </div>

            <div>
              <textarea
                placeholder="Share your experience with this product..."
                value={form.comment ?? ''}
                onChange={e => setForm(f => ({ ...f, comment: e.target.value }))}
                className="input min-h-[100px] resize-none"
                maxLength={1000}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={mutation.isPending}>
              <Send className="w-4 h-4" />
              {mutation.isPending ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      )}

      {reviews.length === 0 ? (
        <div className="text-center py-12 text-coffee-400">
          <p className="text-lg">No reviews yet.</p>
          <p className="text-sm mt-1">Be the first to share your experience!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map(review => (
            <div key={review.id} className="card p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-coffee-200 flex items-center justify-center text-sm font-bold text-coffee-700">
                    {review.userName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-espresso">{review.userName}</p>
                    <p className="text-xs text-coffee-400">
                      {new Date(review.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className={clsx('w-4 h-4 fill-current', s <= review.rating ? 'star-filled' : 'star-empty')} />
                  ))}
                </div>
              </div>

              {review.title && (
                <h4 className="font-semibold text-espresso mt-3">{review.title}</h4>
              )}
              {review.comment && (
                <p className="text-coffee-600 mt-2 leading-relaxed">{review.comment}</p>
              )}

              {review.isVerified && (
                <span className="inline-flex items-center gap-1 mt-3 text-xs text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
                  ✓ Verified Purchase
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}