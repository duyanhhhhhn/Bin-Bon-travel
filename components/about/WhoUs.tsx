/* eslint-disable @next/next/no-img-element */
import {
  VerifiedUser,
  WhereToVote,
  LocalCarWash,
  SentimentSatisfiedAlt,
} from "@mui/icons-material";

export default function WhoUs() {
  return (
    <section className="py-24 px-4 md:px-8 max-w-[1440px] mx-auto bg-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-sky-50 rounded-full blur-3xl -z-10"></div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative pt-8">
              <img
                src="/cars/xe-jeep.png"
                alt="Xe Jeep Mũi Né"
                className="rounded-2xl shadow-xl w-full h-64 md:h-80 object-cover hover:-translate-y-2 transition-transform duration-500"
              />
            </div>

              <img
                src="/cars/xe-18-ghe.jpg"
                alt="Minh Hy Team"
                className="rounded-2xl shadow-xl w-full h-64 md:h-80 object-cover hover:-translate-y-2 transition-transform duration-500"
              />
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-[#0EA5E9] mb-6">
            <WhereToVote fontSize="small" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Về Minh Hy Travels
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Chúng tôi là <br />
            <span className="text-[#0EA5E9]">Người Địa Phương</span>, <br />
            làm du lịch tận tâm.
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed mb-8 text-justify">
            Minh Hy Travels không phải là một sàn trung gian công nghệ. Chúng
            tôi là đội ngũ những người con sinh ra tại Phan Thiết, sở hữu đội xe
            riêng và khao khát giới thiệu vẻ đẹp quê hương đến du khách.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4 group">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <VerifiedUser />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">
                  Không Qua Trung Gian
                </h4>
                <p className="text-slate-500 text-sm">
                  Làm việc trực tiếp với chủ xe. Giá báo là giá gốc, không phí
                  ẩn, không chênh lệch.
                </p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <LocalCarWash />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">
                  Xe Đời Mới & Sạch Sẽ
                </h4>
                <p className="text-slate-500 text-sm">
                  Cam kết xe 4-7-16 chỗ và Jeep luôn được vệ sinh kỹ lưỡng trước
                  khi đón khách.
                </p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <SentimentSatisfiedAlt />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">
                  Tài Xế Thân Thiện
                </h4>
                <p className="text-slate-500 text-sm">
                  Am hiểu địa phương, lái xe điềm đạm và hỗ trợ chụp ảnh nhiệt
                  tình.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
