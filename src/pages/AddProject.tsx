import React from 'react';
import { motion } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Save, X, Terminal, Type, Hash, Code2, Link as LinkIcon, Calendar, CheckCircle2, Loader2 } from 'lucide-react';
import { TOPICS } from '../constants';
import { cn } from '../utils';
import { api } from '../api';

export const AddProject = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');

  const [formData, setFormData] = React.useState({
    name: '',
    description: '',
    techStack: '',
    topic: 'DSA',
    status: 'in-progress',
    githubUrl: '',
    liveUrl: '',
    featured: false,
    startDate: new Date().toISOString().split('T')[0]
  });
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (editId) {
      const fetchProject = async () => {
        setIsLoading(true);
        try {
          // ✅ Fetch single project directly by ID
          const projectToEdit = await api.get(`/api/projects/${editId}`);
          setFormData({
            name: projectToEdit.name,
            description: projectToEdit.description,
            techStack: Array.isArray(projectToEdit.techStack)
              ? projectToEdit.techStack.join(', ')
              : projectToEdit.techStack,
            topic: projectToEdit.topic,
            status: projectToEdit.status,
            githubUrl: projectToEdit.githubUrl,
            liveUrl: projectToEdit.liveUrl || '',
            featured: projectToEdit.featured,
            startDate: projectToEdit.startDate
          });
        } catch (error) {
          console.error('Failed to fetch project for editing:', error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchProject();
    }
  }, [editId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        ...formData,
        techStack: formData.techStack.split(',').map(t => t.trim()).filter(t => t)
      };

      // ✅ api utility adds token automatically
      if (editId) {
        await api.put(`/api/projects/${editId}`, payload);
      } else {
        await api.post('/api/projects', payload);
      }

      navigate('/projects');
    } catch (error: any) {
      console.error('Failed to save project:', error);
      setSubmitError(error.message || 'Failed to save project. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">
            {editId ? 'Edit Project' : 'Add New Project'}
          </h1>
          <p className="text-text-secondary">
            {editId ? 'Update your project details.' : 'Showcase your creations and track your building journey.'}
          </p>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="p-2 text-text-muted hover:text-text-primary bg-bg-secondary rounded-lg border border-border-primary"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-electric-blue animate-spin mb-4" />
          <p className="text-text-muted">Loading project data...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8 bg-bg-secondary/50 border border-border-primary p-8 rounded-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-text-muted flex items-center">
                  <Type className="w-4 h-4 mr-2" /> Project Name
                </label>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. AlgoViz Java"
                  className="w-full bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors font-mono"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-muted flex items-center">
                  <Code2 className="w-4 h-4 mr-2" /> Tech Stack (comma separated)
                </label>
                <input
                  required
                  name="techStack"
                  value={formData.techStack}
                  onChange={handleChange}
                  placeholder="Java, Swing, Algorithms"
                  className="w-full bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-muted flex items-center">
                    <Terminal className="w-4 h-4 mr-2" /> Topic
                  </label>
                  <select
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className="w-full bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors appearance-none"
                  >
                    {TOPICS.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-muted flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-2" /> Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors appearance-none"
                  >
                    <option value="completed">Completed</option>
                    <option value="in-progress">In Progress</option>
                    <option value="planned">Planned</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-text-muted flex items-center">
                  <LinkIcon className="w-4 h-4 mr-2" /> GitHub URL
                </label>
                <input
                  required
                  type="url"
                  name="githubUrl"
                  value={formData.githubUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/..."
                  className="w-full bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-muted flex items-center">
                  <LinkIcon className="w-4 h-4 mr-2" /> Live Demo URL (Optional)
                </label>
                <input
                  type="url"
                  name="liveUrl"
                  value={formData.liveUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-text-muted flex items-center">
                  <Calendar className="w-4 h-4 mr-2" /> Start Date
                </label>
                <input
                  required
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-text-muted">Description</label>
            <textarea
              required
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what this project is about and what you achieved..."
              className="w-full h-32 bg-bg-primary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors resize-none"
            />
          </div>

          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="featured"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="w-5 h-5 rounded border-border-primary bg-bg-primary text-electric-blue focus:ring-electric-blue"
            />
            <label htmlFor="featured" className="text-sm font-medium text-text-secondary cursor-pointer">
              Feature this project on the homepage
            </label>
          </div>

          {/* ✅ Inline error instead of alert() */}
          {submitError && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
              {submitError}
            </div>
          )}

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "flex items-center space-x-2 bg-electric-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-electric-blue/20",
                isSubmitting && "opacity-50 cursor-not-allowed"
              )}
            >
              <Save className="w-5 h-5" />
              <span>{isSubmitting ? 'Saving...' : (editId ? 'Update Project' : 'Add Project')}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};