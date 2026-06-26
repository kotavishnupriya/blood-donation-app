import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  Heart,
  Home,
  UserPlus,
  LogIn,
  LayoutDashboard,
  Droplets,
  Search,
  Shield,
  LogOut,
  Moon,
  Sun,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navLinkClass = (path: string) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive(path)
        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
        : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800'
    }`;

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-white hidden sm:block">
              BloodNet
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link to="/" className={navLinkClass('/')}>
              <Home className="w-4 h-4" /> Home
            </Link>
            <Link to="/search" className={navLinkClass('/search')}>
              <Search className="w-4 h-4" /> Search Donors
            </Link>
            <Link to="/request" className={navLinkClass('/request')}>
              <Droplets className="w-4 h-4" /> Request Blood
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" className={navLinkClass('/dashboard')}>
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                {isAdmin && (
                  <Link to="/admin" className={navLinkClass('/admin')}>
                    <Shield className="w-4 h-4" /> Admin
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link to="/register" className={navLinkClass('/register')}>
                  <UserPlus className="w-4 h-4" /> Register
                </Link>
                <Link to="/login" className={navLinkClass('/login')}>
                  <LogIn className="w-4 h-4" /> Login
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            {user && (
              <button
                onClick={handleSignOut}
                className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-3 space-y-1">
          <Link to="/" onClick={() => setMobileOpen(false)} className={navLinkClass('/')}>
            <Home className="w-4 h-4" /> Home
          </Link>
          <Link to="/search" onClick={() => setMobileOpen(false)} className={navLinkClass('/search')}>
            <Search className="w-4 h-4" /> Search Donors
          </Link>
          <Link to="/request" onClick={() => setMobileOpen(false)} className={navLinkClass('/request')}>
            <Droplets className="w-4 h-4" /> Request Blood
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileOpen(false)} className={navLinkClass('/dashboard')}>
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileOpen(false)} className={navLinkClass('/admin')}>
                  <Shield className="w-4 h-4" /> Admin
                </Link>
              )}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleSignOut();
                }}
                className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/register" onClick={() => setMobileOpen(false)} className={navLinkClass('/register')}>
                <UserPlus className="w-4 h-4" /> Register
              </Link>
              <Link to="/login" onClick={() => setMobileOpen(false)} className={navLinkClass('/login')}>
                <LogIn className="w-4 h-4" /> Login
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
