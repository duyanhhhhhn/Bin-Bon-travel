/* eslint-disable @next/next/no-img-element */
import { Tour } from "@/app/(app)/tour-du-lich/page";
import {
  Favorite,
  Star,
  People,
  CalendarMonth,
} from "@mui/icons-material";



export default function TourCard({ tour }: { tour: Tour }) {
    
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
      {/* Hình ảnh */}
      <a href={`/tour-du-lich/${tour.slug}`} className="relative h-56 w-full overflow-hidden rounded-t-2xl">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Nhãn (Badges) */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
          {tour.isEco && (
            <span className="bg-green-50/90 backdrop-blur-sm text-green-700 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> Du
              lịch xanh
            </span>
          )}
          {tour.badge && (
            <span
              className={`text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm ${
                tour.badgeColor || "bg-white text-slate-800"
              }`}
            >
              {tour.badge}
            </span>
          )}
        </div>

        {/* Chỗ còn lại */}
        {tour.spotsLeft && (
          <span className="absolute bottom-4 right-4 bg-orange-100 text-orange-700 text-[10px] font-extrabold uppercase px-2 py-1 rounded border border-orange-200">
            Còn {tour.spotsLeft} chỗ
          </span>
        )}

        {/* Nút Yêu thích */}
        <button className="absolute top-4 right-4 bg-white/50 hover:bg-white backdrop-blur-sm p-2 rounded-full transition-colors text-slate-700 hover:text-red-500">
          <Favorite fontSize="small" />
        </button>
      </a>

      {/* Nội dung */}
      <div className="p-5 flex flex-col flex-1">
        {/* Đánh giá & Địa điểm */}
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-1">
            <Star className="text-amber-400" fontSize="small" />
            <span className="text-sm font-bold text-slate-900">
              {tour.rating}
            </span>
            <span className="text-xs text-slate-400">({tour.reviews})</span>
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {tour.location}
          </span>
        </div>

        {/* Tiêu đề */}
        <h3 className="text-lg font-bold text-slate-900 mb-4 line-clamp-2 leading-tight">
          {tour.title}
        </h3>

        {/* Thông tin phụ */}
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-2 text-slate-500">
            <CalendarMonth fontSize="small" className="text-slate-400" />
            <span className="text-xs font-medium">{tour.days} Ngày</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <People fontSize="small" className="text-slate-400" />
            <span className="text-xs font-medium">Tối đa {tour.maxPeople}</span>
          </div>
        </div>

        {/* Footer: Giá & Nút */}
        <div className="mt-auto flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            {tour.oldPrice && (
              <span className="text-xs text-slate-400 line-through block mb-0.5">
                {tour.oldPrice.toLocaleString("vi-VN")}đ
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-xs text-slate-400 font-medium">TỪ</span>
              <span
                className={`text-lg font-bold ${
                  tour.oldPrice ? "text-red-500" : "text-slate-900"
                }`}
              >
                {tour.price.toLocaleString("vi-VN")}đ
              </span>
            </div>
          </div>
          <button className="bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-bold py-2 px-4 rounded-lg transition-colors">
            Xem Chi Tiết
          </button>
        </div>
      </div>
    </div>
  );
}