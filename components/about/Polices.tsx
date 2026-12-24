import { CheckCircle } from "@mui/icons-material";

export default function Polices() {
  return (
    <section className="py-16 px-4 max-w-[1440px] mx-auto">
      <div className="border border-slate-200 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 bg-white shadow-sm">
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-6">Cam Kết Của Chúng Tôi</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Giá công khai, không phát sinh",
              "Xe đời mới, đúng như hình",
              "Hoàn tiền nếu dịch vụ kém",
              "Hỗ trợ đổi xe nhanh chóng",
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <CheckCircle className="text-[#D83875]" fontSize="small" />
                <span className="text-slate-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="h-full w-[1px] bg-slate-200 hidden md:block"></div>
        <div className="flex-1 text-center md:text-left">
          <p className="text-slate-500 mb-2 italic">
            &quot;Chúng tôi hiểu rằng mỗi chuyến đi là một trải nghiệm quý giá.
            Bin Bon Travels cam kết nỗ lực 200% để bạn có những kỷ niệm đẹp
            nhất.&quot;
          </p>
          <p className="font-bold text-slate-900 mt-4">
            - Founder, Bin Bon Travels
          </p>
        </div>
      </div>
    </section>
  );
}
