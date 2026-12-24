"use client";
import { Star, FormatQuote, Verified } from "@mui/icons-material";
import { Avatar } from "@mui/material";

const reviews = [
  {
    id: 1,
    name: "Chị Minh Anh",
    location: "Du khách từ Hà Nội",

    rating: 5,
    date: "20/12/2024",
    content:
      "Gia đình mình thuê xe 7 chỗ đi Mũi Né 3 ngày 2 đêm. Xe mới, sạch sẽ, máy lạnh mát rượi. Bác tài rất nhiệt tình, giới thiệu nhiều quán ăn ngon rẻ mà không bị chặt chém. Sẽ ủng hộ Bin Bon Travels lần sau!",
  },
  {
    id: 2,
    name: "Anh Tuấn Kiệt",
    location: "Du khách từ TP.HCM",

    rating: 5,
    date: "15/12/2024",
    content:
      "Dịch vụ Tour xe Jeep rất tuyệt vời! Các bạn chụp hình siêu có tâm, hướng dẫn tạo dáng nhiệt tình. Xe màu hồng lên hình rất đẹp. Giá cả mình thấy hợp lý so với chất lượng phục vụ.",
  },
  {
    id: 3,
    name: "Ms. Sarah Jenkins",
    location: "Du khách Quốc tế",

    rating: 5,
    date: "10/12/2024",
    content:
      "Great experience with the private car service from Saigon to Mui Ne. The driver arrived on time, drove safely, and the limousine was very comfortable. Highly recommended for international tourists.",
  },
];

export default function Feedback() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- HEADING --- */}
        <div className="text-center mb-16">
          <span className="text-[#A7245B] font-bold tracking-wider uppercase text-sm mb-2 block">
            Phản hồi thực tế
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Khách Hàng Nói Gì Về Chúng Tôi?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Sự hài lòng của Quý khách là động lực để Bin Bon Travels không ngừng
            nâng cao chất lượng dịch vụ mỗi ngày.
          </p>
        </div>

        {/* --- REVIEWS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-gray-50 rounded-2xl p-8 relative hover:-translate-y-2 transition-transform duration-300 group border border-gray-100"
            >
              {/* Icon trích dẫn trang trí nền */}
              <FormatQuote
                className="absolute top-4 right-4 text-gray-200 text-6xl opacity-50 rotate-180"
                style={{ fontSize: "4rem" }}
              />

              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 text-lg" />
                ))}
              </div>

              {/* Nội dung Review */}
              <p className="text-gray-600 italic mb-6 leading-relaxed relative z-10">
                &quot;{review.content}&quot;
              </p>

              {/* Thông tin khách hàng */}
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-200">
                <Avatar />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1">
                    {review.name}
                    <Verified
                      className="text-[#A7245B]"
                      style={{ fontSize: 14 }}
                    />
                  </h4>
                  <p className="text-xs text-gray-500">{review.location}</p>
                </div>
                <span className="ml-auto text-xs text-gray-400 font-medium bg-white px-2 py-1 rounded-full border border-gray-100">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
