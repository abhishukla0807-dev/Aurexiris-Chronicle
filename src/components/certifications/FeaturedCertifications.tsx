import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Award, ArrowRight, Loader2 } from 'lucide-react';
import { Certification } from '../../content/certifications';
import { CertificationCard } from './CertificationCard';
import { CertificationLightbox } from './CertificationLightbox';

export const FeaturedCertifications = () => {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const response = await fetch('/api/certifications');
        const data = await response.json();
        setCertifications(data.filter((c: Certification) => c.featured).slice(0, 3));
      } catch (error) {
        console.error('Failed to fetch featured certifications:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCerts();
  }, []);

  const handleNext = () => {
    if (!selectedCert) return;
    const currentIndex = certifications.findIndex(c => c.id === selectedCert.id);
    const nextIndex = (currentIndex + 1) % certifications.length;
    setSelectedCert(certifications[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedCert) return;
    const currentIndex = certifications.findIndex(c => c.id === selectedCert.id);
    const prevIndex = (currentIndex - 1 + certifications.length) % certifications.length;
    setSelectedCert(certifications[prevIndex]);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-electric-blue/10 rounded-2xl flex items-center justify-center border border-electric-blue/20">
            <Award className="w-6 h-6 text-electric-blue" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-text-primary">Certifications</h2>
            <p className="text-text-muted">Verified credentials and achievements.</p>
          </div>
        </div>
        <Link 
          to="/certifications" 
          className="hidden md:flex items-center text-electric-blue hover:underline font-bold"
        >
          View All <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-electric-blue animate-spin" />
        </div>
      ) : certifications.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <CertificationCard 
              key={cert.id} 
              certification={cert} 
              onView={setSelectedCert} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-bg-secondary/30 border border-dashed border-border-primary rounded-3xl">
          <p className="text-text-muted">No featured certifications yet.</p>
        </div>
      )}

      <div className="mt-10 md:hidden">
        <Link 
          to="/certifications" 
          className="flex items-center justify-center w-full bg-bg-secondary border border-border-primary py-4 rounded-2xl text-text-primary font-bold"
        >
          View All Certifications <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>

      {selectedCert && (
        <CertificationLightbox
          certification={selectedCert}
          onClose={() => setSelectedCert(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </section>
  );
};
