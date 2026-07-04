'use client';

import { Star, UserCheck, MessageCircle } from 'lucide-react';

const reviews = [
  { name: 'Mrs. Sharma', rating: 5, comment: 'Asha was kind, punctual and very patient.', date: 'Jul 2, 2026' },
  { name: 'Mr. Patel', rating: 4, comment: 'Great care during the visit, thank you.', date: 'Jun 28, 2026' },
  { name: 'Ms. Iyer', rating: 5, comment: 'Excellent communication and attention to detail.', date: 'Jun 22, 2026' },
];

export default function ReviewsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Reviews</h1>
          <p className="text-gray-500 mt-2 max-w-2xl">See caregiver feedback, ratings, and comments from recent visits.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-3xl bg-purple-600 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-purple-100 hover:bg-purple-700 transition">
          <MessageCircle size={16} /> Leave Review
        </button>
      </div>

      <div className="grid gap-6">
        {reviews.map((review) => (
          <div key={review.name} className="rounded-[3rem] border border-gray-100 bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-lg font-black text-gray-900">{review.name}</p>
                <div className="mt-2 flex items-center gap-2 text-yellow-500">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} size={16} />
                  ))}
                </div>
              </div>
              <span className="rounded-full bg-purple-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-purple-700">{review.date}</span>
            </div>
            <p className="mt-6 text-sm text-gray-600">“{review.comment}”</p>
          </div>
        ))}
      </div>
    </div>
  );
}
