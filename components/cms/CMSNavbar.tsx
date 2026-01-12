"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Menu as MenuIcon,
  MenuOpen,
  Search,
  ExpandMore,
  Settings,
  Logout,
} from "@mui/icons-material";

interface CMSNavbarProps {
  onToggleSidebar: () => void;
}

export default function CMSNavbar({ onToggleSidebar }: CMSNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // 2. Ref để phát hiện click ra ngoài
  const menuRef = useRef<HTMLDivElement>(null);

  // 3. Logic: Click ra ngoài thì đóng menu
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-6 dark:border-slate-800 dark:bg-[#15222b] relative z-40">
      {/* --- LEFT SIDE: Menu Toggle & Search --- */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="md:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400"
        >
          <MenuIcon />
        </button>

        <button
          onClick={onToggleSidebar}
          className="hidden md:flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          <MenuOpen />
        </button>

        <div className="hidden md:flex items-center rounded-lg bg-background-light dark:bg-background-dark px-3 py-2 w-64 md:w-80">
          <Search className="text-slate-400" />
          <input
            className="ml-2 w-full bg-transparent text-sm font-medium text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none border-none focus:ring-0 p-0"
            placeholder="Tìm kiếm..."
            type="text"
          />
        </div>
      </div>

      {/* --- RIGHT SIDE: Notifications & User Profile --- */}
      <div className="flex items-center gap-4">
        {/* --- USER DROPDOWN --- */}
        <div className="relative" ref={menuRef}>
          {/* Nút Trigger (Avatar + Tên) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 p-1.5 rounded-lg transition-colors focus:outline-none"
          >
            <div className="h-10 w-10 overflow-hidden rounded-full bg-slate-200 ring-2 ring-white dark:ring-slate-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Ảnh đại diện Admin"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlIzwgLlKnRNH7ZYQxnNBudi1M4jktmNraasPdzryesbnH6Ji3Hvay5ud_XYtPB6SDOwi0Sadxew4S3_HRcj6R6eWCnpkiTWqqbaVJiF6vaCMAbUvmeVPT1X8eA9LQiN3vyfXa1QPOd_y7MPJEX3oHnVtAfc79u5-CiGjGPhYOs0r3T3rRgvWhIqVxv3-azYtOv5qNaop0PxzzHlPrFhU2072cFao-flYWN1AzTGDVQnfM89WHC33BvSMuOh3aRuw5NVuocTBoZPE"
              />
            </div>

            <div className="hidden md:flex flex-col items-start">
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Quản Trị Viên
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Super Admin
              </span>
            </div>

            {/* Mũi tên xoay khi mở menu */}
            <ExpandMore
              className={`text-slate-400 hidden md:block transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Menu Dropdown */}
          {isOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-[#1e293b] rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 overflow-hidden animation-fade-in origin-top-right">
              {/* Header của Menu */}
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Minh Hy Travels
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  admin@minhhytravels.com
                </p>
              </div>

              {/* Các Options */}
              <ul className="py-1">
                <li>
                  <Link
                    href="/cms/settings"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <Settings fontSize="small" /> Cài đặt
                  </Link>
                </li>

                <li className="border-t border-slate-100 dark:border-slate-700 my-1"></li>

                <li>
                  <button
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-left"
                    onClick={() => {
                      alert("Đã đăng xuất!");
                      setIsOpen(false);
                    }}
                  >
                    <Logout fontSize="small" /> Đăng xuất
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
