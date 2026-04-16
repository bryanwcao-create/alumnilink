import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  theme?: 'dark' | 'light';
}

export default function Navbar({ theme = 'dark' }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDark = theme === 'dark';

  const navClass = isDark ?
    'bg-[#004085] text-white border-[#003366]' :
    'bg-white text-gray-900 border-gray-200 shadow-sm';

  const linkClass = isDark ?
    'hover:text-white transition-colors text-white/80' :
    'hover:text-[#004085] transition-colors text-gray-600';

  const activeLinkClass = isDark ?
    'text-white font-medium' :
    'text-[#004085] font-medium';

  const getLinkStyle = (path: string) => {
    return location.pathname === path ? activeLinkClass : linkClass;
  };

  const navLinks = [
    { to: '/', label: '首页' },
    { to: '/demands', label: '资源对接' },
    { to: '/resources', label: '校友动态' },
    { to: '/about', label: '关于我们' },
  ];

  return (
    <nav className={`flex items-center justify-between px-4 md:px-8 py-3 border-b ${navClass} relative z-50`}>
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-2 text-lg md:text-xl font-bold">
        <div className="w-8 h-8 bg-[#E86B25] rounded flex items-center justify-center text-white">
          F
        </div>
        <span className={isDark ? 'text-white' : 'text-gray-900'}>
          复旦管院
        </span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-6 text-sm">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to} className={getLinkStyle(link.to)}>
            {link.label}
          </Link>
        ))}
      </div>

      {/* Desktop Right Section */}
      <div className="hidden md:flex items-center space-x-4 text-sm">
        <Link to="/dashboard" className={getLinkStyle('/dashboard')}>
          会员中心
        </Link>
        <Link
          to="/apply"
          className="px-4 py-2 bg-[#E86B25] text-white font-medium rounded-md hover:bg-[#D55A1A] transition-colors">
          校友认证
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#004085] border-t border-[#003366] md:hidden px-4 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block py-2 text-white/80 hover:text-white transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/dashboard"
            className="block py-2 text-white/80 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            会员中心
          </Link>
          <Link
            to="/apply"
            className="block py-3 bg-[#E86B25] text-white font-medium rounded-md text-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            校友认证
          </Link>
        </div>
      )}
    </nav>
  );
}