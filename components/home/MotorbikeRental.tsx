/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import {
  TwoWheeler,
  MonetizationOn,
  DeliveryDining,
  VerifiedUser,
  Call,
} from "@mui/icons-material";
import {  Link } from "@mui/material";

export default function MotorbikeRental() {
  return (
    <section className="bg-[#EBF6FA] py-8 relative overflow-hidden">
      {/* Background Decor (Blob hình học) */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-50 rounded-full blur-3xl -ml-20 -mb-20 opacity-60 pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* --- CỘT TRÁI: NỘI DUNG (Content) --- */}
          <div className="relative z-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1CA8CB] text-white mb-6">
              <TwoWheeler fontSize="small" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Xe Máy
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">
              THUÊ XE MÁY TỰ LÁI
            </h2>
            <h3 className="text-xl md:text-2xl font-medium text-[#1CA8CB] mb-8">
              Linh hoạt – Tiết kiệm – Chủ động lịch trình
            </h3>

            {/* Quote nổi bật */}
            <div className="relative mb-10">
              <span className="absolute -top-4 -left-2 text-6xl text-[#1CA8CB] opacity-50 font-serif">
                “
              </span>
              <p className="text-xl md:text-2xl font-serif italic text-slate-800 font-bold leading-relaxed pl-6 border-l-4 border-[#1CA8CB]">
                &quot;Xe máy là dịch vụ <br />
                <span className="[#1CA8CB]">tự do cá nhân.</span>&quot;
              </p>
            </div>

            {/* Danh sách tính năng (Feature Cards) */}
            <div className="space-y-4 mb-10">
              {/* Card 1 */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-[#1CA8CB] transition-all group">
                <div className="bg-[#1CA8CB]/10 text-[#1CA8CB] p-3 rounded-xl group-hover:bg-[#1CA8CB]/50 group-hover:text-white transition-colors">
                  <TwoWheeler />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    Xe Số / Xe Ga Đời Mới
                  </h4>
                  <p className="text-sm text-slate-500">
                    Honda Vision, AirBlade, Wave Alpha... máy êm, sạch sẽ.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-teal-200 transition-all group">
                <div className="bg-[#1CA8CB]/10  text-[#1CA8CB] p-3 rounded-xl group-hover:bg-[#1CA8CB]/50 group-hover:text-white transition-colors">
                  <MonetizationOn />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    Giá Thuê Theo Ngày
                  </h4>
                  <p className="text-sm text-slate-500">
                    Chỉ từ 150- 200k/ngày. Thuê dài ngày giá tốt hơn.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-teal-200 transition-all group">
                <div className="bg-[#1CA8CB]/10 text-[#1CA8CB] p-3 rounded-xl group-hover:bg-[#1CA8CB]/50 group-hover:text-white transition-colors">
                  <DeliveryDining />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Giao Xe Tận Nơi</h4>
                  <p className="text-sm text-slate-500">
                    Miễn phí giao nhận tại khách sạn, resort khu vực Mũi Né.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex">
              <Link
                href="tel:0393934534"
                className="bg-[#1CA8CB] no-underline hover:bg-[#1CA8CB]/80 text-white rounded-full px-8 py-4 text-base font-bold shadow-lg flex gap-4 shadow-[#1CA8CB]/30 transition-all"
              >
                <Call /> Liên hệ ngay
              </Link>
            </div>
          </div>

          {/* --- CỘT PHẢI: HÌNH ẢNH (Visual) --- */}
          <div className="relative group order-1 lg:order-2">
            {/* Hình lớn (Main Visual) */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-teal-100 border-8 border-white transform transition-transform duration-700 group-hover:-translate-y-2">
              <img
                src="/xe-may/vision.png"
                alt="Riding Motorbike Vietnam"
                className="w-full h-auto object-cover"
              />

              {/* Badge An Toàn */}
              <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur px-5 py-3 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce-slow">
                <div className="bg-[#1CA8CB]/10 p-2 rounded-full text-[#1CA8CB]">
                  <VerifiedUser fontSize="small" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">
                    Bảo dưỡng
                  </p>
                  <p className="text-slate-900 font-bold">Định kỳ 100%</p>
                </div>
              </div>
            </div>

            {/* Hình nhỏ (Floating Element) */}
            <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)] border-4 border-white z-20 animate-[spin_20s_linear_infinite]">
              <img
                src="/xe-may/vario.png"
                alt="Scooter Handlebar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
