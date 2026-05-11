import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Certification } from '../../content/certifications';
import { CertificationCard } from './CertificationCard';

interface CertificationGridProps {
  certifications: Certification[];
  onView: (cert: Certification) => void;
  onDelete?: (id: string) => void;
}

export const CertificationGrid: React.FC<CertificationGridProps> = ({ certifications, onView, onDelete }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <AnimatePresence mode="popLayout">
        {certifications.map((cert) => (
          <CertificationCard 
            key={cert.id} 
            certification={cert} 
            onView={onView} 
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
