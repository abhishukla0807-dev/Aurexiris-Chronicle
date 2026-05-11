import React from 'react';
import { Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { PostDetail } from './pages/PostDetail';
import { Topics } from './pages/Topics';
import { About } from './pages/About';
import { Stats } from './pages/Stats';
import { Write } from './pages/Write';
import { Projects } from './pages/Projects';
import { AddProject } from './pages/AddProject';
import { Certifications } from './pages/Certifications';
import { AddCertification } from './pages/AddCertification';
import AdminLogin from './pages/AdminLogin';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-electric-blue"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  const { email, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isLoginPage = location.pathname === '/admin';

  return (
    <div className="min-h-screen flex flex-col">
        {!isLoginPage && <Navbar />}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<PostDetail />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/projects" element={<Projects />} />
            <Route 
              path="/projects/add" 
              element={
                <ProtectedRoute>
                  <AddProject />
                </ProtectedRoute>
              } 
            />
            <Route path="/certifications" element={<Certifications />} />
            <Route 
              path="/certifications/add" 
              element={
                <ProtectedRoute>
                  <AddCertification />
                </ProtectedRoute>
              } 
            />
            <Route path="/about" element={<About />} />
            <Route path="/stats" element={<Stats />} />
            <Route 
              path="/write" 
              element={
                <ProtectedRoute>
                  <Write />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        
        <footer className="bg-bg-secondary border-t border-border-primary py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <span className="text-xl font-bold tracking-tighter text-text-primary">
                DEV<span className="text-electric-blue">LOG</span>
              </span>
            </div>
            <p className="text-text-muted text-sm mb-6">
              &copy; {new Date().getFullYear()} Abhishek Shukla. Documenting the journey, one day at a time.
            </p>
            {isAdmin && (
              <div className="text-xs text-text-muted mb-6 space-y-1">
                <div className="flex items-center justify-center space-x-2">
                  <p>Status: <span className="text-green-500 font-bold">Admin Mode</span></p>
                  <button 
                    onClick={logout} 
                    className="text-electric-blue hover:underline font-bold ml-2"
                  >
                    [Logout]
                  </button>
                </div>
              </div>
            )}
            <div className="flex justify-center space-x-6 text-text-muted">
              <a href="#" className="hover:text-text-primary transition-colors">RSS Feed</a>
              <a href="#" className="hover:text-text-primary transition-colors">Sitemap</a>
              <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
            </div>
          </div>
        </footer>
      </div>
  );
}
