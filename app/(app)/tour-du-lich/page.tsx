"use client";

import {
  KeyboardArrowDown,
  ArrowForward,
} from "@mui/icons-material";
import SidebarFilter from "@/components/tours/SideBarFilter";
import TourCard from "@/components/tours/TourCard";


export interface Tour {
  id: number;
  image: string;
  badge?: string;
  badgeColor?: string;
  isEco?: boolean;
  location: string;
  title: string;
  rating: number;
  reviews: number;
  days: number;
  maxPeople: number;
  price: number;
  oldPrice?: number;
    isTrending?: boolean;
    slug?: string;
  spotsLeft?: number;
}
const tours: Tour[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
        isEco: true,
    slug: "bali-tu-tuc-den-co-ruong-bac-tang",
    location: "BALI",
    title: "Bali Tự Túc: Đền Cổ & Ruộng Bậc Thang",
    rating: 4.9,
    reviews: 128,
    days: 4,
    maxPeople: 12,
    price: 8990000,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
      badge: "Bán Chạy",
    slug: "khap-phat-nhat-ban-osaka-den-tokyo",
    badgeColor: "bg-orange-100 text-orange-700",
    location: "NHẬT BẢN",
    title: "Khám Phá Nhật Bản: Osaka đến Tokyo",
    rating: 4.8,
    reviews: 84,
    days: 6,
    maxPeople: 16,
    price: 21900000,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop",
    badge: "Giảm 15%",
    slug: "tour-dao-phuket-krabi-thien-duong",
    badgeColor: "bg-red-500 text-white",
    location: "THÁI LAN",
    title: "Tour Đảo: Phuket & Krabi Thiên Đường",
    rating: 4.7,
    reviews: 203,
    days: 5,
    maxPeople: 10,
    price: 6350000,
    oldPrice: 7500000,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop",
    slug: "tokyo-drift-trai-nghiem-van-hoa-hien-dai",
        location: "NHẬT BẢN",
    title: "Tokyo Drift: Trải Nghiệm Văn Hóa Hiện Đại",
    rating: 5.0,
    reviews: 45,
    days: 5,
    maxPeople: 8,
    price: 14500000,
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop",
    slug: "tay-bac-sapa-lua-chin",
    badge: "Xu Hướng",
    badgeColor: "bg-pink-500 text-white",
    location: "VIỆT NAM",
    title: "Tây Bắc: Sapa Mùa Lúa Chín",
    rating: 4.6,
    reviews: 92,
    days: 3,
    maxPeople: 10,
    price: 4200000,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1504280501179-130f1d198f3b?q=80&w=800&auto=format&fit=crop",
    slug: "du-thuyen-halong-5-sao-cao-cap",
    spotsLeft: 2,
    location: "VIỆT NAM",
    title: "Du Thuyền Hạ Long 5 Sao Cao Cấp",
    rating: 4.9,
    reviews: 310,
    days: 2,
    maxPeople: 40,
    price: 3500000,
    },
]

export default function TourListingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-400 mb-2">
          Trang chủ / Tour /{" "}
          <span className="text-slate-900">Tất cả danh sách</span>
        </div>

        {/* Main Layout Grid */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Sidebar */}
          <SidebarFilter onApply={() => {}} />

          {/* Right Content */}
          <div className="flex-1">
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
                  Tìm chuyến đi tiếp theo
                </h1>
                <p className="text-slate-500">
                  Khám phá 42 tour du lịch hấp dẫn ngay bây giờ.
                </p>
              </div>
            </div>

            {/* Tours Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {tours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col items-center gap-6">
              <button className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-full text-sm font-bold text-slate-900 hover:bg-slate-50 shadow-sm">
                Xem Thêm Tour <KeyboardArrowDown />
              </button>

              <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-pink-500 text-white text-sm font-bold">
                  1
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 text-sm font-medium">
                  2
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 text-sm font-medium">
                  3
                </button>
                <span className="text-slate-400">...</span>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 text-sm font-medium">
                  8
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-900 hover:bg-slate-100">
                  <ArrowForward fontSize="small" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
