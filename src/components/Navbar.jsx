import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import Button from './Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isOpen ? 'bg-white shadow-sm py-4' : scrolled ? 'bg-white/10 backdrop-blur-md shadow-sm border-b border-gray-100 py-3' : 'bg-white/10 backdrop-blur-sm py-5'
        }`}
    >
      <div className="container-default flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group z-50" onClick={closeMenu}>
          <img src="/mind-logo.jpeg" alt="Mindbits Logo" className="w-10 h-10 object-contain" />
          <span className="font-heading font-bold text-2xl tracking-tight text-[var(--color-primary)]">
            MINDBITS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <NavLink to="/" className={({ isActive }) => `font-medium text-[var(--color-text-primary)] hover:text-[var(--color-secondary)] transition-colors ${isActive ? 'text-[var(--color-secondary)]' : ''}`}>
            Home
          </NavLink>

          {/* What We Do Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 font-medium text-[var(--color-text-primary)] hover:text-[var(--color-secondary)] transition-colors py-2">
              What We Do <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 bg-white shadow-lg border border-gray-100 min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              <Link to="/products" className="block px-4 py-3 hover:bg-gray-50 text-[var(--color-text-primary)] hover:text-[var(--color-secondary)] border-b border-gray-50">Products</Link>
              <Link to="/services" className="block px-4 py-3 hover:bg-gray-50 text-[var(--color-text-primary)] hover:text-[var(--color-secondary)] border-b border-gray-50">Services</Link>
              <Link to="/industries" className="block px-4 py-3 hover:bg-gray-50 text-[var(--color-text-primary)] hover:text-[var(--color-secondary)]">Industries</Link>
            </div>
          </div>

          {/* Who We Are Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 font-medium text-[var(--color-text-primary)] hover:text-[var(--color-secondary)] transition-colors py-2">
              Who We Are <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 bg-white shadow-lg border border-gray-100 min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              <Link to="/about" className="block px-4 py-3 hover:bg-gray-50 text-[var(--color-text-primary)] hover:text-[var(--color-secondary)]">About Us</Link>
            </div>
          </div>

          <NavLink to="/subsidiaries" className={({ isActive }) => `font-medium text-[var(--color-text-primary)] hover:text-[var(--color-secondary)] transition-colors ${isActive ? 'text-[var(--color-secondary)]' : ''}`}>
            Subsidiaries
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Button variant="primary" to="/contact">Contact Us</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-[var(--color-primary)] z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Navigation */}
        <div className={`fixed inset-0 bg-white z-40 lg:hidden flex flex-col transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex-1 flex flex-col pt-24 px-8 pb-8">
            <nav className="flex flex-col gap-4 h-full">
              <Link to="/" onClick={closeMenu} className="text-xl font-heading font-bold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors">Home</Link>

              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-widest mt-2">What We Do</span>
                <Link to="/products" onClick={closeMenu} className="text-lg font-heading font-semibold text-gray-700 hover:text-[var(--color-secondary)] transition-colors pl-4 border-l-2 border-gray-200">Products</Link>
                <Link to="/services" onClick={closeMenu} className="text-lg font-heading font-semibold text-gray-700 hover:text-[var(--color-secondary)] transition-colors pl-4 border-l-2 border-gray-200">Services</Link>
                <Link to="/industries" onClick={closeMenu} className="text-lg font-heading font-semibold text-gray-700 hover:text-[var(--color-secondary)] transition-colors pl-4 border-l-2 border-gray-200">Industries</Link>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-widest mt-2">Who We Are</span>
                <Link to="/about" onClick={closeMenu} className="text-lg font-heading font-semibold text-gray-700 hover:text-[var(--color-secondary)] transition-colors pl-4 border-l-2 border-gray-200">About Us</Link>
              </div>

              <Link to="/subsidiaries" onClick={closeMenu} className="text-xl font-heading font-bold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors mt-2">Subsidiaries</Link>
              <Link to="/blog" onClick={closeMenu} className="text-xl font-heading font-bold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors">Blog</Link>
              <Link to="/careers" onClick={closeMenu} className="text-xl font-heading font-bold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors">Careers</Link>

              <div className="mt-8 pb-8">
                <Button variant="primary" to="/contact" onClick={closeMenu} className="w-full text-base py-3">Contact Us</Button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
