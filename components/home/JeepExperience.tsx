/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import {
  CameraAlt,
  WbTwilight,
  PersonPinCircle,
  ArrowForward,
  DirectionsCar,
  LocalFireDepartment,
} from "@mui/icons-material";
import { Button } from "@mui/material";

export default function JeepExperience() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      {/* Background Decor (Vệt bánh xe mờ) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-50 rounded-full blur-3xl -mr-20 -mt-20 opacity-50 pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* --- CỘT TRÁI: HÌNH ẢNH (Visual) --- */}
          <div className="relative group">
            {/* Ảnh chính lớn */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-orange-200/50 border-[6px] border-white rotate-[-2deg] transition-transform duration-700 group-hover:rotate-0">
              <img
                src="/cars/xe-jeep.png"
                alt="Jeep Mui Ne Sand Dune"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />

              {/* Badge nổi bật */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                <LocalFireDepartment className="text-orange-500" />
                <span className="font-bold text-slate-900 text-sm">
                 Bán chạy nhât
                </span>
              </div>
            </div>

            {/* Ảnh phụ nhỏ (Check-in) */}
            <div className="absolute -bottom-10 -right-4 md:-right-10 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-20 rotate-[5deg] animate-[float_4s_ease-in-out_infinite]">
              <img
                src="/mui-ne.png"
                alt="Check in Mui Ne"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Họa tiết trang trí */}
            <div className="absolute -bottom-12 -left-12 text-orange-100 z-0">
              <svg
                width="200"
                height="200"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2 16h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2v-2h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2v-2h2v2zm4 8h-2v-2h2v2zm4-4h-2v-2h2v2z"
                  opacity="0.4"
                />
              </svg>
            </div>
          </div>

          {/* --- CỘT PHẢI: NỘI DUNG (Content) --- */}
          <div className="lg:pl-10 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1CA8CB] text-white mb-6">
              <DirectionsCar fontSize="small" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Tour Xe Jeep
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">
              XE JEEP TRẢI NGHIỆM
            </h2>
            <h3 className="text-xl md:text-2xl font-medium text-[#1CA8CB] mb-8">
              Khám phá Mũi Né – Bàu Trắng – Đồi Cát
            </h3>

            {/* Quote nổi bật */}
            <div className="border-l-4 border-[#1CA8CB] pl-6 py-2 mb-10 bg-orange-50/50 rounded-r-xl">
              <p className="text-xl md:text-2xl font-serif italic text-slate-800 font-bold leading-relaxed">
                &quot;Jeep là trải nghiệm, <br />
                <span className="text-[#1CA8CB]">
                  không phải chỉ là phương tiện.
                </span>
                &quot;
              </p>
            </div>

            {/* Danh sách tính năng (Feature List) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl shrink-0">
                  <WbTwilight />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Sunrise / Sunset</h4>
                  <p className="text-sm text-slate-500">
                    Đón bình minh hoặc hoàng hôn rực rỡ trên đồi cát.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className="bg-pink-100 text-pink-600 p-3 rounded-xl shrink-0">
                  <CameraAlt />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Check-in Sống Ảo</h4>
                  <p className="text-sm text-slate-500">
                    Tài xế hỗ trợ chụp ảnh, tạo dáng chuyên nghiệp.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 sm:col-span-2">
                <div className="bg-green-100 text-green-600 p-3 rounded-xl shrink-0">
                  <PersonPinCircle />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Tài Xế Dẫn Đường</h4>
                  <p className="text-sm text-slate-500">
                    Am hiểu địa hình, đưa bạn đến những góc check-in đẹp & độc
                    nhất.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                className="bg-[#1CA8CB] hover:bg-[#1CA8CB]/80 rounded-full px-8 py-4 text-base font-bold shadow-xl transition-all"
              >
                Đặt Jeep Ngay
              </Button>
            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
