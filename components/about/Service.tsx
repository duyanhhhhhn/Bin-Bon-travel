import { DirectionsCar, Flag, LocalGasStation, TwoWheeler } from "@mui/icons-material";

export default function Service() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          Dịch Vụ Nổi Bật
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* Service 1 */}
          <div className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
            <DirectionsCar className="text-[#0EA5E9] text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-lg mb-2">Thuê Xe Có Tài</h3>
            <p className="text-sm text-slate-500">4 - 45 Chỗ & Limousine</p>
          </div>
          {/* Service 2 */}
          <div className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
            <LocalGasStation className="text-[#F59E0B] text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-lg mb-2">Jeep Tour</h3>
            <p className="text-sm text-slate-500">Bàu Trắng & Đồi Cát Đỏ</p>
          </div>
          {/* Service 3 */}
          <div className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
            <TwoWheeler className="text-[#10B981] text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-lg mb-2">Xe Máy Tự Lái</h3>
            <p className="text-sm text-slate-500">Giao xe tận nơi</p>
          </div>
          {/* Service 4 */}
          <div className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
            <Flag className="text-[#F43F5E] text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold text-lg mb-2">Tour Trong Ngày</h3>
            <p className="text-sm text-slate-500">Tham quan Mũi Né</p>
          </div>
        </div>
      </div>
    </section>
  );
}