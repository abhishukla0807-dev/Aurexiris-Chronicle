import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink, Download } from 'lucide-react';
import { Certification } from '../../content/certifications';

interface CertificationLightboxProps {
  certification: Certification | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const CertificationLightbox: React.FC<CertificationLightboxProps> = ({
  certification,
  onClose,
  onNext,
  onPrev
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    if (certification) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [certification, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {certification && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-10"
          onClick={onClose}
        >
          {/* Controls */}
          <div className="absolute top-6 right-6 flex items-center gap-4 z-[110]">
            <a
              href={certification.certificateImage}
              download
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              onClick={(e) => e.stopPropagation()}
              title="Download"
            >
              <Download className="w-6 h-6" />
            </a>
            <button
              onClick={onClose}
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors hidden md:block z-[110]"
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors hidden md:block z-[110]"
            aria-label="Next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Image Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-5xl w-full max-h-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={certification.certificateImage}
              alt={certification.title}
              className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-lg"
            />
            
            <div className="mt-8 text-center max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{certification.title}</h2>
              <p className="text-slate-400 mb-4">{certification.platform} • Issued {certification.issueDate}</p>
              <div className="flex items-center justify-center gap-4">
                <a
                  href={certification.courseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-electric-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Course
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
