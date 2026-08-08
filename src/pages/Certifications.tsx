import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Globe, Plus, Loader2 } from 'lucide-react';
import { Certification } from '../content/certifications';
import { CertificationGrid } from '../components/certifications/CertificationGrid';
import { CertificationFilter } from '../components/certifications/CertificationFilter';
import { CertificationLightbox } from '../components/certifications/CertificationLightbox';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

export const Certifications = () => {
  const { isAdmin } = useAuth();
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [activeTopic, setActiveTopic] = useState('all');
  const [activePlatform, setActivePlatform] = useState('all');
  const [activeYear, setActiveYear] = useState('all');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        setError(null);
        const data = await api.get('/api/certifications');
        setCertifications(data);
      } catch (error) {
        console.error('Failed to fetch certifications:', error);
        setError('Failed to load certifications. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCerts();
  }, []);

  const platforms = useMemo(() =>
    Array.from(new Set(certifications.map(c => c.platform))).sort(),
    [certifications]);

  const years = useMemo(() =>
    Array.from(new Set(certifications.map(c => c.issueDate.split('-')[0]))).sort((a, b) => b.localeCompare(a)),
    [certifications]);

  const filteredCerts = useMemo(() => {
    return certifications.filter(cert => {
      const topicMatch = activeTopic === 'all' || cert.topic === activeTopic;
      const platformMatch = activePlatform === 'all' || cert.platform === activePlatform;
      const yearMatch = activeYear === 'all' || cert.issueDate.startsWith(activeYear);
      return topicMatch && platformMatch && yearMatch;
    });
  }, [certifications, activeTopic, activePlatform, activeYear]);

  const handleNext = () => {
    if (!selectedCert) return;
    const currentIndex = filteredCerts.findIndex(c => c.id === selectedCert.id);
    const nextIndex = (currentIndex + 1) % filteredCerts.length;
    setSelectedCert(filteredCerts[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedCert) return;
    const currentIndex = filteredCerts.findIndex(c => c.id === selectedCert.id);
    const prevIndex = (currentIndex - 1 + filteredCerts.length) % filteredCerts.length;
    setSelectedCert(filteredCerts[prevIndex]);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-40">
        <Loader2 className="w-12 h-12 text-electric-blue animate-spin mb-4" />
        <p className="text-text-muted">Loading certifications...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-40">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-xl font-bold text-text-primary mb-2">Something went wrong</h3>
        <p className="text-text-secondary mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-electric-blue hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <header className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary">Certifications</h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              Verified credentials earned while learning in public. Each certificate represents a milestone in my engineering journey.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-6 bg-bg-secondary border border-border-primary p-4 rounded-2xl">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-electric-blue" />
                <div>
                  <div className="text-xl font-bold text-text-primary">{certifications.length}</div>
                  <div className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Certificates</div>
                </div>
              </div>
              <div className="w-px h-8 bg-border-primary" />
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-neon-purple" />
                <div>
                  <div className="text-xl font-bold text-text-primary">{platforms.length}</div>
                  <div className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Platforms</div>
                </div>
              </div>
            </div>

            {isAdmin && (
              <Link
                to="/certifications/add"
                className="bg-electric-blue hover:bg-blue-600 text-white px-6 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-electric-blue/20 transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>Add New</span>
              </Link>
            )}
          </div>
        </motion.div>
      </header>

      <CertificationFilter
        activeTopic={activeTopic}
        setActiveTopic={setActiveTopic}
        activePlatform={activePlatform}
        setActivePlatform={setActivePlatform}
        activeYear={activeYear}
        setActiveYear={setActiveYear}
        platforms={platforms}
        years={years}
      />

      {/* ✅ Loading state inside content area */}
      <CertificationGrid
        certifications={filteredCerts}
        onView={setSelectedCert}
        onDelete={(id) => setCertifications(prev => prev.filter(c => c.id !== id))}
      />

      {filteredCerts.length === 0 && !isLoading && (
        <div className="text-center py-20 bg-bg-secondary/30 border border-dashed border-border-primary rounded-3xl">
          <ShieldCheck className="w-12 h-12 text-text-muted mx-auto mb-4 opacity-20" />
          <h3 className="text-xl font-bold text-text-secondary">No certificates found</h3>
          <p className="text-text-muted">Try adjusting your filters to see more results.</p>
        </div>
      )}

      <CertificationLightbox
        certification={selectedCert}
        onClose={() => setSelectedCert(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
};