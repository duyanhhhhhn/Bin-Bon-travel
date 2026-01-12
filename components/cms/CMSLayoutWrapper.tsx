'use client';

import { useState } from 'react';
import CMSSidebar from './CMSSidebar';
import CMSNavbar from './CMSNavbar';

export default function CMSLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
      <CMSSidebar collapsed={sidebarCollapsed} />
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

