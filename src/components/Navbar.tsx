import React from 'react';
import { Link, useLocation } from 'react-router-dom';
interface NavbarProps {
  theme?: 'dark' | 'light';
}
export default function Navbar({ theme = 'dark' }: NavbarProps) {
  const location = useLocation();
  const isDark = theme === 'dark';
  const navClass = isDark ?
  'bg-[#131E29] text-white border-gray-800' :
  'bg-white text-gray-900 border-gray-200 shadow-sm';
  const linkClass = isDark ?
  'hover:text-yellow-500 transition-colors text-gray-300' :
  'hover:text-yellow-600 transition-colors text-gray-600';
  const activeLinkClass = isDark ?
  'text-yellow-500 font-medium' :
  'text-yellow-600 font-medium';
  const getLinkStyle = (path: string) => {
    return location.pathname === path ? activeLinkClass : linkClass;
  };
  return (
    <nav
      className={`flex items-center justify-between px-8 py-4 border-b ${navClass}`}>
      
      <div className="flex items-center space-x-8">
        <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white">
            F
          </div>
          <span className={isDark ? 'text-white' : 'text-gray-900'}>
            复旦管院校友中心
          </span>
        </Link>
        <div className="hidden md:flex space-x-6 text-sm">
          <Link to="/" className={getLinkStyle('/')}>
            首页
          </Link>
          <Link to="/resources" className={getLinkStyle('/resources')}>
            校友动态
          </Link>
          <Link to="/demands" className={getLinkStyle('/demands')}>
            校友需求
          </Link>
          <Link to="#" className={linkClass}>
            校友活动
          </Link>
          <Link to="#" className={linkClass}>
            校友服务
          </Link>
          <Link to="/about" className={getLinkStyle('/about')}>
            关于我们
          </Link>
        </div>
      </div>
      <div className="flex items-center space-x-4 text-sm">
        <Link to="/dashboard" className={getLinkStyle('/dashboard')}>
          会员中心
        </Link>
        <Link to="/" className={linkClass}>
          退出
        </Link>
        <Link
          to="/demands"
          className="px-4 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors">

          校友认证
        </Link>
      </div>
    </nav>);

}