"use client";

import React, { useState } from "react";
import {
  Lock,
  Mail,
  CloudUpload,
  Phone,
  Badge,
  VerifiedUser,
} from "@mui/icons-material";
import Link from "next/link";

export default function SettingsPage() {
  const [avatar, setAvatar] = useState<string>(
    "https://ui-avatars.com/api/?name=Minh+Hy&background=0D8ABC&color=fff&size=128"
  );

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className="flex flex-col h-full  min-h-screen">
      <header className="bg-white border-b  z-30 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <div className=" px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center text-xs text-slate-500">
            <Link
              href="/cms/dashboard"
              className="hover:text-[#13daec] transition-colors"
            >
              CMS
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <Link
              href="/cms/settings"
              className="hover:text-[#13daec] transition-colors"
            >
              Cài Đặt Tài Khoản
            </Link>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Hồ Sơ & Bảo Mật
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Quản lý thông tin cá nhân và bảo mật tài khoản của bạn.
              </p>
            </div>
           
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 flex flex-col items-center border-b border-slate-100">
                <div className="relative group mb-4">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-slate-50 shadow-inner">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <label className="absolute bottom-0 right-0 bg-white border border-slate-200 p-2 rounded-full shadow-md cursor-pointer hover:bg-slate-50 transition-colors group-hover:scale-110">
                    <CloudUpload className="text-[#13daec]" fontSize="small" />
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleAvatarChange}
                    />
                  </label>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Minh Hy</h3>
                <p className="text-sm text-slate-500">Super Admin</p>
                <div className="mt-4 flex gap-2">
                  <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full flex items-center gap-1 border border-green-200">
                    <VerifiedUser style={{ fontSize: 14 }} /> Đã xác thực
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                    <Badge style={{ fontSize: 16 }} /> Họ và tên
                  </label>
                  <input
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-[#13daec] focus:border-transparent outline-none transition-all"
                    defaultValue="Nguyễn Minh Hy"
                    type="text"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                    <Mail style={{ fontSize: 16 }} /> Email
                  </label>
                  <input
                    className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 text-slate-500 rounded-lg text-sm cursor-not-allowed"
                    defaultValue="admin@minhhytravels.com"
                    disabled
                    type="email"
                  />
                  <p className="text-[10px] text-slate-400 italic">
                    Email không thể thay đổi
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                    <Phone style={{ fontSize: 16 }} /> Số điện thoại
                  </label>
                  <input
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-[#13daec] focus:border-transparent outline-none transition-all"
                    defaultValue="0909 123 456"
                    type="tel"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Giới thiệu
                  </label>
                  <textarea
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-[#13daec] focus:border-transparent outline-none transition-all resize-none"
                    rows={4}
                    defaultValue="Quản trị viên hệ thống TravelCMS. Yêu thích du lịch và công nghệ."
                  ></textarea>
                </div>
              </div>
            </section>
          </div>

          {/* --- RIGHT COLUMN: Password & Preferences --- */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card: Change Password */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <Lock className="text-slate-400" fontSize="small" />
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
                  Đổi Mật Khẩu
                </h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Mật khẩu hiện tại
                    </label>
                    <input
                      className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#13daec] outline-none"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Mật khẩu mới
                    </label>
                    <input
                      className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#13daec] outline-none"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">
                      Xác nhận mật khẩu mới
                    </label>
                    <input
                      className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#13daec] outline-none"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-4">
                  <h4 className="text-sm font-bold text-blue-800 mb-2">
                    Yêu cầu mật khẩu
                  </h4>
                  <ul className="text-xs text-blue-700 space-y-1 list-disc pl-4">
                    <li>Ít nhất 8 ký tự</li>
                    <li>Bao gồm ít nhất một chữ in hoa</li>
                    <li>Bao gồm ít nhất một số hoặc ký tự đặc biệt</li>
                  </ul>
                </div>
              </div>
            </section>

           
          </div>
        </div>
      </div>
    </div>
  );
}
