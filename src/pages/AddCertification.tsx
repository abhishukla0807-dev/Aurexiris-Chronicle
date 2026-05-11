import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { TOPICS } from '../constants';
import { cn } from '../utils';

export const AddCertification = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');

  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    platform: '',
    issuedBy: '',
    issueDate: '',
    expiryDate: '',
    credentialId: '',
    topic: 'Cloud',
    courseUrl: '',
    description: '',
    featured: false,
    skills: '',
  });

  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    if (editId) {
      const fetchCert = async () => {
        setIsFetching(true);
        try {
          const response = await fetch('/api/certifications');
          const certs = await response.json();
          const certToEdit = certs.find((c: any) => c.id === editId);
          if (certToEdit) {
            setFormData({
              title: certToEdit.title,
              platform: certToEdit.platform,
              issuedBy: certToEdit.issuedBy || '',
              issueDate: certToEdit.issueDate,
              expiryDate: certToEdit.expiryDate === 'Lifetime' ? '' : certToEdit.expiryDate,
              credentialId: certToEdit.credentialId || '',
              topic: certToEdit.topic,
              courseUrl: certToEdit.courseUrl,
              description: certToEdit.description || '',
              featured: certToEdit.featured,
              skills: certToEdit.skills ? certToEdit.skills.join(', ') : '',
            });
            setPreview(certToEdit.certificateImage);
          }
        } catch (err) {
          console.error('Failed to fetch certification:', err);
        } finally {
          setIsFetching(false);
        }
      };
      fetchCert();
    }
  }, [editId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !editId) {
      setError('Please upload a certificate image');
      return;
    }

    setIsLoading(true);
    setError(null);

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'expiryDate' && !value) {
        data.append(key, 'Lifetime');
      } else {
        data.append(key, value.toString());
      }
    });
    
    if (file) {
      data.append('certificate', file);
    }

    try {
      const token = localStorage.getItem('admin_passkey');
      const url = editId ? `/api/certifications/${editId}` : '/api/certifications';
      const method = editId ? 'PUT' : 'POST';
      
      // If PUT, our backend is using @PutMapping("/{id}") which expects @RequestParam too.
      const response = await fetch(url, {
        method: method,
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: data,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save certification');
      }

      setSuccess(true);
      setTimeout(() => navigate('/certifications'), 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => navigate('/certifications')}
        className="flex items-center text-text-muted hover:text-text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Certifications
      </button>

      {isFetching ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-12 h-12 text-electric-blue animate-spin mb-4" />
          <p className="text-text-muted">Loading certification data...</p>
        </div>
      ) : (
        <div className="bg-bg-secondary border border-border-primary rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              {editId ? 'Edit Certification' : 'Add New Certification'}
            </h1>
            <p className="text-text-secondary">
              {editId ? 'Update your achievement details.' : 'Fill in the details to showcase your achievement.'}
            </p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500">
              <AlertCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-8 p-4 bg-neon-green/10 border border-neon-green/20 rounded-xl flex items-center gap-3 text-neon-green">
              <CheckCircle2 className="w-5 h-5" />
              <p className="text-sm font-medium">Certification saved successfully! Redirecting...</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* File Upload */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Certificate Image</label>
              <div 
                className={cn(
                  "relative aspect-video rounded-2xl border-2 border-dashed border-border-primary overflow-hidden group transition-all",
                  !preview && "hover:border-electric-blue/50 bg-bg-tertiary/30"
                )}
              >
                {preview ? (
                  <>
                    <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <label className="cursor-pointer bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                        Change Image
                        <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                      </label>
                    </div>
                  </>
                ) : (
                  <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer">
                    <Upload className="w-10 h-10 text-text-muted mb-4 group-hover:text-electric-blue transition-colors" />
                    <span className="text-sm font-medium text-text-muted group-hover:text-text-primary transition-colors">
                      Click to upload certificate (PNG, JPG)
                    </span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                  </label>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Title</label>
                <input
                  required
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                  placeholder="e.g. AWS Certified Solutions Architect"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Platform</label>
                <input
                  required
                  type="text"
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                  placeholder="e.g. Coursera, Udemy, AWS"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Issued By</label>
                <input
                  required
                  type="text"
                  value={formData.issuedBy}
                  onChange={(e) => setFormData({ ...formData, issuedBy: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                  placeholder="e.g. Amazon Web Services"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Topic</label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all appearance-none"
                >
                  {TOPICS.map(topic => (
                    <option key={topic.id} value={topic.id}>{topic.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Issue Date</label>
                <input
                  required
                  type="month"
                  value={formData.issueDate}
                  onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Expiry Date (Optional)</label>
                <input
                  type="month"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Credential ID (Optional)</label>
                <input
                  type="text"
                  value={formData.credentialId}
                  onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                  placeholder="e.g. AWS-123456"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Course URL</label>
                <input
                  required
                  type="url"
                  value={formData.courseUrl}
                  onChange={(e) => setFormData({ ...formData, courseUrl: e.target.value })}
                  className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Skills (Comma separated)</label>
              <input
                type="text"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all"
                placeholder="e.g. React, TypeScript, Node.js"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-text-primary uppercase tracking-widest">Description</label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-bg-tertiary border border-border-primary rounded-xl px-4 py-3 text-text-primary focus:border-electric-blue outline-none transition-all resize-none"
                placeholder="Briefly describe what you learned..."
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-5 h-5 rounded border-border-primary bg-bg-tertiary text-electric-blue focus:ring-electric-blue"
              />
              <label htmlFor="featured" className="text-sm font-medium text-text-secondary cursor-pointer">
                Feature this certification on the homepage
              </label>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-electric-blue hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-electric-blue/20 transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{editId ? 'Updating...' : 'Adding...'} Certification...</span>
                </>
              ) : (
                <span>{editId ? 'Update Certification' : 'Add Certification'}</span>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
