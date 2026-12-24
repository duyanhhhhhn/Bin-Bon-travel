/* eslint-disable @next/next/no-img-element */
"use client";

import {
  Person,
  LocalGasStation,
  CheckCircle,
  Speed,
  AcUnit,
  Wifi,
  Call,
} from "@mui/icons-material";
import CarRentalService from "@/components/home/CarRentalService";

const popularRoutes = [
  {
    route: "Sài Gòn ⇄ Mũi Né",
    time: "2.5 giờ (Cao tốc)",
    price4: "1.400k",
    price7: "1.600k",
    price16: "2.500k",
  },
  {
    route: "Cam Ranh ⇄ Mũi Né",
    time: "2.5 giờ",
    price4: "1.500k",
    price7: "1.700k",
    price16: "2.600k",
  },
  {
    route: "Nha Trang ⇄ Mũi Né",
    time: "3.5 giờ",
    price4: "1.600k",
    price7: "1.800k",
    price16: "2.800k",
  },
  {
    route: "Đà Lạt ⇄ Mũi Né",
    time: "3.5 giờ",
    price4: "1.800k",
    price7: "2.000k",
    price16: "3.000k",
  },
];

export default function CarRentalPage() {
  return (
    <div className="bg-[#FDF8FA] min-h-screen font-sans text-slate-800">
      {/* 1. HERO SECTION */}
      <div className="relative h-[400px] flex items-center justify-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/cars/lua-chon-xe-quay-dau.jpg"
            alt="Driving Car"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <span className="inline-block py-1 px-3 rounded-full bg-[#D83875]/20 border border-[#D83875]/50 text-[#D83875] backdrop-blur-sm text-sm font-bold uppercase mb-4">
            Dịch vụ vận tải uy tín
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Thuê Xe Du Lịch Mũi Né - Phan Thiết
          </h1>
          <p className="text-lg text-slate-200 mb-8 max-w-2xl mx-auto">
            Đội xe đời mới 4 - 7 - 16 - 29 - 45 chỗ & Limousine.{" "}
            <br className="hidden md:block" />
            Tài xế bản địa, lái xe an toàn, phục vụ tận tâm.
          </p>
          <button className=" bg-[#D83875] hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-pink-500/30 transition-transform transform hover:-translate-y-1 flex items-center gap-2 mx-auto">
            <a href="tel:0393934534">
              <Call /> Đặt Xe: 0945474264
            </a>
          </button>
        </div>
      </div>

      {/* 2. WHY CHOOSE US (Lợi ích) */}
      <section className="py-16 px-4 md:px-8 max-w-[1440px] mx-auto -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <CheckCircle fontSize="large" />,
              title: "Xe Đời Mới",
              desc: "Cam kết xe đời 2020 trở lên, sạch sẽ, không mùi.",
            },
            {
              icon: <Person fontSize="large" />,
              title: "Tài Xế Chuyên Nghiệp",
              desc: "Rành đường, thân thiện, hỗ trợ khách mang hành lý.",
            },
            {
              icon: <LocalGasStation fontSize="large" />,
              title: "Giá Trọn Gói",
              desc: "Đã bao gồm xăng xe, cầu đường. Không phí ẩn.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-50 flex flex-col items-center text-center hover:-translate-y-1 transition-all"
            >
              <div className="text-[#D83875] mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CarRentalService />

      {/* 4. PRICING TABLE (Bảng giá tuyến đường) */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-[1000px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Bảng Giá Các Tuyến Phổ Biến
            </h2>
            <p className="text-slate-500">
              Giá đã bao gồm tất cả chi phí cầu đường, bến bãi. Không phát sinh.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-900 font-bold uppercase">
                <tr>
                  <th className="px-6 py-4">Tuyến Đường</th>
                  <th className="px-6 py-4 text-center">4 Chỗ</th>
                  <th className="px-6 py-4 text-center">7 Chỗ</th>
                  <th className="px-6 py-4 text-center">16 Chỗ</th>
                  <th className="px-6 py-4 text-right">Đặt Xe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {popularRoutes.map((route, idx) => (
                  <tr key={idx} className="hover:bg-pink-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 text-base">
                        {route.route}
                      </p>
                      <p className="text-slate-500 text-xs mt-1 flex items-center gap-1">
                        <Speed fontSize="small" className="text-slate-400" />{" "}
                        {route.time}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-slate-700">
                      {route.price4}
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-slate-700">
                      {route.price7}
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-slate-700">
                      {route.price16}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <a
                        href="/dat-xe"
                        className="text-[#D83875] font-bold text-xs hover:underline  uppercase"
                      >
                        Đặt xe
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4 italic">
            * Giá có thể thay đổi vào dịp Lễ, Tết. Vui lòng liên hệ để có giá
            chính xác nhất.
          </p>
        </div>
      </section>

      {/* 5. SERVICES INFO (Tiện ích đi kèm) */}
      <section className="py-16 px-4 md:px-8 max-w-[1440px] mx-auto">
        <div className="bg-[#D83875] rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Tiện Nghi Trên Mọi Hành Trình
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <AcUnit fontSize="small" /> <span>Máy lạnh mát sâu</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <Wifi fontSize="small" /> <span>Wifi tốc độ cao</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <LocalGasStation fontSize="small" />{" "}
                <span>Nước suối/Khăn lạnh</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 p-3 rounded-lg backdrop-blur-sm">
                <CheckCircle fontSize="small" /> <span>Khử khuẩn xe</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-center md:text-right">
            <p className="text-pink-100 mb-6 text-sm md:text-base">
              Bạn cần xe đi ngay? Chúng tôi có mặt sau 30 phút.
            </p>
            <a
              href="tel:0393934534"
              className="bg-white text-[#D83875] hover:bg-slate-100 font-bold py-3 px-8 rounded-full shadow-lg transition-colors"
            >
              Gọi Ngay: 0945474264
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
