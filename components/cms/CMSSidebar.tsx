/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import Link from "next/link";
import {
  Dashboard,
  Map,
  ConfirmationNumber,
  Article,
  Group,
  Settings,
} from "@mui/icons-material";

interface CMSSidebarProps {
  collapsed?: boolean;
}

export default function CMSSidebar({ collapsed = false }: CMSSidebarProps) {
  // Danh sách menu đã Việt hóa
  const menuItems = [
    { name: "Tổng quan", icon: <Dashboard />, href: "/cms/dashboard", active: true },
    { name: "Quản lý Tour", icon: <Map />, href: "/cms/tour", active: false },
    // { name: "Điểm đến", icon: <Public />, href: "/cms/destination", active: false },
    { name: "Đơn đặt chỗ", icon: <ConfirmationNumber />, href: "/cms/booking", active: false },
    { name: "Tin tức", icon: <Article />, href: "/cms/news", active: false },
    { name: "Người dùng", icon: <Group />, href: "/cms/user", active: false },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-[#15222b] transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header Sidebar */}
      <div
        className={`flex h-16 items-center border-b border-slate-100 dark:border-slate-800 transition-all duration-300 ${
          collapsed ? "px-3 justify-center" : "px-6"
        }`}
      >
        <img src="/logo/logo_minh_hy.png" alt="TravelCMS" className="text-primary w-10 h-10" />
        {!collapsed && (
          <div className="flex flex-col ml-2">
            <h1 className="text-lg font-bold leading-none tracking-tight">
              Minh Hy Travels
            </h1>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Trang Quản Trị
            </span>
          </div>
        )}
      </div>

      {/* Menu Items */}
      <div className="flex flex-1 flex-col justify-between overflow-y-auto py-6">
        <nav className={`flex flex-col gap-2 ${collapsed ? "px-2" : "px-4"}`}>
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              title={collapsed ? item.name : undefined}
              className={`flex items-center rounded-lg transition-colors ${
                collapsed ? "justify-center px-3 py-3" : "gap-3 px-4 py-3"
              } ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              {React.cloneElement(item.icon, {
                className: `text-[24px] ${
                  !item.active
                    ? "group-hover:text-primary transition-colors"
                    : ""
                }`,
              })}
              {!collapsed && (
                <span
                  className={`text-sm ${
                    item.active ? "font-bold" : "font-medium"
                  }`}
                >
                  {item.name}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Settings ở dưới cùng */}
        <div className={`mt-auto ${collapsed ? "px-2" : "px-4"}`}>
          <Link
            href="/cms/settings"
            title={collapsed ? "Cài đặt" : undefined}
            className={`group flex items-center rounded-lg transition-colors ${
              collapsed ? "justify-center px-3 py-3" : "gap-3 px-4 py-3"
            } text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800`}
          >
            <Settings className="group-hover:text-primary transition-colors text-[24px]" />
            {!collapsed && (
              <span className="text-sm font-medium group-hover:text-slate-900 dark:group-hover:text-slate-200">
                Cài đặt
              </span>
            )}
          </Link>
        </div>
      </div>
    </aside>
  );
}
