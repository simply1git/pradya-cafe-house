import React, { useState } from 'react';
import { Star, MessageSquarePlus, MessageCircle, Mail, Quote } from 'lucide-react';
import { CAFE_INFO, VERIFIED_REVIEWS } from '../data/menuData';

export default function ReviewsSection({ onNotify }) {
  const [guestReviews, setGuestReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('pradya_guest_reviews');
      return saved ? JSON.parse(saved) : VERIFIED_REVIEWS;
    } catch {
      return VERIFIED_REVIEWS;
    }
  });

  const [reviewerName, setReviewerName] = useState('');
  const [favoriteItem, setFavoriteItem] = useState('Kadak Ginger Tea');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const highlightChoices = [
    'Kadak Ginger Tea',
    'Hot Filter Coffee',
    'Cafe Masala Maggi',
    'Toasted Bread Omelette',
    'Fresh Layered Cakes',
    'Lemon Tea',
  ];

  const handlePublishReview = (viaChannel) => {
    if (!reviewerName.trim()) {
      setError('Please add your name so we can credit your review.');
      return;
    }
    if (!comment.trim() || comment.trim().length < 6) {
      setError('Please write a short note about your visit.');
      return;
    }
    setError('');

    const newEntry = {
      id: Date.now(),
      name: reviewerName.trim(),
      favorite: favoriteItem,
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newEntry, ...guestReviews].slice(0, 6);
    setGuestReviews(updated);
    try {
      localStorage.setItem('pradya_guest_reviews', JSON.stringify(updated));
    } catch {
      // Ignore storage quota restrictions
    }

    const formatted = [
      `*Customer Review — Pradya Cafe House*`,
      `⭐ *Rating:* ${'★'.repeat(rating)} (${rating}/5)`,
      `👤 *Guest:* ${newEntry.name}`,
      `☕ *Favorite:* ${newEntry.favorite}`,
      `💬 *Review:* "${newEntry.comment}"`,
    ].join('\n');

    if (viaChannel === 'whatsapp') {
      window.open(
        `https://wa.me/91${CAFE_INFO.phone}?text=${encodeURIComponent(formatted)}`,
        '_blank',
        'noopener,noreferrer'
      );
      onNotify('Review added to preview and opened in WhatsApp for Prajwal!', 'success');
    } else if (viaChannel === 'email') {
      window.location.href = `mailto:${CAFE_INFO.email}?subject=${encodeURIComponent(
        `Customer Review from ${newEntry.name}`
      )}&body=${encodeURIComponent(formatted)}`;
      onNotify('Review saved locally and drafted in your email app!', 'success');
    }

    setReviewerName('');
    setComment('');
    setRating(5);
  };

  return (
    <section id="reviews" className="scroll-mt-20 py-16 sm:py-24 bg-parchment-50 text-roast-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Authentic Review Wall */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-700 mb-2">
                Guestbook & Community Voices
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-roast-950 tracking-tight">
                Real Customer Reviews
              </h2>
              <p className="mt-2 text-sm text-roast-700 leading-relaxed">
                We never use fake testimonials. Visited us in Yelahanka New Town? Share an honest note about your tea, coffee, or snack — Prajwal personally reads and features real guest stories here.
              </p>
            </div>

            {guestReviews.length === 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-white border border-dashed border-roast-300 flex flex-col justify-between min-h-[200px]">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-roast-200" />
                  </div>
                  <p className="text-sm text-roast-700 leading-relaxed my-4">
                    This spot is reserved for our very first verified guest review. Tried our ginger chai or masala Maggi? Tell us what felt like home!
                  </p>
                  <p className="font-mono text-[11px] text-roast-400 uppercase tracking-wider">
                    Verified Guest Slot #01
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-parchment-100/80 border border-dashed border-roast-300 flex flex-col justify-between min-h-[200px]">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-amber-400/60">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-roast-200" />
                  </div>
                  <p className="text-sm text-roast-700 leading-relaxed my-4">
                    Share your favorite pairing — filter coffee & cookies, or toasted cheese bread omelette — directly using the guestbook form.
                  </p>
                  <p className="font-mono text-[11px] text-roast-400 uppercase tracking-wider">
                    Verified Guest Slot #02
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {guestReviews.map((review) => (
                  <article
                    key={review.id}
                    className="p-5 rounded-2xl bg-white border border-roast-200/80 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(review.rating)].map((_, idx) => (
                            <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="font-mono text-[10px] text-roast-500">{review.date}</span>
                      </div>
                      <p className="text-sm text-roast-800 leading-relaxed">"{review.comment}"</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-roast-100 flex items-center justify-between gap-2">
                      <span className="font-serif font-bold text-sm text-roast-950">
                        {review.name}
                      </span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-parchment-100 text-roast-700">
                        {review.favorite}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Interactive Guest Review Composer */}
          <div className="lg:col-span-5 min-w-0 bg-white rounded-3xl p-6 sm:p-7 border border-roast-200 shadow-lg">
            <div className="flex items-center gap-3 pb-4 border-b border-roast-100 mb-5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <MessageSquarePlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-roast-950">Leave a Review</h3>
                <p className="text-xs text-roast-600">Preview instantly & send to Prajwal</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Interactive Star Rating */}
              <div>
                <label className="block text-xs font-semibold text-roast-800 mb-1.5">
                  Your Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1.5 rounded-lg hover:bg-parchment-100 transition-colors"
                      aria-label={`Rate ${star} out of 5 stars`}
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          star <= rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-roast-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-mono text-xs font-semibold text-roast-600">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="review-name" className="block text-xs font-semibold text-roast-800 mb-1">
                  Your Name *
                </label>
                <input
                  id="review-name"
                  name="reviewerName"
                  type="text"
                  placeholder="e.g. Ananya"
                  value={reviewerName}
                  onChange={(e) => {
                    setReviewerName(e.target.value);
                    setError('');
                  }}
                  className="w-full h-11 px-3.5 rounded-xl bg-parchment-50 border border-roast-200 text-sm text-roast-950 placeholder-roast-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-roast-800 mb-1.5">
                  What did you enjoy?
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {highlightChoices.map((choice) => (
                    <button
                      type="button"
                      key={choice}
                      onClick={() => setFavoriteItem(choice)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                        favoriteItem === choice
                          ? 'bg-roast-950 text-amber-300 border-roast-950'
                          : 'bg-parchment-50 text-roast-700 border-roast-200 hover:border-roast-400'
                      }`}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="block text-xs font-semibold text-roast-800 mb-1">
                  Your Honest Experience *
                </label>
                <textarea
                  id="review-comment"
                  name="reviewComment"
                  rows="3"
                  placeholder="Tell future guests about the taste, warmth, or your favorite drink..."
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    setError('');
                  }}
                  className="w-full p-3.5 rounded-xl bg-parchment-50 border border-roast-200 text-sm text-roast-950 placeholder-roast-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handlePublishReview('whatsapp')}
                  className="w-full sm:w-auto sm:flex-1 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePublishReview('email')}
                  className="w-full sm:w-auto h-11 px-4 rounded-xl bg-parchment-100 hover:bg-parchment-200 active:scale-[0.98] text-roast-900 font-semibold text-xs border border-roast-200 flex items-center justify-center gap-2 transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
