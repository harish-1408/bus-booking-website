import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Bus, Menu, X, User, LogOut, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './ui/button';

export const Header = () => {
  const location = useLocation();
  const { user, setUser, darkMode, setDarkMode } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setUser(null);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white text-gray-800 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-lg group-hover:scale-105 transition-transform">
              <Bus className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              SwiftRide
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`transition-colors ${
                isActive('/')
                  ? 'text-blue-600'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Home
            </Link>
            {user && (
              <>
                <Link
                  to="/my-bookings"
                  className={`transition-colors ${
                    isActive('/my-bookings') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  My Bookings
                </Link>
                {user.email === 'admin@swiftride.com' && (
                  <Link
                    to="/admin"
                    className={`transition-colors ${
                      isActive('/admin') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    Admin
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" /> : <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />}
            </button>

            {/* language selector removed */}

            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg">
                  <User className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-900">{user.name}</span>
                </div>
                <Button onClick={handleLogout} variant="outline" size="sm">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-2 py-2 rounded-lg ${
                  isActive('/') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                }`}
              >
                Home
              </Link>
              {user && (
                <>
                  <Link
                    to="/my-bookings"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-2 py-2 rounded-lg ${
                      isActive('/my-bookings') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                    }`}
                  >
                    My Bookings
                  </Link>
                  {user.email === 'admin@swiftride.com' && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-2 py-2 rounded-lg ${
                        isActive('/admin') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'
                      }`}
                    >
                      Admin Panel
                    </Link>
                  )}
                </>
              )}
              <div className="flex items-center gap-2 pt-2 border-t">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="flex-1 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {darkMode ? <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300" /> : <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />}
                  <span className="text-sm">Dark Mode</span>
                </button>
                {/* language selector removed from mobile menu */}
              </div>
              {user ? (
                <div className="flex flex-col gap-2 pt-2 border-t">
                  <div className="px-2 py-2 bg-blue-50 rounded-lg text-blue-900 text-sm">
                    Logged in as {user.name}
                  </div>
                  <Button onClick={handleLogout} variant="outline" size="sm" className="w-full">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 pt-2 border-t">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="sm" className="w-full">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
