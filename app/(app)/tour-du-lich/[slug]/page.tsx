/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import {
  ChevronRight,
  ChevronLeft,
  AccessTime,
  DirectionsCar,
  Flag,
  ThumbUp,
  Share,
  Info,
  Call,
  Chat,
  PhoneInTalk,
  Send,
  FlightTakeoff,
  ArrowForward,
} from "@mui/icons-material";

// Dữ liệu giả lập cho hình ảnh (Bạn thay thế bằng link ảnh thật của bạn)
const images = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBG7CHoaixYoBorZL1axY5hl2zNXOOBWXwpnHtwUxutdCGPyh394sX9iURlZYhstgt3cSk1FYjtZG5txA9ZBZL0l7AYAUdjideCYFhTzgZe3xcRGQEzQklrIT9Ymx3XpLuuEJFLPBKn7AOd1T2trd89046YvB7H8YVbVH1KewCoVDs7INOhiIvQVq5zO5NACsr7XY1U8Ab6R1MJeGqCP7iear9UVMlZSUVwISYNbOdhoNdHA1G5ZbFbL7Lnu4xSm-lmgQ-YG9B7QiU",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAjTvgQtyCmVI8U5uaP9pZnXuvvnJzkWKfjiNJ5SgAWo7w93qH9J-B9XuTUr2EH4sg634747EEYTQiX3l08rnnXmd-2HOAp62yb4Phgo7QErnLEqNBHqHcLJ6Ra-X6Llm2mi-HS96JHL4n-kkNMVgxyMPTQ6CASv_fspdnDPb4CM3JWxi-1PECYb32dH9f0BG8PTn04dgc_NEQ4dMUcot4wnI-3ZVOgqzUKigu0la7HidkvK7A2_4dTu1ek6E4L3OJG8ty7y-Vtlag",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAHK_qqiJz7iLgxLbHE0ZYngpgwkS6YPLCMonEhkfeCno-7gTIbZdooLt7Ez-BJnUNiJnAKa-C2FYT25bG74A8UNOS87wzeakGX5r_9v-6R52xyiAlkb8K_tMy5I9vLme_4pTrAPf3DGt5VPBm7v5hWgar5iUPz30dbUyG0F-l0tZ0pop_fI4M0BADOk_5xOnJAv3MzRdpwALNuD_NdmtX9nWibeQ-WqBVut_TTlIsIH4-llXFuZ9G5AqWmCPwhv1sqkyLkO09FErc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBoSDA8asRN0se2OjjGqGOqJriXXLL0lL8YsfCK8DJ-_-VfmpmqDwQm0_Uj06KI4QsOYFA2i9x7wSlnTBpB5YNalhU6UhAsJAZo-0kUgj5OOkpuviXPSjubeEJK_CzNMWiYC5kI8-4bZDW4ZE5WvKBPICSnX2k9kIMPbmmHO5tfvq39k9biPbdpLHQ0waW9pKfms4fUVvytocmDaE8jwq9yOzyljCJvp0Vrgz4hQHH7sfj1PQtYiFQvp9ZYHsWM5gqHW8xFXafktZ4",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBQb9AamNGZ_nD3pBRlMLFsIivrDhJOGy9wFKV1HyoU8UCroT-zTy1ZU9hja-EAvVv5fmB7BdaE_AkYdCccZIuoS2UtbWctwrOMVTataUvL4Zw4IPmUPET83X5rpDhVfDYMy8_Gw37QGNyuCoeGv5cBMdx-b5de7gh29D6EnM5OWS1o8VDA0YKlEMuPuY5aAftlXIGTrV7VRpQUMB6VhoAlGSD1QNFcX8PXni95ZzOFtBjP61s-hIrsM6bTawF0QBJozho2PXgFqxg",
];

export default function TourDetail() {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="bg-[#f6f7f8] font-sans text-[#111618] min-h-screen flex flex-col antialiased selection:bg-[#13a4ec]/30">
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#617c89] mb-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <a className="hover:text-[#13a4ec] transition-colors" href="#">
            Trang chủ
          </a>
          <ChevronRight fontSize="small" />
          <a className="hover:text-[#13a4ec] transition-colors" href="#">
            Tour Trong Ngày
          </a>
          <ChevronRight fontSize="small" />
          <span className="font-medium text-[#111618]">
            Tour Tà Cú - Bình Châu
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Header Info */}
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#13a4ec] mb-4">
                Tour Du Lịch Tà Cú - Bình Châu (Đưa Đón Trong Ngày)
              </h1>

              {/* Meta Data */}
              <div className="flex flex-wrap items-center gap-4 text-sm mb-6 border-b border-gray-200 pb-6">
                <div className="flex items-center gap-2 text-[#617c89]">
                  <AccessTime className="text-[#13a4ec]" fontSize="small" />
                  <span className="font-semibold">Thời gian:</span> 1 ngày
                </div>
                <div className="flex items-center gap-2 text-[#617c89]">
                  <DirectionsCar className="text-[#13a4ec]" fontSize="small" />
                  <span className="font-semibold">Khởi hành:</span> Mũi Né
                </div>
                <div className="flex items-center gap-2 text-[#617c89]">
                  <Flag className="text-[#13a4ec]" fontSize="small" />
                  <span className="font-semibold">Điểm đến:</span> Bình Châu
                </div>
                <div className="ml-auto">
                  <span className="text-2xl font-bold text-red-600">
                    1.700.000 VNĐ
                  </span>
                </div>
              </div>

              {/* Image Gallery */}
              <div className="space-y-2 mb-8">
                {/* Main Image */}
                <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden relative group">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${activeImage}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-lg font-bold">
                      Trải nghiệm suối khoáng nóng Bình Châu
                    </p>
                  </div>
                  {/* Navigation Buttons (Optional functionality) */}
                  <div className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full cursor-pointer transition">
                    <ChevronRight />
                  </div>
                  <div className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full cursor-pointer transition">
                    <ChevronLeft />
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-5 gap-2 h-20">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      onClick={() => setActiveImage(img)}
                      className={`rounded-lg overflow-hidden cursor-pointer transition ${
                        activeImage === img
                          ? "border-2 border-[#13a4ec]"
                          : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${img}')` }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <button className="bg-[#1877f2] hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium flex items-center gap-2 transition">
                  <ThumbUp fontSize="small" /> Thích 0
                </button>
                <button className="bg-[#1877f2] hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium flex items-center gap-2 transition">
                  <Share fontSize="small" /> Chia sẻ
                </button>
              </div>
            </div>

            {/* Tour Details Content */}
            <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-4 text-[#13a4ec]">
                <Info />
                <h2 className="text-xl font-bold uppercase">Chi tiết tour</h2>
              </div>
              <div className="prose max-w-none text-[#617c89]">
                <p className="mb-4">
                  <strong>Minh Hy Travels</strong> là đơn vị chuyên cung cấp
                  dịch vụ đưa đón bằng các loại xe hợp đồng có sức chở từ 4 đến
                  16 chỗ, tất cả đều là các dòng xe du lịch đời mới, hiện đại.
                  Chúng tôi cam kết mang đến sự Uy Tín và Giá Rẻ, với tài xế
                  thân thiện, nhiệt tình và kinh nghiệm lâu năm.
                </p>
                <p className="mb-6">
                  Đội ngũ lái xe của chúng tôi luôn sẵn sàng phục vụ quý khách
                  trên mọi nẻo đường, đảm bảo an toàn tuyệt đối và sự thoải mái
                  nhất cho chuyến đi của bạn.
                </p>

                {/* Price Table */}
                <h3 className="text-lg font-bold text-center text-[#13a4ec] mb-6 uppercase">
                  BẢNG GIÁ THUÊ XE
                </h3>
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-[#13a4ec] font-bold uppercase text-center">
                      <tr>
                        <th className="px-6 py-4 border-r border-gray-200">
                          Tên Xe
                        </th>
                        <th className="px-6 py-4 border-r border-gray-200">
                          Hình Ảnh
                        </th>
                        <th className="px-6 py-4">Giá Xe</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        {
                          name: "7 Chỗ",
                          price: "1.700.000 đ",
                          img: "/cars/xe7cho.jpg",
                        },
                        {
                          name: "Carnival",
                          price: "2.000.000 đ",
                          img: "/cars/xecanival.jpeg",
                        },
                        {
                          name: "16 Chỗ",
                          price: "2.200.000 đ",
                          img: "/cars/xe16c.jpg",
                        },
                        {
                          name: "Limousine",
                          price: "3.000.000 đ",
                          img: "/cars/xelimousin.jpg",
                        },
                      ].map((item, idx) => (
                        <tr
                          key={idx}
                          className="bg-white hover:bg-gray-50 transition"
                        >
                          <td className="px-6 py-4 font-bold text-center border-r border-gray-200">
                            {item.name}
                          </td>
                          <td className="px-6 py-4 border-r border-gray-200">
                            <div
                              className="w-48 h-28 mx-auto bg-contain bg-no-repeat bg-center"
                              style={{ backgroundImage: `url('${item.img}')` }}
                            ></div>
                          </td>
                          <td className="px-6 py-4 text-center font-bold">
                            {item.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-center text-red-500 italic mt-2 text-sm font-medium">
                  Đây là bảng giá kèm theo hợp đồng đã thống nhất giữa hai bên.
                </p>
              </div>
            </section>

            {/* Attractions */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-[#13a4ec] mb-4">
                Những điều hấp dẫn du lịch Tà Cú - Bình Châu
              </h2>
              <p className="text-[#617c89] leading-relaxed">
                Nhắc đến Phan Thiết người ta thường nghĩ ngay đến bãi biển đẹp
                nhất nhì Việt Nam cùng làng chài Mũi Né nhiều điều hấp dẫn du
                khách. Nhưng thật thiếu sót nếu như trong hành trình này bạn
                không ghé tới một điểm đến mà ở nơi đó bạn được hòa mình với
                thiên nhiên đất trời, khám phá cảnh sắc tuyệt đẹp của núi cao và
                biển cả. Điểm đến lý tưởng đó chính là núi Tà Cú...
              </p>
              <div className="rounded-xl overflow-hidden mt-6">
                <img
                  alt="Cảnh đẹp Tà Cú"
                  className="w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdX5Qq6gkPW4x8VekfucPX7dMln3ZVVERoVfO6eyB3loWD4unFfOAiCW4kxV6-PL-5H6tkUKfbrQ9SkFGAYSeX1ggWBRZ-T2uz1hq58Mu2XL991JqZIoGMs2B-Vlm1r5OrBDPMSPx_oo7Ct1J5EEvc5cou0jhAB4Wb2D-6af7qYHOs980EHItncDsbwtypkD1kNwhMIf4Cvz88qOmTQakdkO0AafPTyjFW8gec9II0vXFiPTpf-zdlHAcUzXt6isELlaJ7dhtLReA"
                />
              </div>
              <p className="text-[#617c89] leading-relaxed mt-4">
                Bình Châu là một xã thuộc huyện Xuyên Mộc, tỉnh Bà Rịa - Vũng
                Tàu. Được mệnh danh là &quot;thiên đường vạn năng&quot;, nơi đây hội tụ
                đầy đủ các yếu tố từ rừng nguyên sinh, bãi biển hoang sơ đến
                suối khoáng nóng tự nhiên vô cùng quý giá.
              </p>
            </section>

            {/* Benefits */}
            <section className="space-y-6 pt-6 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-[#13a4ec] mb-4">
                Vì sao nên lựa chọn dịch vụ thuê xe của Minh Hy Travels
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Tối ưu thời gian, tiết kiệm chi phí du lịch",
                    content:
                      "Hành trình di chuyển của bạn có nhiều điểm đến? Địa điểm cách xa các bến xe công cộng? Với dịch vụ thuê xe của Minh Hy Travels, chỉ cần đặt xe online, khách hàng hoàn toàn chủ động...",
                  },
                  {
                    title: "Chủ động, di chuyển dễ dàng trong các chuyến đi",
                    content:
                      "Không phụ thuộc tour chung, không phụ lộ trình di chuyển cố định, khách hàng có thể di chuyển đến bất cứ nơi đâu mong muốn...",
                  },
                  {
                    title: "Dịch vụ trọn gói, an toàn di chuyển",
                    content:
                      "Khi đặt dịch vụ thuê xe đón đưa của chúng tôi đã tính toán cụ thể các chi phí di chuyển và báo giá trọn gói. Hệ thống xe đảm bảo chất lượng, giấy tờ đầy đủ...",
                  },
                ].map((item, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg font-bold text-[#13a4ec] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#617c89] leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Contact Image Banner */}
              <div className="rounded-xl overflow-hidden mt-6 relative">
                <img
                  alt="Xe dịch vụ Minh Hy Travels"
                  className="w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAj-SjR9V4e8Tlc9oo6-XL6yEHnGhyuAA6E1J-cK178IPNyHifwvycybSaJz6vt0bqzplp2nsZAdQFCjDNP0v8P1-0KD0eIOLUj0q6gPapabD3BVZVL21NAAM89Vo1i3TkAtMKfcBk2-PEZQRPhz7t2QrnepG16qgYk-L3RPB9s3x5Lny0OKm5mSfz_mMkaVgU5zq_QGBx4AvYF_bdwEkc0KePGx54PA1Q18lbjNcSq5lhVYtxPueylW2td8pVkdm7YLchgSN1_1Uw"
                />
                <div className="absolute bottom-4 left-4 flex gap-3">
                  <div className="bg-blue-600 rounded-full p-2 text-white">
                    <Call />
                  </div>
                  <div className="bg-green-500 rounded-full p-2 text-white">
                    <Chat />
                  </div>
                  <div className="bg-purple-600 rounded-full p-2 text-white">
                    <PhoneInTalk />
                  </div>
                  <div className="bg-blue-400 rounded-full p-2 text-white">
                    <Send />
                  </div>
                </div>
                <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                  <div className="inline-block bg-black/50 backdrop-blur-sm text-white px-4 py-1 rounded-full text-sm font-bold">
                    0933 748 990 - hoanhbaonguyen@gmail.com
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Sidebar */}
          <div className="relative lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm sticky top-8">
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-lg font-bold text-[#111618] uppercase border-l-4 border-[#13a4ec] pl-3">
                  Tour Nổi Bật
                </h3>
              </div>
              <div className="p-4 space-y-6">
                <RelatedTourCard
                  title="Tour Du Lịch Tà Cú - Phan Thiết (Đưa Đón Nửa Ngày)"
                  location="Tà Cú"
                  duration="1/2 ngày"
                  price="900.000"
                  img="https://lh3.googleusercontent.com/aida-public/AB6AXuAv5ftGmVEawyeLm8UuuOm9hEexYtHPO8rna8Hpid806ni_HjyJZlhbAPNsU9s45jmoKOdbTFURnOsfnsaIwyc8Eh09KTYsc7mTdnkfo_trfC0GLGB_DpSofX4B5_QxCgaHRI309l17EE5GTDUA4S-70ltb1mqoZs3aTVUIfaxUBTqNQBAtpe09an7P6lW50ne0mzSuqTajbrdUsbc-w8FRYGW0DslJrDVriizRKZmgVUzVy3Tgs5YJUjLawmxaqEywnYMRAvlNM4s"
                />
                <RelatedTourCard
                  title="Tour Du Lịch Tà Cú - Kê Gà (Đưa Đón Trong Ngày)"
                  location="Bình Châu"
                  duration="1 ngày"
                  price="1.100.000"
                  img="https://lh3.googleusercontent.com/aida-public/AB6AXuAcTzl9YC10fBDm6R1w9hvZpTzm0ClpRe6eI2AxFbEvblrUNXhoZSjfWx-U7XKLxgOQAPuLn-jqLfsGMRdup2aH7GJ7dirJkLLdqWa8_wmaMFdQB-BuOwajBck9nuC9-aNNEhfHCIPajURqAdsfKYCHLmWUpLL05QJV2fV9ZQuYDTVJ3qCiyuS52HPot_CN9iIQgk0XmncTE4MdeZApxSdeKPr2qNw7uBVko4dIr5Y7LC12CDqqTuxvbiy2TfLOBz_XB_KGCQZjBv0"
                />
                <RelatedTourCard
                  title="Tour Du Lịch Kê Gà - Phan Thiết (Đưa Đón Nửa Ngày)"
                  location="Phan Thiết"
                  duration="1/2 ngày"
                  price="900.000"
                  img="https://lh3.googleusercontent.com/aida-public/AB6AXuCYVIdnP4uB_oUwdQSvZ97S8NQc7lnqrQs7Elt66x2ZgVJDcbKa20uCAoaKJaJoG7AzOL6UAUOQ3kZ2S1ZmOXQzzjFpqqEYaEeV_QgKuv3vdcqlyrxnAS4yg3Ef21Uv3fiVCztl7npT5TQpmhzzl-LQkkTwTiQLLrDNoK-UeBPIu8HYTAEYjTJIJ_RLginLYpsL-HebaC7vvqI7kMYr1zNynlsfCQRereoJ65m7l5QuKMGt0xTxjWOGjbMihSC5diEHcDjKqA4dLLk"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Sub-component for Sidebar Items
function RelatedTourCard({
  title,
  location,
  duration,
  price,
  img,
}: {
  title: string;
  location: string;
  duration: string;
  price: string;
  img: string;
}) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all">
      <div className="aspect-video relative overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundImage: `url('${img}')` }}
        ></div>
        <div className="absolute top-2 left-2 bg-[#13a4ec] text-white text-[10px] font-bold px-2 py-1 rounded">
          {location}
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-bold text-[#111618] mb-2 line-clamp-2 group-hover:text-[#13a4ec] transition-colors text-sm">
          {title}
        </h4>
        <div className="flex justify-between items-center text-xs text-[#617c89] mb-2">
          <span className="flex items-center gap-1">
            <AccessTime style={{ fontSize: 14 }} /> {duration}
          </span>
          <span className="flex items-center gap-1">
            <FlightTakeoff style={{ fontSize: 14 }} /> Mũi Né
          </span>
        </div>
        <div className="text-red-600 font-bold text-lg mb-3">
          {price}
          <span className="text-xs align-top">VND</span>
        </div>
        <button className="w-full border border-gray-200 rounded-full py-1.5 text-xs font-bold text-[#13a4ec] hover:bg-[#13a4ec] hover:text-white transition-colors flex items-center justify-center gap-1">
          ĐẶT NGAY <ArrowForward style={{ fontSize: 14 }} />
        </button>
      </div>
    </div>
  );
}
