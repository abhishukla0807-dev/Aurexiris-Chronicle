import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Terminal, Home, BookOpen, LayoutGrid, User, BarChart3, Menu, X, Plus, Code2, Award, Sun, Moon } from 'lucide-react';
import { cn } from '../utils';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { email, isAdmin } = useAuth();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    ...(isAdmin ? [{ name: 'Write', path: '/write', icon: Plus, isAdminAction: true }] : []),
    { name: 'Blog', path: '/blog', icon: BookOpen },
    { name: 'Topics', path: '/topics', icon: LayoutGrid },
    { name: 'Projects', path: '/projects', icon: Code2 },
    { name: 'Certifications', path: '/certifications', icon: Award },
    { name: 'About', path: '/about', icon: User },
    { name: 'Stats', path: '/stats', icon: BarChart3 },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-bg-primary/80 backdrop-blur-md border-b border-border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-electric-blue rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
              <BookOpen className="text-white w-5 h-5" />
            </div>


            <span className="text-2xl font-extrabold tracking-tight text-text-primary">
              Aurexiris <span className="text-electric-blue">Chronicle</span>
            </span>


          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center space-x-1 text-sm font-medium transition-colors hover:text-electric-blue",
                  location.pathname === item.path ? "text-electric-blue" : "text-text-secondary",
                  item.isAdminAction && "bg-electric-blue/10 px-3 py-1.5 rounded-full border border-electric-blue/50 text-electric-blue font-bold shadow-sm shadow-electric-blue/20"
                )}
              >
                <item.icon className={cn("w-4 h-4", item.isAdminAction && "animate-pulse")} />
                <span>{item.name}</span>
              </Link>
            ))}

            <div className="flex items-center space-x-4 border-l border-border-primary pl-6">
              <div className="flex flex-col items-end">
                <button
                  onClick={toggleTheme}
                  className="p-2 text-text-secondary hover:text-electric-blue transition-colors rounded-lg hover:bg-bg-secondary"
                  aria-label="Toggle theme"
                >
                  {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </button>
                {isAdmin && (
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-green-500">
                    Admin Mode
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 text-text-secondary hover:text-electric-blue transition-colors rounded-lg"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-secondary hover:text-text-primary p-2"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-bg-primary border-b border-border-primary px-4 pt-2 pb-6 space-y-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium",
                location.pathname === item.path
                  ? "bg-bg-secondary text-electric-blue"
                  : "text-text-secondary hover:bg-bg-secondary hover:text-text-primary"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
};
