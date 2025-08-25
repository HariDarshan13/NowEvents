import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './ThemeToggle';
import { Calendar, Menu, X, Users, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LogoImg from '@/asserts/logo.png'; // Make sure this path is correct

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { href: '/explore', label: 'Explore Events', icon: Calendar },
    { href: '/student-login', label: 'Student Login', icon: Users },
    { href: '/org-login', label: 'Organisation Login', icon: Building2 },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover-scale">
            <img
              src={LogoImg}
              alt="NowEvents Logo"
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              NowEvents
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                asChild
                variant={isActive(link.href) ? 'default' : 'ghost'}
                size="sm"
                className="text-sm font-medium transition-all hover-scale"
              >
                <Link to={link.href} className="flex items-center space-x-2">
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              </Button>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="h-9 w-9 rounded-full"
            >
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.div>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t bg-background/95 backdrop-blur-md"
            >
              <div className="px-2 py-4 space-y-1">
                {navLinks.map((link) => (
                  <Button
                    key={link.href}
                    asChild
                    variant={isActive(link.href) ? 'default' : 'ghost'}
                    size="sm"
                    className="w-full justify-start text-sm font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link to={link.href} className="flex items-center space-x-2">
                      <link.icon className="h-4 w-4" />
                      <span>{link.label}</span>
                    </Link>
                  </Button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
