"use client";

import React from "react";
import {
  Person,
  Call,
  Mail,
  DirectionsCar,
  TripOrigin,
  LocationOn,
  Groups,
  CalendarMonth,
  Schedule,
  ArrowForward,
} from "@mui/icons-material";

export default function BookingPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#FDF8FA]">
      {/* --- HERO BACKGROUND --- */}
      <div className="absolute inset-x-0 top-0 h-[500px] w-full z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{
            backgroundImage: 'url("/home/background.png")',
          }}
        ></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-[#FDF8FA]"></div>
      </div>

      {/* --- CONTENT CONTAINER --- */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 flex-grow">
        {/* Page Title */}
        <div className="text-center mb-10 text-white drop-shadow-md">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
            Đặt xe trực tuyến
          </h1>
          <p className="text-lg md:text-xl font-medium opacity-90">
            Nhanh chóng - Tiện lợi - An toàn
          </p>
        </div>

        {/* --- BOOKING FORM CARD --- */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          <form className="divide-y divide-gray-100">
            {/* SECTION 1: CUSTOMER INFO */}
            <div className="p-6 md:p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-6">
                <Person className="text-[#A7245B] text-2xl" />
                <h2 className="text-gray-900 text-xl font-bold">
                  Thông tin khách hàng
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Họ tên <span className="text-red-500">*</span>
                  </span>
                  <input
                    type="text"
                    placeholder="Nhập họ tên của bạn"
                    // Đã thêm class 'border' và 'bg-gray-50'
                    className="w-full h-12 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 transition-all"
                  />
                </label>

                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Điện thoại <span className="text-red-500">*</span>
                  </span>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-gray-400">
                      <Call fontSize="small" />
                    </div>
                    <input
                      type="tel"
                      placeholder="09xxxxxxxxx"
                      // Đã thêm class 'border' và 'bg-gray-50'
                      className="w-full h-12 pl-10 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 transition-all"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Email
                  </span>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-gray-400">
                      <Mail fontSize="small" />
                    </div>
                    <input
                      type="email"
                      placeholder="example@gmail.com"
                      // Đã thêm class 'border' và 'bg-gray-50'
                      className="w-full h-12 pl-10 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 transition-all"
                    />
                  </div>
                </label>
              </div>
            </div>

            {/* SECTION 2: BOOKING INFO */}
            <div className="p-6 md:p-8 lg:p-10 bg-white">
              <div className="flex items-center gap-3 mb-6">
                <DirectionsCar className="text-[#A7245B] text-2xl" />
                <h2 className="text-gray-900 text-xl font-bold">
                  Thông tin đặt xe
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {/* Route Selection Box */}
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-pink-50/50 rounded-xl border border-pink-100">
                  <label className="block">
                    <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                      Chọn Khởi hành <span className="text-red-500">*</span>
                    </span>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-[#A7245B]">
                        <TripOrigin fontSize="small" />
                      </div>
                      <select className="w-full h-12 pl-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 cursor-pointer">
                        <option value="" disabled selected>
                          Chọn điểm đi
                        </option>
                        <option>Hà Nội</option>
                        <option>TP. Hồ Chí Minh</option>
                        <option>Phan Thiết</option>
                        <option>Mũi Né</option>
                      </select>
                    </div>
                  </label>

                  <label className="block">
                    <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                      Chọn Điểm đến <span className="text-red-500">*</span>
                    </span>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-red-500">
                        <LocationOn fontSize="small" />
                      </div>
                      <select className="w-full h-12 pl-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 cursor-pointer">
                        <option value="" disabled selected>
                          Chọn điểm đến
                        </option>
                        <option>Mũi Né</option>
                        <option>Nha Trang</option>
                        <option>Đà Lạt</option>
                        <option>Vũng Tàu</option>
                      </select>
                    </div>
                  </label>
                </div>

                {/* Car Type & Passengers */}
                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Chọn loại xe <span className="text-red-500">*</span>
                  </span>
                  <select className="w-full h-12 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 cursor-pointer">
                    <option value="" disabled selected>
                      Vui lòng chọn xe
                    </option>
                    <option value="4_seats">Xe 4 Chỗ</option>
                    <option value="7_seats">Xe 7 Chỗ</option>
                    <option value="16_seats">Xe 16 Chỗ</option>
                    <option value="limousine">Limousine VIP</option>
                    <option value="jeep">Xe Jeep Mũi Né</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Số hành khách <span className="text-red-500">*</span>
                  </span>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-gray-400">
                      <Groups fontSize="small" />
                    </div>
                    <input
                      type="number"
                      min="1"
                      placeholder="VD: 4"
                      className="w-full h-12 pl-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4"
                    />
                  </div>
                </label>

                {/* Date & Time */}
                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Ngày đón
                  </span>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-gray-400">
                      <CalendarMonth fontSize="small" />
                    </div>
                    <input
                      type="date"
                      className="w-full h-12 pl-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 cursor-pointer"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Thời gian đón
                  </span>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-gray-400">
                      <Schedule fontSize="small" />
                    </div>
                    <input
                      type="time"
                      className="w-full h-12 pl-10 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4 cursor-pointer"
                    />
                  </div>
                </label>

                {/* Pickup & Dropoff Detail */}
                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Địa điểm đón cụ thể
                  </span>
                  <input
                    type="text"
                    placeholder="Số nhà, đường, khách sạn..."
                    className="w-full h-12 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4"
                  />
                </label>

                <label className="block">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Điểm trả khách cụ thể
                  </span>
                  <input
                    type="text"
                    placeholder="Số nhà, đường, khu nghỉ dưỡng..."
                    className="w-full h-12 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none px-4"
                  />
                </label>

                {/* Round Trip Option */}
                <div className="md:col-span-2">
                  <label className="inline-flex items-center gap-3 cursor-pointer group select-none">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded text-[#A7245B] border-gray-300 focus:ring-[#A7245B] cursor-pointer"
                    />
                    <span className="text-gray-900 font-medium">
                      Chọn Khứ hồi (Hai chiều)
                    </span>
                  </label>
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <span className="text-gray-700 font-medium text-sm mb-1.5 block">
                    Lời nhắn / Yêu cầu đặc biệt
                  </span>
                  <textarea
                    placeholder="Nhập ghi chú của bạn tại đây..."
                    // Đã thêm class border, bg-white và focus style
                    className="w-full min-h-[100px] rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-[#A7245B] focus:ring-[#A7245B] focus:ring-1 outline-none p-4 resize-y"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* FOOTER ACTION */}
            <div className="p-6 md:p-8 bg-gray-50 flex flex-col sm:flex-row justify-end gap-4">
              <button
                type="button"
                className="w-full sm:w-auto min-w-[200px] h-12 bg-[#D83875] hover:bg-[#D83875]/80 text-white font-bold rounded-lg shadow-lg shadow-pink-500/30 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
              >
                <span>Đặt xe ngay</span>
                <ArrowForward fontSize="small" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
