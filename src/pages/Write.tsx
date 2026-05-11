import React from 'react';
import { motion } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Save, X, Terminal, Type, Hash, BookOpen, Clock, Upload, Image as ImageIcon, Loader2 } from 'lucide-react';
import { TOPICS } from '../constants';
import { cn } from '../utils';

export const Write = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [formData, setFormData] = React.useState({
    title: '',
    slug: '',
    topic: 'DSA',
    tags: '',
    excerpt: '',
    content: '',
    readTime: '5 min',
    thumbnail: ''
  });
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (editId) {
      const fetchPost = async () => {
        setIsLoading(true);
        try {
          const response = await fetch('/api/posts');
          const posts = await response.json();
          const postToEdit = posts.find((p: any) => p.id === editId);
          
          if (postToEdit) {
            setFormData({
              title: postToEdit.title,
              slug: postToEdit.slug,
              topic: postToEdit.topic,
              tags: postToEdit.tags.join(', '),
              excerpt: postToEdit.excerpt,
              content: postToEdit.content,
              readTime: postToEdit.readTime,
              thumbnail: postToEdit.thumbnail || ''
            });
          }
        } catch (error) {
          console.error('Failed to fetch post for editing:', error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchPost();
    }
  }, [editId]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, thumbnail: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Auto-generate slug from title if slug is empty and not editing
      slug: name === 'title' && !prev.slug && !editId ? value.toLowerCase().replace(/ /g, '-').replace(/[^\w-]/g, '') : prev.slug
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('admin_passkey');
      const url = editId ? `/api/posts/${editId}` : '/api/posts';
      const method = editId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim()).filter(t => t)
        })
      });

      if (response.ok) {
        navigate('/blog');
      } else {
        const data = await response.json();
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Failed to save post:', error);
      alert('Failed to save post. Check console for details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-bold text-text-primary mb-2">
            {editId ? 'Edit Learning Log' : 'New Learning Log'}
          </h1>
          <p className="text-text-secondary">
            {editId ? 'Update your log with new insights.' : 'Document your daily progress and share it with the world.'}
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
          <Loader2 className="w-12 h-12 text-electric-blue animate-spin mb-4" />
          <p className="text-text-muted">Loading post data...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            {/* Thumbnail Upload Section */}
            <div className="flex flex-col items-center space-y-4 shrink-0">
              <label className="text-sm font-bold text-text-muted uppercase tracking-wider">Log Thumbnail</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative group cursor-pointer"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-electric-blue to-neon-purple rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative w-40 h-40 rounded-full bg-bg-secondary border-2 border-dashed border-border-primary flex flex-col items-center justify-center overflow-hidden group-hover:border-electric-blue transition-colors">
                  {formData.thumbnail ? (
                    <img src={formData.thumbnail} alt="Thumbnail" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center text-text-muted group-hover:text-electric-blue transition-colors">
                      <Upload className="w-8 h-8 mb-2" />
                      <span className="text-[10px] font-bold uppercase">Upload</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ImageIcon className="text-white w-6 h-6" />
                  </div>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
              <p className="text-[10px] text-text-muted max-w-[160px] text-center">
                Professional circular preview. Best for topic icons or profile-style logs.
              </p>
            </div>

            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {/* Left Column: Metadata */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-muted flex items-center">
                    <Type className="w-4 h-4 mr-2" /> Title
                  </label>
                  <input
                    required
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Day 12: Understanding Redux"
                    className="w-full bg-bg-secondary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-muted flex items-center">
                    <Terminal className="w-4 h-4 mr-2" /> Slug
                  </label>
                  <input
                    required
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="e.g. day-12-redux"
                    className="w-full bg-bg-secondary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-muted flex items-center">
                      <BookOpen className="w-4 h-4 mr-2" /> Topic
                    </label>
                    <select
                      name="topic"
                      value={formData.topic}
                      onChange={handleChange}
                      className="w-full bg-bg-secondary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors appearance-none"
                    >
                      {TOPICS.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-text-muted flex items-center">
                      <Clock className="w-4 h-4 mr-2" /> Read Time
                    </label>
                    <input
                      name="readTime"
                      value={formData.readTime}
                      onChange={handleChange}
                      className="w-full bg-bg-secondary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-muted flex items-center">
                    <Hash className="w-4 h-4 mr-2" /> Tags (comma separated)
                  </label>
                  <input
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="React, Frontend, StateManagement"
                    className="w-full bg-bg-secondary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Right Column: Excerpt */}
              <div className="space-y-6">
                <div className="space-y-2 h-full flex flex-col">
                  <label className="text-sm font-bold text-text-muted">Short Excerpt</label>
                  <textarea
                    required
                    name="excerpt"
                    value={formData.excerpt}
                    onChange={handleChange}
                    placeholder="A brief summary of what you learned today..."
                    className="flex-grow w-full bg-bg-secondary border border-border-primary rounded-xl py-3 px-4 text-text-primary focus:border-electric-blue outline-none transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-text-muted">Content (Markdown)</label>
            <textarea
              required
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="# Today I learned...
              
Use markdown to style your content. You can include code blocks:
```javascript
console.log('Hello World');
```"
              className="w-full h-96 bg-bg-secondary border border-border-primary rounded-xl py-4 px-6 text-text-primary focus:border-electric-blue outline-none transition-colors font-mono"
            />
          </div>

          <div className="flex justify-end pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "flex items-center space-x-2 bg-electric-blue hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-electric-blue/20",
                isSubmitting && "opacity-50 cursor-not-allowed"
              )}
            >
              <Save className="w-5 h-5" />
              <span>{isSubmitting ? 'Saving...' : (editId ? 'Update Log' : 'Publish Log')}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
