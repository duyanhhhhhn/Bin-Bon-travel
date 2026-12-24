/* eslint-disable @next/next/no-img-element */
import { Favorite, Star, AccessTime } from "@mui/icons-material";
import Link from "next/link";

export default function ExploreDestinations() {
  const tours = [
    {
      name: "Tour Xe Jeep Bàu Trắng",
      location: "Mũi Né, Bình Thuận",
      price: "550.000",
      duration: "4 tiếng",
      rating: 4.9,
      img: "/service/doi-cat.png",
      tag: "Phổ biến",
    },
    {
      name: "Khám Phá Cù Lao Câu",
      location: "Tuy Phong, Bình Thuận",
      price: "1.200.000",
      duration: "1 ngày",
      rating: 4.8,
      img: "/service/lang-chai.png",
      tag: "Mới",
    },
    {
      name: "Trải Nghiệm Làng Chài",
      location: "Mũi Né, Phan Thiết",
      price: "400.000",
      duration: "3 tiếng",
      rating: 4.7,
      img: "/service/suoi-tien.png",
      tag: "Văn hóa",
    },
    {
      name: "Tour Núi Tà Cú & Hải Đăng",
      location: "Hàm Thuận Nam",
      price: "850.000",
      duration: "6 tiếng",
      rating: 4.8,
      img: "/service/doi-ngu.png",
      tag: "Thiên nhiên",
    },
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white">
      {/* Heading */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <h2 className="text-4xl md:text-5xl font-bold text-text-main max-w-lg leading-tight">
          Khám phá hành trình
          <br />
          <span className="Text-3xl text-[#D83875]  italic">
            Tổng hợp các tour nổi bật
          </span>
        </h2>
        <div className="max-w-md">
          <p className="text-text-muted text-sm leading-relaxed">
            Hơn 50+ tour du lịch độc đáo từ Mũi Né, Phan Thiết đến các vùng lân
            cận. Khám phá vẻ đẹp văn hóa, thiên nhiên và ẩm thực cùng{" "}
            <span className="font-bold text-text-main">Bin Bon Travels</span>.
            Đặt tour ngay hôm nay!
          </p>
        </div>
      </div>

      {/* Filter - Đổi thành các loại hình Tour */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          <button className="px-6 py-2.5 bg-[#D83875] text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all">
            Tour Nổi Bật
          </button>
        </div>
      </div>

      {/* Tour Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {tours.map((tour, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/5] md:aspect-square mb-4">
              <img
                src={tour.img}
                alt={tour.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Nút yêu thích */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors z-10">
                <Favorite className="text-white text-lg block" />
              </div>
              {/* Tag nhỏ trên ảnh */}
              <div className="absolute top-4 left-4 bg-[#D83875]/90 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                {tour.tag}
              </div>
            </div>

            <div className="flex justify-between items-start mb-1">
              <h3
                className="font-bold text-lg text-text-main line-clamp-1"
                title={tour.name}
              >
                {tour.name}
              </h3>
              <div className="flex items-center gap-1 text-sm font-bold whitespace-nowrap">
                <Star className="text-orange-400 text-sm" /> {tour.rating}
              </div>
            </div>

            <p className="text-text-muted text-sm mb-3 flex items-center gap-1">
              {tour.location}
            </p>

            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              {/* Thời lượng thay vì ngày check-in */}
              <div className="flex items-center gap-1 text-xs text-text-muted font-medium bg-gray-50 px-2 py-1 rounded-md">
                <AccessTime style={{ fontSize: 14 }} />
                {tour.duration}
              </div>

              {/* Giá tiền */}
              <span className="text-lg font-bold text-text-main">
                {tour.price}đ
                <span className="text-xs font-normal text-text-muted ml-1">
                  /khách
                </span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* View All */}
      <div className="flex justify-center">
        <Link
          href="/tour-du-lich"
          className="px-8 py-3 bg-white border border-gray-200 rounded-full font-bold text-sm text-text-main hover:bg-gray-50 hover:shadow-lg transition-all"
        >
          Xem tất cả Tour
        </Link>
      </div>
    </div>
  );
}
