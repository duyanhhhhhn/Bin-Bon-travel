"use client";

import React from "react";
import { Visibility, Flag, Diamond, CheckCircle } from "@mui/icons-material";

export default function Vision() {
  return (
    <section className=" bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#851A4B] font-bold tracking-widest uppercase text-sm mb-2 block">
            Kim chỉ nam hoạt động
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
            Giá Trị - Sứ Mệnh - Tầm Nhìn
          </h2>
          <p className="text-slate-500 text-lg">
            Hành trình xây dựng niềm tin từ những viên gạch nền tảng nhất.
          </p>
        </div>

        {/* Cards Grid - Hiệu ứng bậc thang (Thấp -> Cao) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* CỘT 1: GIÁ TRỊ CỐT LÕI (Thấp nhất - Nền tảng) */}
          {/* md:mt-24 để đẩy xuống thấp nhất */}
          <div className="md:mt-36 bg-[#F9F8F6] p-8 rounded-[2rem] border border-[#851A4B] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative group">
            {/* Decor Icon Background */}
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Diamond style={{ fontSize: 100 }} className="text-[#851A4B]" />
            </div>

            <div className="w-14 h-14 bg-white text-[#851A4B] rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Diamond fontSize="large" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              1. Giá Trị Cốt Lõi
            </h3>
            <p className="text-slate-600 mb-6 text-sm">
              Là gốc rễ tạo nên uy tín của Bin Bon Travels.
            </p>

            <ul className="space-y-3 relative z-10 bg-white p-5 rounded-xl shadow-sm">
              <li className="flex items-start gap-3">
                <CheckCircle
                  className="text-[#851A4B] mt-0.5 shrink-0"
                  fontSize="small"
                />
                <span className="text-slate-700 text-sm">
                  <strong>An Toàn:</strong> Tính mạng con người là trên hết.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle
                  className="text-[#851A4B] mt-0.5 shrink-0"
                  fontSize="small"
                />
                <span className="text-slate-700 text-sm">
                  <strong>Trung Thực:</strong> Giá thật, xe thật, không chiêu
                  trò.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle
                  className="text-[#851A4B] mt-0.5 shrink-0"
                  fontSize="small"
                />
                <span className="text-slate-700 text-sm">
                  <strong>Tận Tâm:</strong> Phục vụ từ trái tim.
                </span>
              </li>
            </ul>
          </div>

          {/* CỘT 2: SỨ MỆNH (Trung bình - Hành động) */}
          {/* md:mt-12 để nằm ở giữa */}
          <div className="md:mt-24 bg-[#F9F8F6] p-8 rounded-[2rem] border border-[#851A4B] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Flag style={{ fontSize: 100 }} className="text-[#851A4B]" />
            </div>

            <div className="w-14 h-14 bg-white text-[#851A4B] rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Flag fontSize="large" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              2. Sứ Mệnh
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4 text-justify">
              &quot;Kiến tạo những hành trình hạnh phúc, kết nối du khách với vẻ
              đẹp bản địa Mũi Né thông qua dịch vụ vận chuyển an toàn, tiện lợi
              và minh bạch.&quot;
            </p>
            <p className="text-slate-600 leading-relaxed text-sm italic opacity-80">
              Chúng tôi không chỉ lái xe, chúng tôi là người bạn đồng hành tin
              cậy trên mọi nẻo đường.
            </p>
          </div>

          {/* CỘT 3: TẦM NHÌN (Cao nhất - Mục tiêu) */}
          {/* md:mt-0 để nằm cao nhất */}
          <div className="md:mt-0 bg-[#F9F8F6] p-8 rounded-[2rem] border border-[#851A4B] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Visibility
                style={{ fontSize: 100 }}
                className="text-[#851A4B]"
              />
            </div>

            <div className="w-14 h-14 bg-white text-[#851A4B] rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Visibility fontSize="large" />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              3. Tầm Nhìn
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4 text-justify">
              &quot;Trở thành thương hiệu du lịch & vận tải cá nhân hóa&quot;
              <strong>Top 1 tại Bình Thuận</strong> vào năm 2030.&quot;
            </p>
            <div className="mt-6 pt-6 border-t border-[#851A4B]">
              <p className="font-bold text-slate-800 mb-2 text-sm uppercase tracking-wide">
                Mục tiêu ngắn hạn:
              </p>
              <p className="text-slate-600 text-sm">
                Phủ sóng 100% dịch vụ xe Jeep và xe sân bay chất lượng cao tại
                Mũi Né.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
