/* eslint-disable @next/next/no-img-element */
"use client";

import {
  ChevronRight,
  Share,
  BookmarkBorder,
  TrendingUp,
  Mail,
  FlightTakeoff,
  ArrowForward,
} from "@mui/icons-material";
import Link from "next/link";

export default function TinTucDetailPage() {
  return (
    <div className="bg-[#FDF8FA] font-sans text-[#2E1422] antialiased min-h-screen">
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 xl:px-10 py-6 md:py-10">
        {/* Breadcrumbs (Điều hướng) */}
        <div className="flex flex-wrap items-center gap-2 mb-6 text-sm">
          <a
            href="#"
            className="text-[#6E4B5A] hover:text-[#E94884] transition-colors font-medium"
          >
            Trang chủ
          </a>
          <ChevronRight sx={{ fontSize: 16 }} className="text-[#6E4B5A]" />
          <a
            href="#"
            className="text-[#6E4B5A] hover:text-[#E94884] transition-colors font-medium"
          >
            Blog
          </a>
          <ChevronRight sx={{ fontSize: 16 }} className="text-[#6E4B5A]" />
          <a
            href="#"
            className="text-[#6E4B5A] hover:text-[#E94884] transition-colors font-medium"
          >
            Việt Nam
          </a>
          <ChevronRight sx={{ fontSize: 16 }} className="text-[#6E4B5A]" />
          <span className="text-[#2E1422] font-semibold line-clamp-1">
            10 Viên Ngọc Ẩn
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* CỘT TRÁI: NỘI DUNG BÀI VIẾT */}
          <article className="lg:col-span-8 flex flex-col gap-6">
            {/* Tiêu đề bài viết */}
            <div className="flex flex-col gap-4">
              <div className="inline-flex">
                <span className="px-3 py-1 rounded-full bg-[#E94884]/10 text-[#E94884] text-xs font-bold uppercase tracking-wider">
                  Mẹo Du Lịch
                </span>
              </div>
              <h1 className="text-[#2E1422] text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-[-0.02em]">
                10 Viên Ngọc Ẩn Tại Việt Nam Cho Chuyến Phiêu Lưu Tiếp Theo Của
                Bạn
              </h1>
              <p className="text-[#6E4B5A] text-base md:text-lg">
                Khám phá vẻ đẹp hoang sơ của Việt Nam bên ngoài những cung đường
                du lịch quen thuộc. Hướng dẫn cho những trải nghiệm chân thực
                nhất.
              </p>
            </div>

            {/* Thông tin tác giả */}
            <div className="flex items-center justify-between border-y border-[#F9EBF0] py-6 my-2">
              <div className="flex items-center gap-4">
              
                <div className="flex flex-col">
                  <span className="text-[#2E1422] font-bold text-lg leading-tight">
                    Sarah Jenkins
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-[#6E4B5A]">
                    <span>24 Th10, 2023</span>
                  </div>
                </div>
              </div>
              {/* Nút hành động xã hội */}
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-full hover:bg-[#F9EBF0] text-[#6E4B5A] hover:text-[#2E1422] transition-colors">
                  <Share />
                </button>
                <button className="p-2 rounded-full hover:bg-[#F9EBF0] text-[#6E4B5A] hover:text-[#2E1422] transition-colors">
                  <BookmarkBorder />
                </button>
              </div>
            </div>

            {/* Ảnh Hero */}
            <div className="w-full aspect-video md:aspect-[21/9] rounded-xl overflow-hidden shadow-sm">
              <img
                alt="Phong cảnh Việt Nam"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuADW0phExd-5gtk_3Pj_MX2pKdCuJVuolvRpQ-hze8kH243sAhmEBcyVBy-gMZfFJO2GhXY8rlTMNJwynsrb1gWxc-wFyRUhozgv799YnHahzg1UxG-sqIhedH2ZPu4uBtHs4eTmiIyKsaQpvLYyZEOxlksgiMFvsBpSnEwM6JBMEIBRudUrrioCwfnx7CABv9CcQA6iokeR6F_h4YF2kyiB5-2VMLaaM2xbZyZ2tupXL7XVfFHDS_r35ktbJe-pmZKdAxZiE-8TAA"
              />
            </div>

            {/* Nội dung chính */}
            <div className="text-[#2E1422] leading-relaxed font-normal text-lg">
              <p className="text-lg md:text-xl leading-8 mb-6">
                Việt Nam là một đất nước có vẻ đẹp thiên nhiên ngoạn mục và sự
                phức tạp về văn hóa, của những siêu đô thị năng động và những
                ngôi làng bộ tộc trên đồi. Trong khi những nơi như Vịnh Hạ Long
                và Hội An nổi tiếng xứng đáng, thì phép màu thực sự thường nằm ở
                những góc khuất ít người biết đến. Dưới đây là mười viên ngọc ẩn
                hứa hẹn một hành trình khó quên.
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-[#2E1422] mt-10 mb-4">
                1. Khu Bảo Tồn Thiên Nhiên Pù Luông
              </h2>
              <p className="mb-6">
                Nép mình trong những ngọn núi phía Bắc, Pù Luông mang đến một
                lối thoát thanh bình với những ruộng bậc thang vô tận và những
                ngôi nhà sàn truyền thống. Không giống như Sapa nhộn nhịp, Pù
                Luông vẫn còn tương đối hoang sơ và chưa bị ảnh hưởng bởi du
                lịch đại chúng. Đây là điểm đến hoàn hảo cho những người đam mê
                đi bộ đường dài muốn hòa mình vào thiên nhiên mà không phải chịu
                cảnh đông đúc.
              </p>

              <div className="my-8 border-l-4 border-[#E94884] pl-6 py-2 bg-[#F9EBF0] rounded-r-lg">
                <p className="text-xl font-medium italic text-[#2E1422]">
                  &quot;Sương sớm lãng đãng trên những đỉnh núi đá vôi ở Pù Luông là
                  cảnh tượng sẽ theo bạn mãi mãi. Đó là định nghĩa lại của sự
                  yên bình.&quot;
                </p>
              </div>

              <p className="mb-6">
                Thời điểm tốt nhất để ghé thăm là vào mùa lúa chín tháng 5 và
                tháng 10 khi những thửa ruộng bậc thang chuyển sang màu vàng rực
                rỡ. Đừng bỏ lỡ cơ hội ở homestay và thưởng thức các món ăn địa
                phương được chế biến từ nguyên liệu tươi ngon của khu bảo tồn.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    alt="Ruộng bậc thang xanh mướt"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuP-osucPW_ELOqgTdtha_9Mh3bm2bsLgmbf9X_KaweV1vBXckxm2MnfhJPg3_TgZaMQ9JQzNWzsqHeZtqLfjP3UzCdOHt7RDn5uvZKAbAdx87EyvoXZco8-OAOn5q1QBZlfzOh5k1NLOKsrD3W-rdk0oh8f4XI2qKmjm0m5CJzHDfVlw7Rfhc1WZdNQGMyL6cdf-q6hGOUjJmohyZzEJcahJJtOtLk2mgs9i9lP_C4bLEGvUCPQfvLJ90ktw7PrwPOfuooEIOxbI"
                  />
                </div>
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    alt="Thuyền truyền thống trên sông"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvtxXdIuEGVAt5QwBjf2qEkwOQ8IaW7og08hqfn1WP0y9bMFNIjZdLjsp3FBaiRd8KCkMHVzA1IzoFKxcNn_TzcXC0oysfq8eXgE03-tvFnqqnOBfAv7cNN5nZF4HSxr6PnIBPk-qwy0uLy8a0ZoFaTQ1q0AgsUg7X3-nZCa13NoAgXNd1vxvuFtA7CsWTZaiEHGbWYa5-_svmbPTNr-WYgwLHg-odmyNnFlz8E81UT_DniYnlyjJIYVUZZjErxJRjOyc0fY99NeU"
                  />
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-[#2E1422] mt-10 mb-4">
                2. Côn Đảo
              </h2>
              <p className="mb-6">
                Từng là nơi lưu đày, quần đảo Côn Đảo giờ đây là thiên đường của
                những bãi biển cát trắng và làn nước trong vắt. Nằm ngoài khơi
                bờ biển phía Nam, đây là điểm tuyệt vời để lặn biển và quan sát
                rùa biển làm tổ. Quần đảo này đã cố gắng giữ được vẻ trầm mặc,
                mang đến một nơi ẩn náu yên bình tránh xa sự hối hả của đất
                liền.
              </p>
              <p className="mb-6">
                Cho dù bạn đang khám phá các nhà tù thời thuộc địa để tìm hiểu
                lịch sử hay đi bộ xuyên qua vườn quốc gia, Côn Đảo đều mang đến
                sự pha trộn độc đáo giữa lịch sử và thiên nhiên.
              </p>
            </div>

            {/* Thẻ Tags */}
            <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-[#F9EBF0]">
              <a
                href="#"
                className="px-4 py-2 rounded-lg bg-[#F9EBF0] text-sm font-medium text-[#6E4B5A] hover:bg-[#E94884] hover:text-white transition-colors"
              >
                #Vietnam
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg bg-[#F9EBF0] text-sm font-medium text-[#6E4B5A] hover:bg-[#E94884] hover:text-white transition-colors"
              >
                #ThienNhien
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg bg-[#F9EBF0] text-sm font-medium text-[#6E4B5A] hover:bg-[#E94884] hover:text-white transition-colors"
              >
                #MeoDuLich
              </a>
              <a
                href="#"
                className="px-4 py-2 rounded-lg bg-[#F9EBF0] text-sm font-medium text-[#6E4B5A] hover:bg-[#E94884] hover:text-white transition-colors"
              >
                #ChauA
              </a>
            </div>

            {/* Đăng ký bản tin */}
            <div className="mt-10 p-8 rounded-2xl bg-[#E94884]/5 border border-[#E94884]/10 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <div className="flex items-center gap-2 text-[#E94884] mb-2">
                  <Mail fontSize="small" />
                  <span className="font-bold uppercase tracking-wider text-xs">
                    Bản Tin
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#2E1422] mb-2">
                  Nhận ưu đãi du lịch mới nhất
                </h3>
                <p className="text-[#6E4B5A]">
                  Tham gia cùng hơn 50,000 du khách để nhận ưu đãi và mẹo độc
                  quyền.
                </p>
              </div>
              <form className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  className="rounded-lg border-gray-200 bg-white focus:border-[#E94884] focus:ring-[#E94884] py-3 px-4 min-w-[240px] outline-none border"
                  placeholder="Địa chỉ email của bạn"
                />
                <button
                  type="button"
                  className="bg-[#E94884] hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg shadow-pink-200/50"
                >
                  Đăng Ký
                </button>
              </form>
            </div>
          </article>

          {/* CỘT PHẢI: SIDEBAR */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="sticky top-24 space-y-8">
              {/* Widget: Bài viết nổi bật */}
              <div className="bg-white rounded-xl border border-[#F9EBF0] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-[#2E1422]">
                    Tin tức nổi bật
                  </h3>
                  <TrendingUp className="text-[#6E4B5A]" />
                </div>
                <div className="flex flex-col gap-6">
                  {/* Bài 1 */}
                  <a href="#" className="group flex gap-4 items-start">
                    <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 relative">
                      <img
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        alt="Cảnh đẹp Thụy Sĩ"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCdYrGozD9XR_3oxkss6wx4BzokRZDddTjojCcdgIvjKmeHNZdE4hQRRVR3qv1V1XMCx8UQBXjQKH3-uD7v39IUQie3UmP0hv2MCByCK-Dka9h9_2uMFDz9UTlKXGYQmI2bu8yp3gBQTsRrKy9NRFloO0fsReQcDRVmmzHA03AewO1aM_2kD09Q2DytpmvCzsX22sOY67KAwk3nwDK7zVSCfWOnvNqRWHuGn4yQbBIx2U6_1HWQyE27JOUzgCkw386K-XciVL0jI8"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-[#E94884]">
                        Châu Âu
                      </span>
                      <h4 className="text-sm font-bold text-[#2E1422] leading-snug group-hover:text-[#E94884] transition-colors line-clamp-2">
                        Hướng dẫn du lịch Thụy Sĩ tiết kiệm: Rẻ hơn bạn nghĩ
                      </h4>
                      <span className="text-xs text-[#6E4B5A] mt-1">
                        20 Th10 • Đọc 6 phút
                      </span>
                    </div>
                  </a>

                  {/* Bài 2 */}
                  <a href="#" className="group flex gap-4 items-start">
                    <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 relative">
                      <img
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        alt="Đền Kyoto"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCysgvrTHXqEdTIt2BaBpDvjquR4UcePXAiHWmexvvtPnM6JBrgygAC83DzEN0xvPY2Mw9RbofA4P363cOodmGnoZzP36TUaQf-6Y72kOWImzezh2AoSzZCl-ut00RbeLcmYvYu2F3BPRt6yhJav9PPWxu2R_RB7isYBV9Z66MwrVLww0FiSe5HqxVpo0ROCOVJaz9YbK0OyidAlOJbe8ff8EyIKIt5ivabvG6Prbb6PaRds208EsoZbzKwl2blATWaX8y4_NrEvTc"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-[#E94884]">
                        Nhật Bản
                      </span>
                      <h4 className="text-sm font-bold text-[#2E1422] leading-snug group-hover:text-[#E94884] transition-colors line-clamp-2">
                        Kyoto vào Thu: Những điểm ngắm lá đỏ đẹp nhất
                      </h4>
                      <span className="text-xs text-[#6E4B5A] mt-1">
                        18 Th10 • Đọc 4 phút
                      </span>
                    </div>
                  </a>

                  {/* Bài 3 */}
                  <a href="#" className="group flex gap-4 items-start">
                    <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 relative">
                      <img
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        alt="Bãi biển nhiệt đới"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2iunWFSxqN2UTQbTnK8daRH2qCwznCOlnfHkTrFECWmyFioPL_fu-m14xh2zefEdMEvr0b6dTQXnachWGqxUIw7vvE0jm6fhvhwc9ZYcYthDh_5DPKHisBv21IeVHd9chcwOsWEEtQGlS6Znz_SEKA5zae0B7PV5xTyle_cDBBooWSHAPf5BGC-FmFrAtmvMkjFvDRYDfNM1PLbJz-FbHIw8jlww86A9Opn_JvyeqQ_NAziP00DAYwTRku2Vaj7SfC8PmFRo5vxU"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-[#E94884]">
                        Biển Đảo
                      </span>
                      <h4 className="text-sm font-bold text-[#2E1422] leading-snug group-hover:text-[#E94884] transition-colors line-clamp-2">
                        Top 5 Bãi Biển Hoang Sơ Tại Đông Nam Á
                      </h4>
                      <span className="text-xs text-[#6E4B5A] mt-1">
                        29 Th9 • Đọc 7 phút
                      </span>
                    </div>
                  </a>

                  {/* Bài 4 */}
                  <a href="#" className="group flex gap-4 items-start">
                    <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 relative">
                      <img
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        alt="Hồ và núi"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA587Qx0FxbVpYImG0wiXdP1B0TZ-J5_P9S1Q2gzLkUMCsv1KHkNBAPjhhZCrElF9-pTup22cy2KLncB2-0YxIxz3-KwWymoDN_CkvAPhWmqa0EYgHIopJhShfmoOMW_gU0fO2E-7B-_mhl-QTkm01enwHIrueNekA1cDvif91AwYemvCA7NOHhOv8hAA8ujYYFYKfr1zgFcad2yCcMiPoNTdnzHOx1C_77lwAy_OeKIDFmsv8MXrRGAunGRs-jPN3Ia5ETPHTjLjg"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-[#E94884]">
                        Phiêu Lưu
                      </span>
                      <h4 className="text-sm font-bold text-[#2E1422] leading-snug group-hover:text-[#E94884] transition-colors line-clamp-2">
                        Du lịch một mình: Tại sao bạn nên thử trong năm nay
                      </h4>
                      <span className="text-xs text-[#6E4B5A] mt-1">
                        15 Th9 • Đọc 5 phút
                      </span>
                    </div>
                  </a>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F9EBF0]">
                  <Link
                    href="/tin-tuc"
                    className="flex items-center justify-center gap-2 text-[#E94884] text-sm font-bold hover:underline"
                  >
                    Xem tất cả bài viết
                    <ArrowForward sx={{ fontSize: 16 }} />
                  </Link>
                </div>
              </div>

              {/* Widget: Quảng cáo / Khuyến mãi */}
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#E94884] to-pink-600 text-white p-8 text-center shadow-lg">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <FlightTakeoff sx={{ fontSize: 100 }} />
                </div>
                <h4 className="relative z-10 text-xl font-bold mb-2">
                  Chào Hè Rực Rỡ!
                </h4>
                <p className="relative z-10 text-pink-100 text-sm mb-6">
                  Giảm tới 40% vé máy bay đi Việt Nam trong tháng này.
                </p>
                <button className="relative z-10 bg-white text-[#E94884] px-6 py-2 rounded-lg font-bold text-sm hover:bg-pink-50 transition-colors w-full shadow-sm">
                  Đặt Ngay
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
