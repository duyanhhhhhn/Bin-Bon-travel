import { DirectionsCar, SupportAgent } from "@mui/icons-material";

export default function Cta() {
  return (
    <section className="bg-[#E0F2FE] py-20 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-[#1C4ED8] mb-6">
          Bạn đã sẵn sàng cho chuyến đi?
        </h2>
        <p className="text-black text-lg mb-10">
          Đừng ngần ngại liên hệ với Minh Hy Travels để được tư vấn lịch trình
          và báo giá tốt nhất hôm nay.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/dat-xe"
            className="bg-[#0EA5E9] hover:bg-sky-600 text-white font-bold py-4 px-10 rounded-full shadow-lg shadow-sky-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            <DirectionsCar /> Đặt Xe Ngay
          </a>
          <a
            href="https://zalo.me/0393934534"
            className="bg-white hover:bg-slate-100 text-slate-900 font-bold py-4 px-10 rounded-full transition-all flex items-center justify-center gap-2"
          >
            <SupportAgent /> Tư Vấn Zalo
          </a>
        </div>
      </div>
    </section>
  );
}