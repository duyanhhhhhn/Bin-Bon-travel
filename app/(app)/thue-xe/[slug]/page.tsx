/* eslint-disable @next/next/no-img-element */
import React from "react";
import { notFound } from "next/navigation";
import {
  CheckCircle,
  Call,
  Chat,
  DirectionsCar,
  AccessTime,
  LocalGasStation,
} from "@mui/icons-material";
import { vehicles } from "@/app/data/vehicles";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = vehicles[slug];

  if (!vehicle) {
    return { title: "Không tìm thấy xe" };
  }

  return {
    title: `${vehicle.title} | Bin Bon Travels`,
    description: vehicle.description,
    openGraph: {
      images: [vehicle.heroImage],
    },
  };
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const vehicle = vehicles[slug];

  if (!vehicle) {
    return notFound();
  }

  const getPriceHeaderTitle = () => {
    switch (vehicle.type) {
      case "tour":
        return "Gói Tour";
      case "motorbike":
        return "Dòng Xe";
      default:
        return "Tuyến Đường";
    }
  };

  return (
    <main className="bg-[#FDF8FA] min-h-screen font-sans text-slate-800 pb-20">
      <section className="relative h-[50vh] min-h-[400px] w-full">
        <div className="absolute inset-0">
          <img
            src={vehicle.heroImage}
            alt={vehicle.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="absolute inset-0 flex items-end pb-12 md:pb-20">
          <div className="max-w-5xl mx-auto px-4 w-full">
            <span className="inline-block py-1 px-3 rounded bg-[#D83875] text-white text-xs font-bold uppercase tracking-wider mb-4">
              {vehicle.type === "tour"
                ? "Tour Trải Nghiệm"
                : vehicle.type === "motorbike"
                  ? "Xe Máy Tự Lái"
                  : "Dịch Vụ Xe Riêng"}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight drop-shadow-md">
              {vehicle.title}
            </h1>
            <p className="text-lg text-slate-200 max-w-2xl font-medium">
              {vehicle.description}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <CheckCircle className="text-[#D83875]" /> Tiện Ích & Dịch Vụ
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicle.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#D83875]"></div>
                    <span className="text-slate-700 font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <LocalGasStation className="text-[#F59E0B]" /> Bảng Giá Tham
                Khảo
              </h2>

              <div className="overflow-hidden border border-slate-200 rounded-xl">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-900 font-bold uppercase">
                    <tr>
                      <th className="px-6 py-4">{getPriceHeaderTitle()}</th>
                      <th className="px-6 py-4 text-right">Đơn Giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vehicle.pricing.map((item, idx) => (
                      <tr
                        key={idx}
                        className="hover:bg-pink-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-800 text-base">
                            {item.route}
                          </p>
                          {item.note && (
                            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                              <AccessTime style={{ fontSize: 14 }} />{" "}
                              {item.note}
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-lg font-bold text-[#F59E0B]">
                            {item.price}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-slate-400 italic">
                * Giá đã bao gồm phí cầu đường, xăng xe (đối với ô tô). Giá có
                thể thay đổi nhẹ vào dịp Lễ, Tết.
              </p>
            </div>

            {vehicle.gallery && vehicle.gallery.length > 0 && (
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 mb-6">
                  Hình Ảnh Thực Tế
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {vehicle.gallery.map((img, idx) => (
                    <div
                      key={idx}
                      className="aspect-video rounded-lg overflow-hidden group"
                    >
                      <img
                        src={img}
                        alt={`Ảnh xe ${idx}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-[#D83875]">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Đặt Dịch Vụ Này
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  Liên hệ ngay để được tư vấn lịch trình và giữ xe giá tốt nhất.
                </p>

                <div className="space-y-3">
                  <a
                    href="tel:0393934534"
                    className="flex items-center justify-center gap-2 w-full bg-[#D83875] hover:bg-pink-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-pink-200 transition-all active:scale-95"
                  >
                    <Call /> Gọi 0945474264
                  </a>
                  <a
                    href="https://zalo.me/0393934534"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-white border-2 border-[#D83875] text-[#D83875] font-bold py-3 rounded-xl hover:bg-pink-50 transition-all active:scale-95"
                  >
                    <Chat /> Chat Zalo
                  </a>
                </div>
              </div>

              <div className="bg-[#FDF2F6] p-6 rounded-2xl border border-pink-100">
                <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">
                  Cam Kết Của Bin Bon
                </h3>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-sm text-slate-600">
                    <DirectionsCar className="text-[#D83875] shrink-0" />
                    <span>Xe đời mới, sạch sẽ, máy lạnh mát sâu.</span>
                  </li>
                  <li className="flex gap-3 text-sm text-slate-600">
                    <AccessTime className="text-[#D83875] shrink-0" />
                    <span>Đón khách đúng giờ, lái xe an toàn.</span>
                  </li>
                  <li className="flex gap-3 text-sm text-slate-600">
                    <LocalGasStation className="text-[#D83875] shrink-0" />
                    <span>Giá trọn gói, không phát sinh chi phí ẩn.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
