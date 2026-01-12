/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  Favorite,
  Star,
  People,
  AccessTime, // Dùng icon này hợp hơn CalendarMonth cho thời lượng (3N2Đ)
  Place,
} from "@mui/icons-material";

// Định nghĩa Interface nếu chưa có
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

export default function TourCard({ tour }: { tour: Tour }) {
  // Format tiền tệ Việt Nam
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      
      {/* 1. IMAGE SECTION */}
      <Link href={`/tour-du-lich/${tour.slug}`} className="relative aspect-[4/3] w-full overflow-hidden block">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Lớp phủ gradient nhẹ ở dưới để text dễ đọc nếu cần (optional) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

        {/* Badges (Góc trái trên) */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 items-start z-10">
          {tour.isEco && (
            <span className="bg-green-500/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
              🌱 Eco Tour
            </span>
          )}
          {tour.badge && (
            <span
              className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm uppercase tracking-wide ${
                tour.badgeColor || "bg-white text-slate-800"
              }`}
            >
              {tour.badge}
            </span>
          )}
        </div>

        {/* Love Button (Góc phải trên) */}
        <button className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/80 hover:bg-white backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 transition-all shadow-sm z-10">
          <Favorite fontSize="small" className="text-[18px]" />
        </button>

        {/* Spots Left (Góc phải dưới) */}
        {tour.spotsLeft && tour.spotsLeft <= 5 && (
          <div className="absolute bottom-3 right-3">
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-md animate-pulse">
              Còn {tour.spotsLeft} chỗ
            </span>
          </div>
        )}
      </Link>

      {/* 2. CONTENT SECTION */}
      <div className="flex flex-col flex-1 p-4">
        
        {/* Location & Rating */}
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold uppercase tracking-wider">
            <Place className="text-primary text-[14px]" />
            {tour.location}
          </div>
          <div className="flex items-center gap-1">
            <Star className="text-amber-400 text-[16px]" />
            <span className="text-sm font-bold text-slate-900">{tour.rating}</span>
            <span className="text-xs text-slate-400">({tour.reviews})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-slate-900 mb-3 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
          <Link href={`/tour-du-lich/${tour.slug}`}>
            {tour.title}
          </Link>
        </h3>

        {/* Meta Info (Duration & People) */}
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-500">
            <AccessTime className="text-slate-400 text-[16px]" />
            <span className="text-xs font-medium">{tour.days} Ngày</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <People className="text-slate-400 text-[16px]" />
            <span className="text-xs font-medium">Max {tour.maxPeople}</span>
          </div>
        </div>

        {/* Footer: Price & CTA */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            {tour.oldPrice && (
              <span className="text-xs text-slate-400 line-through font-medium">
                {formatCurrency(tour.oldPrice)}
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-xs text-slate-500 font-medium">Từ</span>
              <span className="text-lg font-extrabold text-primary">
                {formatCurrency(tour.price)}
              </span>
            </div>
          </div>
          
          <Link 
            href={`/tour-du-lich/${tour.slug}`}
            className="bg-slate-50 hover:bg-primary hover:text-white text-slate-900 text-xs font-bold py-2.5 px-4 rounded-lg transition-all duration-300"
          >
            Chi Tiết
          </Link>
        </div>
      </div>
    </div>
  );
}