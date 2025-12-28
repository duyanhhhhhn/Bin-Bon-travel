"use client";
/* eslint-disable @next/next/no-img-element */

import { Add, DateRange, Remove, SwapHoriz } from "@mui/icons-material";
import { useState } from "react";

export default function Banner() {
 
  const [guests, setGuests] = useState(1);

  const handleIncrement = () => setGuests((prev) => prev + 1);
  const handleDecrement = () => setGuests((prev) => (prev > 1 ? prev - 1 : 1));
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 lg:pb-32 overflow-visible relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10 relative">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-secondary font-bold text-sm tracking-wide uppercase">
              Đừng chỉ mơ về chuyến đi.
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-text-main mb-8">
            Hãy bắt đầu lên kế hoạch ngay hôm nay.
            <br />
          </h1>
          <p className="text-text-muted text-lg leading-relaxed max-w-lg mb-8">
            Khám phá nơi lưu trú lý tưởng, tiện nghi bạn mong muốn và những trải
            nghiệm đáng nhớ đang chờ bạn phía trước.
          </p>
          <div className="flex items-center gap-4 mb-10">
            <div className="flex -space-x-3">
              {[...Array(3)].map((_, index) => (
                <img
                  src="/customer/customer.png"
                  key={index}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <p className="text-sm text-text-muted font-medium">
              16 người{" "}
              <span className="font-bold text-text-main">
                đã đặt chuyến đi trong 24 giờ qua
              </span>{" "}
            </p>
          </div>
        </div>

        {/* Hero Images Grid */}
        <div className=" hidden lg:block">
          <img
            src={"/home/home-banner.png"}
            alt="Hero background"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* --- Floating Search Bar --- */}
      <div className="w-full  mt-8 lg:absolute lg:bottom-[10%] lg:left-1/2 lg:-translate-x-1/2 z-30 px-4 sm:px-0">
        <div className="bg-white/80 backdrop-blur-md rounded-[20px] shadow-lg p-6 md:p-8 border border-white/50">
          {/* Title */}
          <div className="mb-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Tìm Kiếm Chuyến Xe Nhanh Chóng
            </h2>
          </div>
          {/* Search Form Container */}
          {/* Grid layout: Mobile 1 cột, Tablet 2 cột, PC 1 hàng ngang */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_auto_1.5fr_1fr_1fr_auto] gap-4 items-center">
            {/* 1. Điểm đi (Origin) */}
            <div className="relative group">
              <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3 hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 bg-white transition-all h-[56px]">
                <input
                  type="text"
                  placeholder="Điểm đi?"
                  defaultValue="Mũi Né"
                  className="w-full bg-transparent border-none p-0 text-base font-medium text-gray-800 placeholder-gray-400 focus:ring-0 outline-none"
                />
              </div>
            </div>

            {/* 2. Swap Button (Nút đảo chiều) */}
            <div className="flex justify-center -my-2 lg:my-0">
              <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-blue-500 transition-colors">
                <SwapHoriz />
              </button>
            </div>

            {/* 3. Điểm đến (Destination) */}
            <div className="relative group">
              <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3 hover:border-blue-400 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 bg-white transition-all h-[56px]">
                <input
                  type="text"
                  placeholder="Điểm đến?"
                  defaultValue="Sài Gòn (Hồ Chí Minh)"
                  className="w-full bg-transparent border-none p-0 text-base font-medium text-gray-800 placeholder-gray-400 focus:ring-0 outline-none"
                />
              </div>
            </div>

            {/* 4. Ngày đi (Date Picker) */}
            <div className="relative group">
              <div className="flex items-center border border-gray-300 rounded-lg px-4 py-3 hover:border-blue-400 bg-white transition-all h-[56px]">
                <DateRange />
                <input
                  type="text" // Hoặc type="date" nếu muốn hiện popup lịch mặc định
                  defaultValue="29/12/2025"
                  className="w-full bg-transparent border-none p-0 text-base font-medium text-gray-800 focus:ring-0 outline-none cursor-pointer"
                />
              </div>
            </div>

            {/* 5. Hành khách (Passenger Counter) */}
            <div className="relative group h-[56px]">
              {/* Label nổi trên viền */}
              <label className="absolute  -top-2 left-3  px-1 text-xs font-medium text-gray-500 z-10">
                Hành khách
              </label>
              <div className="flex items-center justify-between border border-gray-300 rounded-lg px-3 py-3 hover:border-blue-400 bg-white transition-all h-full">
                <button
                  onClick={handleDecrement}
                  className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-500 transition-colors"
                  type="button"
                >
                  <Remove fontSize="small" />
                </button>

                <span className="text-base font-bold text-gray-800 w-8 text-center select-none">
                  {guests}
                </span>

                <button
                  onClick={handleIncrement}
                  className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 text-gray-500 transition-colors"
                  type="button"
                >
                  <Add fontSize="small" />
                </button>
              </div>
            </div>

            <button className="bg-[#0078FF] hover:bg-blue-600 text-white h-[56px] px-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 font-bold text-base whitespace-nowrap">
              <span className="hidden lg:inline">Tìm kiếm</span>
              <span className="lg:hidden">Tìm kiếm</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
