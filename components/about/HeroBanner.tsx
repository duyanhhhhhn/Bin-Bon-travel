import Link from "next/link";

/* eslint-disable @next/next/no-img-element */
export default function HeroBanner() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/home/background.png"
            alt="Vietnam Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/50 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-50"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8 drop-shadow-2xl">
            Bin Bon Travels - Khám Phá Vẻ Đẹp <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F8B8C9] to-[#E94884]">
              Tiềm Ẩn Của Việt Nam
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-100 font-light mb-10 max-w-2xl mx-auto leading-relaxed opacity-90">
            Bin Bon Travel không chỉ là những chuyến đi. Chúng tôi kể những câu
            chuyện về văn hóa, con người và những vùng đất mới lạ theo cách
            riêng của bạn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tour-du-lich"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-slate-900 rounded-full px-10 py-4 text-lg font-bold transition-all"
            >
              Xem tất cả các tour
            </Link>
            <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-slate-900 rounded-full px-10 py-4 text-lg font-bold transition-all">
              Liên Hệ Tư Vấn
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
