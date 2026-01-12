"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  Save,
  Publish,
  Article,
  CloudUpload,
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatListBulleted,
  FormatListNumbered,
  InsertLink,
  AddPhotoAlternate,
  FormatClear,
  Image as ImageIcon,
  Tag,
  Category,
  Person,
  Search as SearchIcon,
  Google,
} from "@mui/icons-material";
import Link from "next/link";

export default function CreateBlogPage() {
  const [thumbnail, setThumbnail] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setThumbnail(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Xử lý logic submit form ở đây
    console.log("Form submitted");
    alert("Đã nhấn xuất bản bài viết!");
  };

  return (
    // Sử dụng thẻ <form> bao quanh, giữ nguyên margin âm để tràn viền layout
    <form
      onSubmit={handleSubmit}
      className="-m-4 md:-m-6 lg:-m-10 w-[calc(100%+2rem)] md:w-[calc(100%+3rem)] lg:w-[calc(100%+5rem)]  min-h-screen flex flex-col font-sans text-slate-900"
    >
      {/* 1. HEADER (Đã bỏ Sticky, gắn liền phía trên) */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <div className=" flex flex-col gap-3">
          {/* Breadcrumbs */}
          <nav className="flex items-center text-xs text-slate-500">
            <Link
              href="/admin"
              className="hover:text-[#13a4ec] transition-colors"
            >
              CMS
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <Link
              href="/admin/blog"
              className="hover:text-[#13a4ec] transition-colors"
            >
              Tin Tức
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 font-semibold">Viết Bài Mới</span>
          </nav>

          {/* Title & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                href="/admin/blog"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-all"
              >
                <ChevronLeft />
              </Link>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                  Soạn Thảo Bài Viết
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="/cms/news"
                className="px-4 py-2 bg-white border border-slate-300 text-slate-600 font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-slate-50 transition-colors"
              >
                Hủy Bỏ
              </a>
            
              <button
                type="submit"
                className="px-5 py-2 bg-[#13a4ec] hover:bg-[#0b8acb] text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-all shadow-md shadow-sky-100 flex items-center gap-2"
              >
                <Publish fontSize="small" /> Xuất Bản
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN CONTENT */}
      <div className="flex-1">
        <div className="p-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- LEFT COLUMN (2/3): Nội dung chính --- */}
          <div className="lg:col-span-2 space-y-6">
            {/* CARD: Editor */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <Article className="text-slate-400" fontSize="small" />
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
                  Nội Dung Chi Tiết
                </h3>
              </div>

              <div className="p-6 space-y-6">
                {/* Tiêu đề */}
                <div className="space-y-2">
                  <label
                    htmlFor="title"
                    className="text-sm font-bold text-slate-700"
                  >
                    Tiêu đề bài viết
                  </label>
                  <input
                    id="title"
                    name="title"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-[#13a4ec]/50 focus:border-[#13a4ec] outline-none transition-all placeholder:text-slate-400"
                    placeholder="Nhập tiêu đề hấp dẫn cho bài viết..."
                    type="text"
                    required
                  />
                </div>

                {/* Slug (Auto generated) */}
                <div className="space-y-2">
                  <label
                    htmlFor="slug"
                    className="text-sm font-bold text-slate-700"
                  >
                    Đường dẫn (Slug)
                  </label>
                  <div className="flex rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
                    <span className="px-3 py-2.5 text-slate-500 text-sm border-r border-slate-200">
                      https://domain.com/blog/
                    </span>
                    <input
                      id="slug"
                      name="slug"
                      className="flex-1 px-3 py-2.5 bg-transparent text-slate-900 text-sm focus:outline-none font-medium"
                      placeholder="tieu-de-bai-viet-tu-dong"
                      type="text"
                    />
                  </div>
                </div>

                {/* Tóm tắt */}
                <div className="space-y-2">
                  <label
                    htmlFor="excerpt"
                    className="text-sm font-bold text-slate-700"
                  >
                    Tóm tắt (Excerpt)
                  </label>
                  <textarea
                    id="excerpt"
                    name="excerpt"
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[#13a4ec]/50 focus:border-[#13a4ec] outline-none transition-all placeholder:text-slate-400 resize-none"
                    placeholder="Mô tả ngắn gọn nội dung bài viết (hiển thị trên thẻ bài viết)..."
                    rows={3}
                  ></textarea>
                </div>

                {/* Rich Text Editor (Fake UI) */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">
                    Nội dung bài viết
                  </label>
                  <div className="border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#13a4ec]/50 focus-within:border-[#13a4ec] transition-all bg-white">
                    {/* Toolbar */}
                    <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 border-b border-slate-200 text-slate-500">
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <FormatBold fontSize="small" />
                      </button>
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <FormatItalic fontSize="small" />
                      </button>
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <FormatUnderlined fontSize="small" />
                      </button>
                      <div className="w-px h-4 bg-slate-300 mx-2"></div>
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <FormatListBulleted fontSize="small" />
                      </button>
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <FormatListNumbered fontSize="small" />
                      </button>
                      <div className="w-px h-4 bg-slate-300 mx-2"></div>
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <InsertLink fontSize="small" />
                      </button>
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <AddPhotoAlternate fontSize="small" />
                      </button>
                      <div className="w-px h-4 bg-slate-300 mx-2"></div>
                      <button
                        type="button"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-600 transition-colors"
                      >
                        <FormatClear fontSize="small" />
                      </button>
                    </div>
                    {/* Content Area */}
                    <div
                      className="min-h-[450px] p-5 text-sm text-slate-800 leading-relaxed outline-none"
                      contentEditable
                      suppressContentEditableWarning
                    >
                      <p className="text-slate-400 italic">
                        Bắt đầu soạn thảo nội dung tại đây...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* --- RIGHT COLUMN (1/3): Cài đặt & SEO --- */}
          <div className="space-y-6">
            {/* CARD: Thông tin xuất bản */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <Category className="text-slate-400" fontSize="small" />
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
                  Phân Loại
                </h3>
              </div>
              <div className="p-6 space-y-5">
                {/* Danh mục */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Danh Mục
                  </label>
                  <select
                    name="category"
                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[#13a4ec] outline-none cursor-pointer"
                  >
                    <option value="">Chọn danh mục</option>
                    <option value="cam-nang">Cẩm Nang Du Lịch</option>
                    <option value="review">Review Điểm Đến</option>
                    <option value="tin-tuc">Tin Tức & Sự Kiện</option>
                    <option value="khuyen-mai">Khuyến Mãi</option>
                  </select>
                </div>

                {/* Tác giả */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Tác Giả
                  </label>
                  <div className="relative">
                    <Person
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      fontSize="small"
                    />
                    <select
                      name="author"
                      className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[#13a4ec] outline-none cursor-pointer"
                    >
                      <option value="admin">Minh Hy (Admin)</option>
                      <option value="editor">Biên Tập Viên</option>
                    </select>
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Tags (Thẻ)
                  </label>
                  <div className="relative">
                    <Tag
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      fontSize="small"
                    />
                    <input
                      name="tags"
                      className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-[#13a4ec] outline-none"
                      placeholder="dulich, muine, phanthiet..."
                      type="text"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Phân cách thẻ bằng dấu phẩy (,)
                  </p>
                </div>

                {/* Checkbox Nổi bật */}
                <label className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    className="w-4 h-4 text-[#13a4ec] border-slate-300 rounded focus:ring-[#13a4ec] cursor-pointer"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Đánh dấu bài viết Nổi Bật
                  </span>
                </label>
              </div>
            </section>

            {/* CARD: Ảnh đại diện */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <ImageIcon className="text-slate-400" fontSize="small" />
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
                  Ảnh Thumbnail
                </h3>
              </div>
              <div className="p-6">
                <label className="aspect-video w-full border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 hover:border-[#13a4ec]/50 transition-all group relative overflow-hidden bg-slate-50/50">
                  {thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumbnail}
                      alt="Thumbnail"
                      className="w-full h-full object-cover absolute inset-0 z-10"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-center p-4">
                      <div className="bg-white p-3 rounded-full shadow-sm mb-2 group-hover:scale-110 transition-transform">
                        <CloudUpload className="text-[#13a4ec]" />
                      </div>
                      <span className="text-xs font-bold text-slate-600 group-hover:text-[#13a4ec] transition-colors">
                        Click để tải ảnh lên
                      </span>
                      <span className="text-[10px] text-slate-400 mt-1">
                        JPG, PNG (Max 5MB)
                      </span>
                    </div>
                  )}
                  {thumbnail && (
                    <div className="absolute inset-0 bg-black/40 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs font-bold bg-black/50 px-3 py-1.5 rounded-full">
                        Thay đổi ảnh
                      </span>
                    </div>
                  )}
                  <input
                    className="hidden"
                    type="file"
                    onChange={handleImageChange}
                    accept="image/*"
                  />
                </label>
              </div>
            </section>

            {/* CARD: SEO & Metadata (PHẦN QUAN TRỌNG) */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SearchIcon className="text-slate-400" fontSize="small" />
                  <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">
                    Cấu Hình SEO
                  </h3>
                </div>
                <Google
                  className="text-slate-400"
                  fontSize="small"
                  titleAccess="Google Preview"
                />
              </div>

              <div className="p-6 space-y-5">
                {/* Meta Title */}
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <label className="text-xs font-bold text-slate-500 uppercase">
                      Meta Title
                    </label>
                    <span className="text-[10px] text-slate-400">0/60</span>
                  </div>
                  <input
                    name="metaTitle"
                    className="w-full px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#13a4ec] outline-none"
                    placeholder="Tiêu đề hiển thị trên Google..."
                  />
                </div>

                {/* Meta Description */}
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <label className="text-xs font-bold text-slate-500 uppercase">
                      Meta Description
                    </label>
                    <span className="text-[10px] text-slate-400">0/160</span>
                  </div>
                  <textarea
                    name="metaDesc"
                    className="w-full px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#13a4ec] outline-none resize-none"
                    placeholder="Mô tả ngắn gọn cho SEO (tối đa 160 ký tự)..."
                    rows={3}
                  ></textarea>
                </div>

                {/* Meta Keywords */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Meta Keywords
                  </label>
                  <input
                    name="metaKeywords"
                    className="w-full px-3 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#13a4ec] outline-none"
                    placeholder="du lịch, phan thiết, mũi né..."
                  />
                </div>

                {/* Google Preview Snippet (Giả lập) */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-[10px] text-slate-400 mb-1 font-semibold uppercase">
                    Xem trước Google
                  </p>
                  <div className="text-[#1a0dab] text-sm font-medium hover:underline cursor-pointer truncate">
                    Tiêu đề bài viết của bạn sẽ hiện ở đây...
                  </div>
                  <div className="text-[#006621] text-xs truncate">
                    https://minhhytravels.com/blog/tieu-de-bai-viet...
                  </div>
                  <div className="text-[#545454] text-xs line-clamp-2 mt-0.5">
                    Mô tả ngắn gọn của bài viết sẽ hiển thị ở đây để người dùng
                    biết nội dung chính của bài viết trước khi click vào xem...
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </form>
  );
}
