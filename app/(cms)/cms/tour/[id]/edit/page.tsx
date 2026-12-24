"use client";

import React, { useState, useEffect } from "react";
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatListBulleted,
  FormatListNumbered,
  InsertLink,
  AddPhotoAlternate,
  AddCircle,
  Delete,
  Add,
  AddAPhoto,
  ChevronLeft,
  PhotoLibrary,
  Save,
  Visibility,
} from "@mui/icons-material";
import Link from "next/link";
import { useParams } from "next/navigation";

// --- TYPES & MOCK DATA ---
interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}

const MOCK_TOUR_DATA = {
  name: "Khám phá thiên đường biển đảo Bali",
  shortDesc:
    "Trải nghiệm kỳ nghỉ dưỡng tuyệt vời tại đảo ngọc Bali với các điểm đến nổi tiếng như Cổng trời, Đền Uluwatu...",
  price: 12500000,
  duration: 5,
  destination: "Bali, Indonesia",
  slug: "kham-pha-thien-duong-bali-5n4d",
  metaTitle: "Tour Bali 5N4Đ - Giá tốt nhất 2024 | Bin Bon Travels",
  metaDesc:
    "Đặt tour du lịch Bali 5 ngày 4 đêm trọn gói vé máy bay. Khám phá văn hóa độc đáo và bãi biển tuyệt đẹp.",
  itinerary: [
    {
      day: 1,
      title: "Hạ cánh sân bay Ngurah Rai & Check-in",
      description:
        "Xe đón đoàn tại sân bay, đưa về khách sạn nghỉ ngơi. Tự do khám phá Kuta về đêm.",
    },
    {
      day: 2,
      title: "Cổng trời Lempuyang & Cung điện nước",
      description:
        "Tham quan cổng trời nổi tiếng, chụp ảnh sống ảo và ghé thăm cung điện nước Tirta Gangga.",
    },
  ],
};

export default function EditTourPage() {
  const params = useParams();
  const [isLoading, setIsLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    shortDesc: "",
    price: 0,
    duration: 0,
    destination: "",
    slug: "",
    metaTitle: "",
    metaDesc: "",
  });

  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);

  // Simulate Fetch Data
  useEffect(() => {
    setTimeout(() => {
      setFormData({
        name: MOCK_TOUR_DATA.name,
        shortDesc: MOCK_TOUR_DATA.shortDesc,
        price: MOCK_TOUR_DATA.price,
        duration: MOCK_TOUR_DATA.duration,
        destination: MOCK_TOUR_DATA.destination,
        slug: MOCK_TOUR_DATA.slug,
        metaTitle: MOCK_TOUR_DATA.metaTitle,
        metaDesc: MOCK_TOUR_DATA.metaDesc,
      });
      setItinerary(MOCK_TOUR_DATA.itinerary);
      setIsLoading(false);
    }, 500);
  }, []);

  // Handlers
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const addDay = () => {
    setItinerary([
      ...itinerary,
      { day: itinerary.length + 1, title: "", description: "" },
    ]);
  };

  const removeDay = (index: number) => {
    const newItinerary = itinerary
      .filter((_, i) => i !== index)
      .map((item, i) => ({ ...item, day: i + 1 }));
    setItinerary(newItinerary);
  };

  const handleItineraryChange = (
    index: number,
    field: keyof ItineraryItem,
    value: string,
  ) => {
    const newItinerary = [...itinerary];
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    newItinerary[index][field] = value;
    setItinerary(newItinerary);
  };

  if (isLoading)
    return (
      <div className="-m-4 md:-m-6 lg:-m-10 w-[calc(100%+2rem)] md:w-[calc(100%+3rem)] lg:w-[calc(100%+5rem)] h-screen flex items-center justify-center bg-[#f8fafc]">
        <span className="text-slate-500 font-medium animate-pulse">
          Đang tải dữ liệu tour...
        </span>
      </div>
    );

  return (
    // Layout Wrapper với Negative Margin giống trang Create
    <div className="-m-4 md:-m-6 lg:-m-10 w-[calc(100%+2rem)] md:w-[calc(100%+3rem)] lg:w-[calc(100%+5rem)] bg-[#f8fafc] min-h-screen flex flex-col font-sans">
      {/* 1. Header Section */}
      <header className="bg-white border-b border-slate-200 px-6 py-5  z-30 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <div className=" flex flex-col gap-4">
          <nav className="flex items-center text-sm text-slate-500">
            <Link
              href="/admin"
              className="hover:text-[#C72D6B] transition-colors"
            >
              CMS
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <Link
              href="/cms/tour"
              className="hover:text-primary transition-colors"
            >
              Tours
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 font-medium truncate max-w-[200px]">
              Chỉnh sửa: {formData.name}
            </span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Link
                  href="/cms/tour"
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <ChevronLeft />
                </Link>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Chỉnh Sửa Tour
                </h2>
              </div>
              <p className="text-slate-500 text-sm mt-1 ml-8">
                Cập nhật thông tin chi tiết, lịch trình và giá cả cho tour này.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 font-bold text-sm rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                <Visibility fontSize="small" /> Xem Trước
              </button>
              <button className="bg-[#C72D6B] hover:bg-[#A7245B] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm shadow-pink-200 flex items-center gap-2">
                <Save fontSize="small" /> Lưu Thay Đổi
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Form Content */}
      <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
        <div className=" grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
          {/* --- LEFT COLUMN (2/3) --- */}
          <div className="lg:col-span-2 space-y-8">
            {/* Section: Basic Info */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <h3 className="font-bold text-slate-800">Thông Tin Cơ Bản</h3>
                <span className="text-xs font-bold px-2 py-1 bg-red-100 text-red-700 rounded">
                  ID: {params.id}
                </span>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">
                    Tên Tour
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">
                    Mô Tả Ngắn
                  </label>
                  <textarea
                    name="shortDesc"
                    value={formData.shortDesc}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                    rows={3}
                  ></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">
                    Chi Tiết Tour
                  </label>
                  <div className="border border-slate-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all">
                    <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 border-b border-slate-200 text-slate-500">
                      <button className="p-1.5 hover:bg-slate-200 rounded">
                        <FormatBold fontSize="small" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded">
                        <FormatItalic fontSize="small" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded">
                        <FormatUnderlined fontSize="small" />
                      </button>
                      <div className="w-px h-5 bg-slate-300 mx-1"></div>
                      <button className="p-1.5 hover:bg-slate-200 rounded">
                        <FormatListBulleted fontSize="small" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded">
                        <FormatListNumbered fontSize="small" />
                      </button>
                      <div className="w-px h-5 bg-slate-300 mx-1"></div>
                      <button className="p-1.5 hover:bg-slate-200 rounded">
                        <InsertLink fontSize="small" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded">
                        <AddPhotoAlternate fontSize="small" />
                      </button>
                    </div>
                    <div
                      className="min-h-[200px] p-4 text-sm text-slate-900 bg-white"
                      contentEditable
                      suppressContentEditableWarning
                    >
                      <p>
                        Nội dung chi tiết tour đang được hiển thị tại đây...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Itinerary */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">
                  Lịch Trình Chi Tiết
                </h3>
                <button
                  onClick={addDay}
                  className="flex items-center gap-1 text-primary hover:text-pink-700 font-bold text-sm transition-colors"
                >
                  <AddCircle fontSize="small" /> Thêm Ngày Mới
                </button>
              </div>
              <div className="p-6 space-y-4">
                {itinerary.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                        NGÀY {item.day < 10 ? `0${item.day}` : item.day}
                      </span>
                      {itinerary.length > 1 && (
                        <button
                          onClick={() => removeDay(index)}
                          className="text-slate-300 hover:text-red-500 transition-colors"
                        >
                          <Delete fontSize="small" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <input
                        value={item.title}
                        onChange={(e) =>
                          handleItineraryChange(index, "title", e.target.value)
                        }
                        className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                        placeholder="Tiêu đề ngày..."
                      />
                      <textarea
                        value={item.description}
                        onChange={(e) =>
                          handleItineraryChange(
                            index,
                            "description",
                            e.target.value,
                          )
                        }
                        className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                        placeholder="Mô tả hoạt động..."
                        rows={2}
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section: Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                  <h3 className="font-bold text-slate-800 text-sm uppercase">
                    Dịch Vụ Bao Gồm
                  </h3>
                </div>
                <div className="p-6 space-y-3">
                  {[
                    "Hướng dẫn viên chuyên nghiệp",
                    "Xe đưa đón đời mới",
                    "Vé tham quan các điểm",
                  ].map((service, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary cursor-pointer"
                      />
                      <span className="text-sm text-slate-600 group-hover:text-slate-900">
                        {service}
                      </span>
                    </label>
                  ))}
                  <button className="flex items-center gap-2 text-primary text-xs font-bold mt-4 hover:underline">
                    <Add fontSize="small" /> Thêm tùy chỉnh
                  </button>
                </div>
              </section>

              <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                  <h3 className="font-bold text-slate-800 text-sm uppercase">
                    Không Bao Gồm
                  </h3>
                </div>
                <div className="p-6 space-y-3">
                  {[
                    "Vé máy bay khứ hồi",
                    "Chi phí cá nhân",
                    "Tiền tip cho HDV",
                  ].map((service, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary cursor-pointer"
                      />
                      <span className="text-sm text-slate-600 group-hover:text-slate-900">
                        {service}
                      </span>
                    </label>
                  ))}
                  <button className="flex items-center gap-2 text-primary text-xs font-bold mt-4 hover:underline">
                    <Add fontSize="small" /> Thêm tùy chỉnh
                  </button>
                </div>
              </section>
            </div>
          </div>

          {/* --- RIGHT COLUMN (1/3) --- */}
          <div className="space-y-8">
            {/* Section: Settings & Price */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Cài Đặt & Giá</h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">
                    Điểm Đến
                  </label>
                  <select
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer"
                  >
                    <option value="">Chọn điểm đến</option>
                    <option value="Bali, Indonesia">Bali, Indonesia</option>
                    <option value="Phan Thiết - Mũi Né">
                      Phan Thiết - Mũi Né
                    </option>
                    <option value="Nha Trang">Nha Trang</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">
                    Giá Cơ Bản (VNĐ)
                  </label>
                  <div className="relative">
                    <input
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      className="w-full pl-4 pr-12 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary font-bold outline-none"
                      type="number"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                      VNĐ
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">
                    Thời Lượng (Ngày)
                  </label>
                  <input
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                    type="number"
                  />
                </div>
              </div>
            </section>

            {/* Section: Hero Image */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Ảnh Đại Diện</h3>
              </div>
              <div className="p-6">
                <div className="relative group w-full aspect-video rounded-xl overflow-hidden mb-3 border border-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600"
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white text-slate-800 px-3 py-1 rounded text-xs font-bold shadow hover:bg-slate-100">
                      Thay đổi
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Gallery */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Thư Viện Ảnh</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <label className="aspect-square border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 hover:border-primary/50 transition-colors group">
                    <AddAPhoto className="text-slate-400 group-hover:text-primary" />
                    <span className="text-[10px] font-bold uppercase text-slate-400 group-hover:text-primary">
                      Thêm ảnh
                    </span>
                    <input className="hidden" multiple type="file" />
                  </label>
                </div>
                <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
                  Khuyến nghị: 1200x800px. Hỗ trợ JPG, PNG. Tối đa 5MB/ảnh.
                </p>
              </div>
            </section>

            {/* Section: SEO & Metadata */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800">SEO & Metadata</h3>
              </div>
              <div className="p-6 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Slug URL
                  </label>
                  <input
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Meta Title
                  </label>
                  <input
                    name="metaTitle"
                    value={formData.metaTitle}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Meta Description
                  </label>
                  <textarea
                    name="metaDesc"
                    value={formData.metaDesc}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                    rows={3}
                  ></textarea>
                </div>
                <div className="pt-2">
                  <button className="w-full py-2 border border-slate-300 text-slate-600 font-bold text-xs rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                    <PhotoLibrary fontSize="small" /> Chọn ảnh OG Image
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
