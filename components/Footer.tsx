/* eslint-disable @next/next/no-img-element */
import { Email, Facebook, LocationOn, Phone, Telegram, WhatsApp } from "@mui/icons-material";

export default function Footer() {
    return (
      <footer className="bg-white pt-16 border-t rounded-t-3xl border-gray-200 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
            <div className="lg:col-span-2 lg:pr-10">
              <div className="flex items-center md:flex-row flex-col gap-2 mb-6">
                <div className="w-24 h-24 text-[#0062ff] bg-[#0062ff]/10 rounded-full flex items-center justify-center">
                  <img
                    src="/logo/logo_minh_hy.png"
                    alt="Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xl font-bold tracking-tight text-text-main">
                  Minh Hy Travel
                </span>
              </div>
              <p className="text-text-muted text-sm leading-relaxed mb-8 text-center md:text-left">
                Minh Hy Travels là đơn vị chuyên cung cấp dịch vụ thuê xe du
                lịch và tổ chức tour tham quan với chất lượng hàng đầu và giá cả
                cạnh tranh. Chúng tôi cam kết mang đến những trải nghiệm hành
                trình an toàn, thoải mái và đáng nhớ.
              </p>
            </div>

            <div >
              <h4 className="font-bold text-text-main mb-6 uppercase">
                Thông tin
              </h4>
              <ul className="space-y-4 text-sm text-text-muted">
                {[
                  {
                    title:
                      "Địa chỉ: 34A Nguyễn Đình Chiểu, p. Hàm Tiến, tp. Phan Thiết",
                    icon: <LocationOn />,
                  },
                  { title: "Số điện thoại: 0393 934 534", icon: <Phone /> },
                  { title: "Email: minhhytravel@gmail.com", icon: <Email /> },
                ].map((item, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="hover:text-[#0062ff]  transition-colors flex items-center gap-4"
                    >
                      <span className=" text-[#1CA8CB] bg-[#E9F6F9] border rounded-full p-2">
                        {" "}
                        {item.icon}
                      </span>
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-text-main mb-6 uppercase">
                Về chúng tôi
              </h4>
              <ul className="space-y-4 text-sm text-text-muted">
                {[
                  "Giới thiệu",
                  "Tin tức",
                  "Tour du lịch",
                  "Liên hệ",
                  "Tin Tức",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="hover:text-[#0062ff] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-text-main mb-6 uppercase">
                Liên hệ với chúng tôi
              </h4>
              <div className="flex items-center gap-2">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#E9F6F9] bg-[#E9F6F9] flex items-center justify-center hover:bg-[#E9F6F9]/80 transition-colors"
                >
                  <Telegram />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#E9F6F9] bg-[#E9F6F9] flex items-center justify-center hover:bg-[#E9F6F9]/80 transition-colors"
                >
                  <img
                    src="/social/zalo.svg"
                    alt="Facebook"
                    className="w-full h-full object-cover"
                  />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#E9F6F9] bg-[#E9F6F9] flex items-center justify-center hover:bg-[#E9F6F9]/80 transition-colors"
                >
                  <WhatsApp />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full border border-[#E9F6F9] bg-[#E9F6F9] flex items-center justify-center hover:bg-[#E9F6F9]/80 transition-colors"
                >
                  <Facebook />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-text-muted">
              © Bản quyền 2025 thuộc về Minh Hy Travels
            </p>
            <div className="flex gap-8 text-sm text-text-muted">
              <a href="#" className="hover:text-text-main">
                Chính sách bảo mật
              </a>
              <a href="#" className="hover:text-text-main">
                Điều khoản và điều kiện
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
}