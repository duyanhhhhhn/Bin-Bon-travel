/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";
import {
  ArrowForward,
  CalendarToday,
} from "@mui/icons-material";

interface Article {
  id: number;
  category: string;
  image: string;
  date: string;
    title: string;
    slug: string;
  excerpt: string;
}

const articles: Article[] = [
  {
    id: 1,
    category: "Phiêu Lưu",
    slug: "10-vien-ngoc-an-tai-tokyo-ban-khong-tim-thay-trong-sach-huong-dan",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDgxq483VTJbhCYNQ70EMDlUdWVfPJwEgaY2_VkLjTQepkgZ5c3z-OFuxPRlaFzttcK2Um3CYGVwhrKRjfH30qiEnUO2ly6cAg4I5VEJrAB-Gxooh8BzSWxr2ZrMI1q98sEyMblXd3XYkTk4vysIyivNhWxl5kA3imd8DcyBcheiTLCEbGsZrP-EQ-o_p-NNTWJBPNbW4dkEd8WpthbXwC0MRu2W6xclCUD95knV9iVZtE7kYwbp2b-yIiNKtiyoec0hQWUIr_xiho",
    date: "24 Th10, 2023",
    title: "10 Viên Ngọc Ẩn Tại Tokyo Bạn Không Tìm Thấy Trong Sách Hướng Dẫn",
    excerpt:
      "Từ những quán bar jazz nhỏ xíu ở Shinjuku đến những ngôi đền yên tĩnh ở Yanaka, hãy khám phá khía cạnh của Tokyo mà hầu hết du khách đều bỏ lỡ.",
  },
  {
    id: 2,
    category: "Mẹo Tiết Kiệm",
    slug: "cach-dong-goi-hanh-ly-gom-nhe-cho-2-tuan-o-chau-au",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAz7Fer3R1lppNDbwlAx6FEcPRY4FH4fSb9jxl_5Rsqgims5FigedUNdUlBSEmx_uuzb8dVXB-ZyYQCOvLeZSCuRFXUmy9LR_dA21uL_z6CAHua7lu52LxsBMrSF5Ed-HUashFqLTWx4rMK2kjwxlLPg2lzgYArU5iFxnevc3nVczb4_T0b3sGIKTiuLhNHXgL8U2oCY8l8T0kDsTuW3glDRdRHhPFfKH-9ffhTlOwUBTw3YHorUJeU2U-g_4--XyrN9HjKkYNgK-M",
    date: "20 Th10, 2023",
    title: "Cách Đóng Gói Hành Lý Gọn Nhẹ Cho 2 Tuần Ở Châu Âu",
    excerpt:
      "Nắm vững nghệ thuật hành lý xách tay. Chúng tôi phân tích chiến lược tủ quần áo tối giản giúp bạn tiết kiệm phí hành lý và tránh đau lưng.",
  },
  {
    id: 3,
    category: "Ẩm Thực",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCPyFTT4QxmKyFP2XemLuntORbic41sewu1t0gr4B8DDTQLhCE0w19HSMa7S76yURofTLXT1bpbvsxIe9eDpVebI7PIJBa1rgh3Fe6VA-nyijK3qmQfE6Auk4nh6elo0j91bqV4uB36fAX31yhag8pfV2R4y9g0WEoCnDnSpQDLF7qL7mdmTT66EfyROmcf_Z3ZY_jO7PXeGL5X50IcTmaYJXSeqavdEqN_h_vaVTXwrKRZXrD4ng_YYGNojON-paM4bxgAuH68WCI",
    date: "18 Th10, 2023",
    title: "Ẩm Thực Đường Phố Ngon Nhất Mexico City: Bản Đồ Cho Người Sành Ăn",
    slug: "10-vien-ngoc-an-tai-tokyo-ban-khong-tim-thay-trong-sach-huong-dan",

    excerpt:
      "Tacos al pastor, elotes và churros. Đây chính xác là nơi để ăn như người bản địa ở CDMX mà không lo 'cháy túi'.",
  },
  {
    id: 4,
    slug: "10-vien-ngoc-an-tai-tokyo-ban-khong-tim-thay-trong-sach-huong-dan",
    category: "Gia Đình",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAz39oe8w6P3kj_lcGF2WqIfdd5jWe1sSpt4Qe9lHOzvL49gKWMH_iHLaABXnlkhnX5R9wlKRiTgFchPxlgW1O1H7saEUTA8ChrdPPMMgFlRV7eiwMcEBEjVAytnv7Xr8CKXvqUWEXRk-tTVY43JXzwCgxq-7bpnBfO03km_RLeugnWrC8Rsgy0ZbsmHla9pdQcttNDTGKBflFPNT9187s7UW2H_vhtHNDuOLJadhCKc5w3zMah_nV4LyN4TA84aRV7rI7JIaHCKsY",
    date: "15 Th10, 2023",
    title: "Du Lịch Cùng Trẻ Nhỏ: Cẩm Nang Sinh Tồn Tối Thượng",
    excerpt:
      "Đừng để nỗi sợ cơn giận dỗi ngăn cản bạn. Những mẹo thực tế cho các chuyến bay, giấc ngủ ngắn và đồ ăn nhẹ giúp cả nhà đều vui vẻ.",
  },
  {
    slug: "10-vien-ngoc-an-tai-tokyo-ban-khong-tim-thay-trong-sach-huong-dan",
    id: 5,
    category: "Du Lịch Một Mình",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4Rq23CN4CKE5Nf6_iPvF1HW6o1cT3pyNGrz4rDOMHiTaGMSVMZy2jNNr1iNIsdP6P4O1X6_Vvbc4OW2W_TmD_WCKRpNu0M-3t_74uDvCwShuBEwRU2uL7IX6zxvZtvT2qpd32plcHQRjv4oYg0dd-taVvHIeiMfAosSUNGWQKG8he3sv5Wn7uWwpG6ulP7fPTUC4Z40z4TOqvecGOts0MW20IlxWZLtXvr9Hc4cNVs4VPP2--H_xS4T103NjbTBzKeOnJTpbSV04",
    date: "12 Th10, 2023",
    title: "Mẹo An Toàn Cho Người Lần Đầu Du Lịch Một Mình",
    excerpt:
      "Bạn đang nghĩ đến chuyến đi độc hành đầu tiên? Đây là những kiểm tra an toàn thiết yếu và các ứng dụng bạn cần trước khi lên đường.",
  },
  {
    id: 6,
    slug: "10-vien-ngoc-an-tai-tokyo-ban-khong-tim-thay-trong-sach-huong-dan",
    category: "Mẹo Tiết Kiệm",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB3Sq-2wPok3VWap5WQ5UkBtHeNlQHFq8osMbD0iz21Y2NIS0DFmCNKbNUHmqcNJBeO_O0gMHb-cL8U7sB4tVNl3O-DSSFAd9XH6pFlgs5LWSbthERJt95_AKJUVv9B7sXE0fQWD9FPAZPhaYz0TVKMkmL-Fql_xZqWmhkiGpPESrNGKGlWbuzxfymtBbLA5iYyLWNygk_GnC7mINjbOkpURfuu8f8gvHRmxSBaXU3AmcxyKho3avC9P3WwPILqhP5wjAwu5ZT-eiA",
    date: "10 Th10, 2023",
    title: "Du Lịch Tàu Hỏa Châu Âu 101: Vé Lẻ hay Thẻ Thông Hành?",
    excerpt:
      "Nên mua Eurail pass hay vé từng chặng? Chúng tôi tính toán chi tiết để giúp bạn quyết định cách rẻ nhất để khám phá Châu Âu.",
  },
];

const categories = [
  "Tất Cả",
  "Phiêu Lưu",
  "Ẩm Thực",
  "Mẹo Tiết Kiệm",
  "Gia Đình",
];

export default function TinTucPage() {
  const [activeCategory, setActiveCategory] = useState("Tất Cả");

  return (
    <div className="min-h-screen bg-[#FDF8FA] font-sans text-slate-900">
      <main className="w-full max-w-[1440px] mx-auto px-4 md:px-10 py-8 flex flex-col gap-10">
        {/* --- Hero Section: Bài Viết Nổi Bật --- */}
        <section className="w-full">
          <div className="grid lg:grid-cols-2 gap-8 items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            {/* Nội dung Text */}
            <div className="order-2 lg:order-1 flex flex-col gap-6 items-start">
              <div className="inline-flex px-3 py-1 rounded-full bg-[#C72D6B]/10 text-[#A7245B] text-xs font-bold uppercase tracking-wide">
                Bài Viết Nổi Bật
              </div>
              <h1 className="text-3xl md:text-5xl font-black leading-[1.1] tracking-tight text-slate-900">
                Cẩm Nang Du Lịch Bali Toàn Tập Cho Gia Đình
              </h1>
              <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-xl">
                Khám phá những địa điểm tốt nhất cho trẻ em, những bãi biển ẩn
                mình và các biệt thự thân thiện với gia đình trong hướng dẫn chi
                tiết của chúng tôi về hòn đảo nổi tiếng nhất Indonesia.
              </p>
              <div className="flex flex-wrap gap-4 items-center pt-2">
                <a href="/tin-tuc/10-vien-ngoc-an-tai-tokyo-ban-khong-tim-thay-trong-sach-huong-dan" className="h-12 px-6 rounded-lg bg-[#C72D6B] text-[#2E1422] font-bold text-base hover:shadow-lg hover:shadow-[#C72D6B]/20 transition-all flex items-center gap-2 group">
                  Đọc Tiếp
                  <ArrowForward className="transition-transform group-hover:translate-x-1 text-lg" />
                </a>
                <span className="text-sm text-slate-400 font-medium">
                  Đọc 5 phút
                </span>
              </div>
            </div>

            {/* Hình ảnh Hero */}
            <div className="order-1 lg:order-2 w-full aspect-video lg:aspect-square lg:h-[400px] rounded-xl overflow-hidden shadow-lg relative group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxXk86wHpKavFuNfWS_RGvG69RhQXs96k2bxEIjKvthmLhn-TkM6gXianECoQAryXiPUxuagpgKsB4zL_QbnT88cslKcAxJGzwA-AQqMU0dahKNLffFESroEMN1zChWsERueEySj2ifAWY27XZACG7nX2aGO1VpNGCasWOHfWrR5r9OrPGwv7guPwMbxqjz4iOlS-4m5zfYpld6uQZnOJK3CIrpqTbsrcolw-4WesHetvQePLiPdAhwzDWbf0HbEHHeX7kS1Z7LtE"
                alt="Gia đình đi dạo trên bãi biển Bali"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </section>
       

        {/* --- Filters & Sort --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <h3 className="text-slate-900 text-xl font-bold">
            Bài Viết Mới Nhất
          </h3>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap h-9 px-4 rounded-lg text-sm font-bold transition-colors ${
                  activeCategory === cat
                    ? "bg-[#C72D6B] text-[#2E1422] shadow-sm"
                    : "bg-white border border-gray-200 text-slate-600 hover:bg-gray-50 font-medium"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* --- Article Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
            >
              {/* Ảnh bài viết */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur text-[#A7245B] px-2.5 py-1 rounded-md text-xs font-bold shadow-sm uppercase tracking-wider">
                  {article.category}
                </div>
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Nội dung bài viết */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                  <CalendarToday style={{ fontSize: 14 }} /> {article.date}
                </div>
                <h3 className="text-slate-900 text-xl font-bold leading-tight group-hover:text-[#A7245B] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-4">
                  <a href={`/tin-tuc/${article.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-[#A7245B] group-hover:gap-2 transition-all">
                    Đọc Bài Viết <ArrowForward style={{ fontSize: 16 }} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* --- Pagination --- */}
        <div className="flex items-center justify-center pt-8 pb-12">
          {/* Sử dụng Tailwind custom pagination thay vì MUI Pagination để khớp style gốc */}
          <div className="flex items-center gap-2">
            <button className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 transition-colors disabled:opacity-50">
              <span className="material-symbols-outlined text-slate-900 text-lg font-bold">
                &lt;
              </span>
            </button>

            <button className="flex size-10 items-center justify-center rounded-full bg-[#C72D6B] text-[#2E1422] text-sm font-bold shadow-md shadow-[#C72D6B]/30">
              1
            </button>
            <button className="flex size-10 items-center justify-center rounded-full text-slate-600 hover:bg-gray-100 text-sm font-medium transition-colors">
              2
            </button>
            <button className="flex size-10 items-center justify-center rounded-full text-slate-600 hover:bg-gray-100 text-sm font-medium transition-colors">
              3
            </button>
            <span className="flex size-10 items-center justify-center text-slate-400 text-sm font-medium">
              ...
            </span>
            <button className="flex size-10 items-center justify-center rounded-full text-slate-600 hover:bg-gray-100 text-sm font-medium transition-colors">
              12
            </button>

            <button className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
              <span className="material-symbols-outlined text-slate-900 text-lg font-bold">
                &gt;
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
