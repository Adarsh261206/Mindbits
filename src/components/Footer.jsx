import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-primary)] text-white pt-20 pb-8">
      <div className="container-default">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <img src="/logo-mindbits.png" alt="Mindbits Logo" className="w-10 h-10 object-contain" />
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                MINDBITS
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Smart Technology. Practical Solutions. Real Business Value. We are your partners in digital transformation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Company</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Careers', path: '/careers' },
                { name: 'Blog', path: '/blog' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services/Products */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">What We Do</h4>
            <ul className="space-y-3">
              <li><Link to="/products" className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors">Products</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors">Services</Link></li>
              <li><Link to="/industries" className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors">Industries</Link></li>
              <li><Link to="/subsidiaries" className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors">Subsidiaries</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              {/*<li className="flex items-start gap-3">
                <MapPin className="text-[var(--color-secondary)] shrink-0 mt-1" size={20} />
                <span>1111,<br />Mumbai</span>
              </li>*/}
              <li className="flex items-center gap-3">
                <Mail className="text-[var(--color-secondary)] shrink-0" size={20} />
                <a href="mailto:info@mindbitstech.com" className="hover:text-white transition-colors">info@mindbitstech.com</a>
              </li>
              {/*<li className="flex items-center gap-3">
                <Phone className="text-[var(--color-secondary)] shrink-0" size={20} />
                <span>+91 00000 00000</span>
              </li>*/}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} MINDBITS TECHNOLOGIES (PTY) LTD. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
