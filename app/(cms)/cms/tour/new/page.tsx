"use client";

import React, { useState } from "react";
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatListBulleted,
  FormatListNumbered,
  AddPhotoAlternate,
  AddCircle,
  Delete,
  Add,
  ChevronLeft,
  PhotoLibrary,
} from "@mui/icons-material";
import Link from "next/link";

interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}

export default function CreateTourPage() {
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([
    { day: 1, title: "", description: "" },
  ]);

  const addDay = () => {
    setItinerary([
      ...itinerary,
      { day: itinerary.length + 1, title: "", description: "" },
    ]);
  };

  const removeDay = (index: number) => {
    const newItinerary = itinerary.filter((_, i) => i !== index);
    const updatedItinerary = newItinerary.map((item, i) => ({
      ...item,
      day: i + 1,
    }));
    setItinerary(updatedItinerary);
  };

  return (
    // Sử dụng Negative Margin (-m) để triệt tiêu padding của Layout cha
    // w-[calc(100%_+_...)] để bù lại chiều rộng bị mất do margin âm
    <div className="-m-4 md:-m-6 lg:-m-10 w-[calc(100%+2rem)] md:w-[calc(100%+3rem)] lg:w-[calc(100%+5rem)] bg-[#f8fafc] flex flex-col font-sans">
      {/* 1. Header Section - Sticky Top */}
      <header className="bg-white border-b  z-30 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <div className=" px-4 sm:px-6 lg:px-8 py-4">
          {/* Top Nav */}
          <nav className="flex items-center text-xs text-slate-500 mb-3">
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
            <span className="text-slate-900 font-medium">Tạo Mới</span>
          </nav>

          {/* Title & Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                href="/cms/tour"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-all"
              >
                <ChevronLeft />
              </Link>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">
                  Tạo Tour Mới
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a href="/cms/tour" className="px-4 py-2 bg-white border border-slate-300 text-slate-600 font-semibold text-sm rounded-lg hover:bg-slate-50 transition-colors">
                Hủy Bỏ
              </a>
              
              <button className="px-5 py-2 bg-[#C72D6B] hover:bg-[#A7245B] text-white font-bold text-sm rounded-lg transition-all shadow-md shadow-pink-200">
                Xuất Bản Tour
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Scrollable Form Content */}
      <div className="flex-1">
        <div className=" p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- LEFT COLUMN (2/3) --- */}
          <div className="lg:col-span-2 space-y-8">
            {/* CARD: Basic Info */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <h3 className="font-bold text-slate-800">Thông Tin Cơ Bản</h3>
                <span className="text-xs font-medium px-2 py-1 bg-red-50 text-red-600 rounded">
                  Bắt buộc
                </span>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Tên Tour
                  </label>
                  <input
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder:text-slate-400"
                    placeholder="Ví dụ: Khám phá đảo Bali 5 ngày 4 đêm"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Mô Tả Ngắn
                  </label>
                  <textarea
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder:text-slate-400"
                    placeholder="Mô tả ngắn gọn những điểm nổi bật của tour..."
                    rows={3}
                  ></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Chi Tiết Tour
                  </label>
                  <div className="border border-slate-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all">
                    {/* Fake RTE Toolbar */}
                    <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 border-b border-slate-200 text-slate-500">
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <FormatBold fontSize="small" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <FormatItalic fontSize="small" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <FormatUnderlined fontSize="small" />
                      </button>
                      <div className="w-px h-4 bg-slate-300 mx-2"></div>
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <FormatListBulleted fontSize="small" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <FormatListNumbered fontSize="small" />
                      </button>
                      <div className="w-px h-4 bg-slate-300 mx-2"></div>
                      <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600">
                        <AddPhotoAlternate fontSize="small" />
                      </button>
                    </div>
                    <div
                      className="min-h-[200px] p-4 text-sm text-slate-900 bg-white leading-relaxed"
                      contentEditable
                    >
                      <p className="text-slate-400 italic">
                        Nhập chi tiết lịch trình, điểm tham quan, lưu ý...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CARD: Itinerary */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">
                  Lịch Trình Chi Tiết
                </h3>
                <button
                  onClick={addDay}
                  className="flex items-center gap-1.5 text-primary bg-primary/5 hover:bg-primary/10 px-3 py-1.5 rounded-md font-bold text-xs transition-colors"
                >
                  <AddCircle fontSize="small" />
                  THÊM NGÀY
                </button>
              </div>
              <div className="p-6 space-y-6">
                {itinerary.map((item, index) => (
                  <div key={index} className="flex gap-4 group">
                    {/* Timeline Line */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 group-hover:border-primary group-hover:text-primary transition-colors">
                        {item.day}
                      </div>
                      {index !== itinerary.length - 1 && (
                        <div className="w-0.5 h-full bg-slate-100 my-2"></div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-3 pb-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                          Ngày {item.day}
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
                      <input
                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                        placeholder="Tiêu đề (Ví dụ: Đón sân bay & Nhận phòng)"
                        type="text"
                      />
                      <textarea
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                        placeholder="Mô tả hoạt động..."
                        rows={2}
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* CARD: Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                  <h3 className="font-bold text-slate-800 text-sm uppercase">
                    Dịch Vụ Bao Gồm
                  </h3>
                </div>
                <div className="p-6 space-y-3">
                  {[
                    "Hướng dẫn viên",
                    "Xe đưa đón",
                    "Vé tham quan",
                    "Nước suối",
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
                    "Vé máy bay",
                    "Chi phí cá nhân",
                    "Tiền tip",
                    "Thuế VAT",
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
            {/* CARD: Settings & Price */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Cài Đặt & Giá</h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Điểm Đến
                  </label>
                  <select className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer">
                    <option value="">Chọn điểm đến</option>
                    <option>Phan Thiết - Mũi Né</option>
                    <option>Nha Trang</option>
                    <option>Đà Lạt</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Giá Tour (VNĐ)
                  </label>
                  <div className="relative">
                    <input
                      className="w-full pl-4 pr-12 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary font-bold outline-none"
                      placeholder="0"
                      type="number"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">
                      VNĐ
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Số Ngày
                  </label>
                  <input
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 text-slate-900 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Ví dụ: 3"
                    type="number"
                  />
                </div>
              </div>
            </section>

            {/* CARD: Hero Image */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-bold text-slate-800">Ảnh Đại Diện</h3>
              </div>
              <div className="p-6">
                <label className="aspect-video w-full border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 hover:border-primary/50 transition-all group">
                  <div className="bg-slate-100 p-3 rounded-full group-hover:bg-primary/10 transition-colors">
                    <AddPhotoAlternate className="text-slate-400 group-hover:text-primary" />
                  </div>
                  <span className="text-xs font-semibold text-slate-500 group-hover:text-primary">
                    Tải ảnh lên
                  </span>
                  <input className="hidden" type="file" />
                </label>
              </div>
            </section>

            {/* CARD: SEO & Metadata */}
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
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="tour-mui-ne-3-ngay"
                    type="text"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Meta Title
                  </label>
                  <input
                    className="w-full px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Tiêu đề hiển thị Google"
                    type="text"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Meta Description
                  </label>
                  <textarea
                    className="w-full px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Mô tả ngắn cho SEO..."
                    rows={3}
                  ></textarea>
                </div>
                <div className="pt-2">
                  <button className="w-full py-2 border border-slate-300 text-slate-600 font-bold text-xs rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                    <PhotoLibrary fontSize="small" />
                    Chọn ảnh OG Image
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
