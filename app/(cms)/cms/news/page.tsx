/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  Search,
  Add,
  Edit,
  Delete,
  ChevronLeft,
  ChevronRight,
  ExpandMore,
  Tune,
  Visibility,
} from "@mui/icons-material";
import Link from "next/link";

// 1. Định nghĩa kiểu dữ liệu Bài viết
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorAvatar: string;
  views: string;
  status: "published" | "draft" | "archived";
  statusText: string;
  statusColor: "green" | "gray" | "red";
  publishedAt: string;
  thumbnail: string;
}

// 2. Dữ liệu giả lập (Mock Data)
const posts: BlogPost[] = [
  {
    id: "BL-001",
    title: "Kinh nghiệm du lịch Mũi Né tự túc 3 ngày 2 đêm",
    excerpt: "Tổng hợp địa điểm ăn chơi, check-in sống ảo cực chất...",
    category: "Cẩm Nang",
    author: "Bin Bon",
    authorAvatar:
      "https://ui-avatars.com/api/?name=Minh+Hy&background=0D8ABC&color=fff",
    views: "12.5k",
    status: "published",
    statusText: "Đã đăng",
    statusColor: "green",
    publishedAt: "24/10/2023",
    thumbnail:
      "https://images.unsplash.com/photo-1596423736733-68cb72912443?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "BL-002",
    title: "Top 5 Resort view biển đẹp nhất Nha Trang",
    excerpt: "Review chi tiết 5 khu nghỉ dưỡng sang trọng giá tốt...",
    category: "Review",
    author: "Admin",
    authorAvatar: "https://ui-avatars.com/api/?name=Admin&background=random",
    views: "8.4k",
    status: "published",
    statusText: "Đã đăng",
    statusColor: "green",
    publishedAt: "20/10/2023",
    thumbnail:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "BL-003",
    title: "Thông báo lịch nghỉ Tết Nguyên Đán 2024",
    excerpt: "Lịch nghỉ tết và hỗ trợ đặt vé trong dịp lễ...",
    category: "Thông Báo",
    author: "Hỗ Trợ",
    authorAvatar: "https://ui-avatars.com/api/?name=Support&background=random",
    views: "120",
    status: "draft",
    statusText: "Bản nháp",
    statusColor: "gray",
    publishedAt: "---",
    thumbnail:
      "https://images.unsplash.com/photo-1512552288940-3a300922a275?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "BL-004",
    title: "Săn vé máy bay giá rẻ đi Đà Lạt tháng 11",
    excerpt: "Hướng dẫn cách săn vé máy bay giá rẻ ngắm hoa dã quỳ...",
    category: "Khuyến Mãi",
    author: "Bin Bon",
    authorAvatar:
      "https://ui-avatars.com/api/?name=Minh+Hy&background=0D8ABC&color=fff",
    views: "3.2k",
    status: "published",
    statusText: "Đã đăng",
    statusColor: "green",
    publishedAt: "15/10/2023",
    thumbnail:
      "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: "BL-005",
    title: "Quy định hoàn hủy vé trong dịp lễ",
    excerpt: "Cập nhật chính sách mới nhất về hoàn vé...",
    category: "Chính Sách",
    author: "Admin",
    authorAvatar: "https://ui-avatars.com/api/?name=Admin&background=random",
    views: "50",
    status: "archived",
    statusText: "Lưu trữ",
    statusColor: "red",
    publishedAt: "01/01/2023",
    thumbnail:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=200",
  },
];

export default function BlogManagement() {
  return (
    <div className="flex flex-col h-full  min-h-screen">
      {/* 1. Header Section */}
      <header className="bg-white border-b border-slate-200 py-5">
        <div className="flex flex-col gap-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-slate-500">
            <Link
              href="/cms/dashboard"
              className="hover:text-[#C72D6B] transition-colors"
            >
              Trang chủ
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 font-medium">Quản lý Tin Tức</span>
          </nav>

          {/* Title & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Danh Sách Bài Viết
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Quản lý các bài đăng, tin tức khuyến mãi và cẩm nang du lịch.
              </p>
            </div>
            <Link
              href="/cms/news/create"
              className="flex items-center gap-2 bg-[#C72D6B] hover:bg-[#A7245B] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm shadow-pink-200"
            >
              <span>Viết Bài Mới</span>
              <Add fontSize="small" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Main Content */}
      <div className="flex-1 overflow-auto py-5">
        <div className="flex flex-col gap-6">
          {/* Filters Toolbar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search fontSize="small" />
              </div>
              <input
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-[#C72D6B]/50 focus:border-[#C72D6B] outline-none transition-all placeholder:text-slate-400"
                placeholder="Tìm kiếm bài viết..."
                type="text"
              />
            </div>

            {/* Filters Group */}
            <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
              {/* Filter: Category */}
              <div className="relative min-w-[150px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#C72D6B] outline-none cursor-pointer">
                  <option value="">Danh mục</option>
                  <option value="cam-nang">Cẩm Nang</option>
                  <option value="review">Review</option>
                  <option value="tin-tuc">Tin Tức</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ExpandMore fontSize="small" />
                </div>
              </div>

              {/* Filter: Status */}
              <div className="relative min-w-[150px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#C72D6B] outline-none cursor-pointer">
                  <option value="">Trạng thái</option>
                  <option value="published">Đã đăng</option>
                  <option value="draft">Bản nháp</option>
                  <option value="archived">Lưu trữ</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ExpandMore fontSize="small" />
                </div>
              </div>

              <button
                className="p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border border-slate-200"
                title="Bộ lọc khác"
              >
                <Tune fontSize="small" />
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="p-4 w-12 text-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#C72D6B] bg-white border-slate-300 rounded focus:ring-[#C72D6B]"
                      />
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Bài Viết
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Danh Mục
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Tác Giả
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Lượt Xem
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Trạng Thái
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                      Hành Động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {posts.map((post) => (
                    <tr
                      key={post.id}
                      className="group hover:bg-slate-50 transition-colors"
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#C72D6B] bg-white border-slate-300 rounded focus:ring-[#C72D6B]"
                        />
                      </td>

                      {/* Cột 1: Thông tin bài viết */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                            <img
                              src={post.thumbnail}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="max-w-xs">
                            <Link
                              href={`/cms/news/${post.id}/edit`}
                              className="font-bold text-slate-900 text-sm hover:text-[#C72D6B] line-clamp-1 transition-colors"
                            >
                              {post.title}
                            </Link>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {post.publishedAt}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Cột 2: Danh mục */}
                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-600 border border-slate-200">
                          {post.category}
                        </span>
                      </td>

                      {/* Cột 3: Tác giả */}
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <img
                            src={post.authorAvatar}
                            alt={post.author}
                            className="w-6 h-6 rounded-full border border-slate-200"
                          />
                          <span className="text-sm text-slate-700">
                            {post.author}
                          </span>
                        </div>
                      </td>

                      {/* Cột 4: Lượt xem */}
                      <td className="p-4 text-sm font-bold text-slate-700 tabular-nums">
                        {post.views}
                      </td>

                      {/* Cột 5: Trạng thái */}
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            post.statusColor === "green"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : post.statusColor === "gray"
                                ? "bg-slate-100 text-slate-700 border-slate-200"
                                : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 mr-1.5 rounded-full ${
                              post.statusColor === "green"
                                ? "bg-green-500"
                                : post.statusColor === "gray"
                                  ? "bg-slate-500"
                                  : "bg-red-500"
                            }`}
                          ></span>
                          {post.statusText}
                        </span>
                      </td>

                      {/* Cột 6: Hành động */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="p-1.5 text-slate-400 hover:text-[#C72D6B] hover:bg-pink-50 rounded-md transition-colors"
                            title="Xem"
                          >
                            <Visibility fontSize="small" />
                          </button>
                          <Link
                            href={`/cms/news/${post.id}/edit`}
                            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                            title="Sửa"
                          >
                            <Edit fontSize="small" />
                          </Link>
                          <button
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            title="Xóa"
                          >
                            <Delete fontSize="small" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                Hiển thị <span className="font-bold text-slate-900">1</span> đến{" "}
                <span className="font-bold text-slate-900">5</span> trong tổng
                số <span className="font-bold text-slate-900">128</span> bài
                viết
              </p>
              <div className="flex items-center gap-1">
                <button
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled
                >
                  <ChevronLeft fontSize="small" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-[#C72D6B] text-white text-sm font-bold flex items-center justify-center shadow-sm shadow-pink-200">
                  1
                </button>
                <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium flex items-center justify-center transition-colors">
                  2
                </button>
                <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium flex items-center justify-center transition-colors">
                  3
                </button>
                <span className="text-slate-400 px-1">...</span>
                <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium flex items-center justify-center transition-colors">
                  12
                </button>
                <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
                  <ChevronRight fontSize="small" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
