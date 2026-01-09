import { motion } from 'framer-motion';
import { Button, message } from 'antd';
import { User, Menu, X, Home, Package, GraduationCap, BookOpen, Database, Info } from 'lucide-react';
import { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';

const MotionLink = motion.create(Link);

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, setUser } = useAppStore();
  const location = useLocation();
  const navigate = useNavigate();
  // Get the base URL from Vite environment variables
  const basename = import.meta.env.BASE_URL;

  const menuItems = [
    { label: '首页', href: '/', icon: Home, colorClass: 'text-blue-300' },
    { label: '产品介绍', href: '/product', icon: Package, colorClass: 'text-emerald-300' },
    { label: '学习中心', href: '/learning', icon: GraduationCap, colorClass: 'text-orange-300', isComingSoon: true },
    { label: '知识库', href: '/knowledge', icon: Database, colorClass: 'text-purple-300' },
    { label: '关于我们', href: '/about', icon: Info, colorClass: 'text-pink-300', isComingSoon: true },
  ];

  const handleNavClick = (e: React.MouseEvent, item: typeof menuItems[0]) => {
    if (item.isComingSoon) {
      e.preventDefault();
      message.info('功能开发中');
    }
    setIsMobileMenuOpen(false);
  };

  const isActive = (href: string) => {
    return location.pathname === href;
  };

  const handleLogin = () => {
    // 模拟登录
    setUser({ name: '用户', email: 'user@example.com' });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
          >
            <img 
              src={`${basename}cvte-logo.svg`}
              alt="CVTE Logo" 
              className="h-8 sm:h-10 w-auto transition-all duration-300 hover:scale-110 hover:drop-shadow-lg"
            />
            <span className="text-white font-bold text-xl hidden sm:block">知识学习平台</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, index) => {
              const active = isActive(item.href);
              const IconComp = item.icon;
              return (
                <MotionLink
                  key={item.label}
                  to={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`text-white/90 hover:text-white transition-colors duration-200 relative ${
                    active ? 'text-white' : ''
                  }`}
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="inline-flex items-center gap-2">
                    {/* 彩色图标装饰 */}
                    {IconComp && (
                      <IconComp className={`w-4 h-4 ${item.colorClass} drop-shadow`} />
                    )}
                    {item.label}
                  </span>
                  {active && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-400"
                      layoutId="activeTab"
                    />
                  )}
                </MotionLink>
              );
            })}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:flex items-center space-x-2 text-white/90">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user.name}</span>
                </div>
                <Button
                  type="text"
                  className="text-white/90 hover:text-white border-white/30 hover:border-white/50"
                  onClick={handleLogout}
                >
                  退出
                </Button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  type="primary"
                  className="bg-primary-500 hover:bg-primary-600 border-none shadow-tech"
                  onClick={handleLogin}
                >
                  登录
                </Button>
              </motion.div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white/90 hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden overflow-hidden"
          initial={false}
          animate={{
            height: isMobileMenuOpen ? 'auto' : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="py-4 space-y-3 border-t border-white/20">
            {menuItems.map((item, index) => {
              const active = isActive(item.href);
              const IconComp = item.icon;
              return (
                <MotionLink
                  key={item.label}
                  to={item.href}
                  className={`block text-white/90 hover:text-white transition-colors duration-200 py-2 ${
                    active ? 'text-white font-medium' : ''
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{
                    opacity: isMobileMenuOpen ? 1 : 0,
                    x: isMobileMenuOpen ? 0 : -20,
                  }}
                  transition={{ delay: index * 0.1 }}
                  onClick={(e) => handleNavClick(e, item)}
                >
                  <span className="inline-flex items-center gap-2">
                    {IconComp && (
                      <IconComp className={`w-4 h-4 ${item.colorClass} drop-shadow`} />
                    )}
                    {item.label}
                  </span>
                </MotionLink>
              );
            })}
            
            {user && (
              <div className="pt-3 border-t border-white/20">
                <div className="flex items-center space-x-2 text-white/90 py-2">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user.name}</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;