import React from "react";
import { ArrowForward } from "@mui/icons-material";

export default function CTASection() {
  return (
    <div className="bg-white pb-20 pt-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1CA8CB] rounded-[2.5rem] p-8 md:p-16 text-white flex flex-col lg:flex-row justify-between items-center gap-12 shadow-2xl shadow-blue-200/50 relative overflow-hidden">
          {/* Họa tiết trang trí nền (Background Pattern) */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* --- CỘT TRÁI: TEXT & NÚT ĐẶT XE --- */}
          <div className="text-center lg:text-left max-w-xl relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Bạn đã sẵn sàng cho <br /> chuyến đi tiếp theo?
            </h3>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Liên hệ ngay để nhận tư vấn lịch trình miễn phí. <br />
              Đặc biệt:{" "}
              <span className="font-bold text-white bg-white/20 px-2 py-1 rounded inline-block mt-1">
                Tiết kiệm đến 40%
              </span>{" "}
              cho khách đoàn đặt sớm!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-white text-[#1CA8CB] font-bold py-4 px-8 rounded-full shadow-lg hover:bg-gray-50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                Đặt Xe Ngay <ArrowForward fontSize="small" />
              </button>
              <button className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white/10 transition-colors">
                Liên Hệ Zalo
              </button>
            </div>
          </div>

          {/* --- CỘT PHẢI: THỐNG KÊ (STATS) --- */}
          <div className="flex flex-wrap justify-center lg:justify-end gap-8 md:gap-12 relative z-10  lg:border-white/20 lg:pl-12">
            <div className="text-center">
              <span className="text-4xl md:text-5xl font-bold block mb-2">
                5K+
              </span>
              <span className="text-sm md:text-base text-blue-100 font-medium uppercase tracking-wide">
                Khách hàng
              </span>
            </div>
            <div className="text-center">
              <span className="text-4xl md:text-5xl font-bold block mb-2">
                4.9
              </span>
              <span className="text-sm md:text-base text-blue-100 font-medium uppercase tracking-wide">
                Đánh giá (5 sao)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
