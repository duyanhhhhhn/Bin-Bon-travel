'use client';

import { useState, useEffect } from 'react';
import CMSSidebar from './CMSSidebar';
import CMSNavbar from './CMSNavbar';

export default function CMSLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    if (isMobile) {
      // Trên mobile: toggle mobile menu
      setMobileMenuOpen(!mobileMenuOpen);
    } else {
      // Trên desktop: toggle collapse
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
      {/* Desktop Sidebar */}
      <CMSSidebar collapsed={sidebarCollapsed} mobileMenuOpen={mobileMenuOpen} onCloseMobile={closeMobileMenu} />
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      <div className="flex flex-1 flex-col h-full overflow-hidden">
        <CMSNavbar onToggleSidebar={toggleSidebar} />
        <main
          className={`flex-1 overflow-y-auto p-4 md:p-6 lg:p-10 transition-all duration-300 ${
            sidebarCollapsed ? 'lg:ml-0' : 'lg:ml-0'
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

