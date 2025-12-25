
import React, { useState } from 'react';
import type { Page } from '../App';
import { StarIcon } from '../components/icons';

interface ProjectReviewPageProps {
  designerName: string;
  onNavigate: (page: Page) => void;
}

const ProjectReviewPage: React.FC<ProjectReviewPageProps> = ({ designerName, onNavigate }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    // In a real app, you would submit the rating and comment here.
    console.log({ rating, comment });
    onNavigate('home');
  };

  return (
    <div className="bg-white min-h-full flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mx-auto text-center bg-white border border-brand-light rounded-lg shadow-xl p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-brand-dark">Proyek Selesai!</h1>
          <p className="mt-4 text-brand-muted">
            Terima kasih telah menyelesaikan proyek Anda dengan <span className="font-semibold text-brand-dark">{designerName}</span>.
            Bagaimana pengalaman Anda?
          </p>

          <div className="mt-8">
            <p className="font-semibold text-brand-dark">Beri Peringkat</p>
            <div className="flex justify-center gap-2 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transform transition-transform hover:scale-125"
                >
                  <StarIcon
                    className="w-10 h-10"
                    filled={(hoverRating || rating) >= star}
                    title={`${star} stars`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 text-left">
            <label htmlFor="comment" className="font-semibold text-brand-dark">
              Tinggalkan Komentar (Opsional)
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={`Bagikan pemikiran Anda tentang kolaborasi dengan ${designerName}...`}
              className="mt-2 w-full p-3 border rounded-md bg-white h-32 focus:ring-2 focus:ring-brand-dark/20 outline-none"
            ></textarea>
          </div>

          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="mt-8 w-full bg-brand-accent text-white p-4 font-bold rounded-lg hover:bg-brand-accent/90 transition-colors disabled:bg-brand-light disabled:cursor-not-allowed"
          >
            Kirim Ulasan & Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectReviewPage;
