import {
  Payments,
  TrendingUp,
  ConfirmationNumber,
  Tour,
  RateReview,
  PriorityHigh,
  CheckCircle,
  ArrowForward,
  MoreVert,
} from "@mui/icons-material";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Tổng Doanh Thu",
            value: "124,500,000 đ",
            icon: <Payments />,
            trend: "12%",
            color: "green",
          },
          {
            title: "Đơn Mới (24h)",
            value: "45",
            icon: <ConfirmationNumber />,
            trend: "5%",
            color: "primary",
          },
          {
            title: "Tour Đang Chạy",
            value: "128",
            icon: <Tour />,
            trend: "0%",
            color: "orange",
          },
          {
            title: "Đánh Giá Chờ Duyệt",
            value: "8",
            icon: <RateReview />,
            trend: "Cần xử lý",
            color: "purple",
            isWarning: true,
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-[#26101B] border border-slate-100 dark:border-slate-800"
          >
            <div className="flex justify-between items-start">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {stat.title}
                </span>
                <span className="text-2xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </span>
              </div>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  stat.color === "green"
                    ? "bg-green-100 text-green-600"
                    : stat.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : stat.color === "orange"
                    ? "bg-orange-100 text-orange-600"
                    : "bg-purple-100 text-purple-600"
                }`}
              >
                {stat.icon}
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span
                className={`flex items-center font-semibold ${
                  stat.isWarning ? "text-red-500" : "text-green-600"
                }`}
              >
                {stat.isWarning ? (
                  <PriorityHigh className="mr-1 text-[16px]" />
                ) : (
                  <TrendingUp className="mr-1 text-[16px]" />
                )}
                {stat.trend}
              </span>
              {!stat.isWarning && (
                <span className="ml-2 text-slate-400">so với tháng trước</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 3. Charts & Content Status */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* --- NEW BAR CHART (Task Performance Style) --- */}
        {/* --- NEW BAR CHART (Task Performance Style) --- */}
        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-[#26101B] lg:col-span-2 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Hiệu Suất Đặt Tour
            </h3>
            <select className="bg-slate-50 border border-slate-200 text-slate-600 text-xs rounded-lg p-2 focus:outline-none dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300">
              <option>Hàng Ngày</option>
              <option>Hàng Tuần</option>
            </select>
          </div>

          <div className="flex justify-between items-end h-64 w-full px-2 gap-2 sm:gap-4">
            {[
              { day: "T2", val: 65 },
              { day: "T3", val: 85 },
              { day: "T4", val: 55 },
              { day: "T5", val: 45 },
              { day: "T6", val: 75 },
              { day: "T7", val: 30 },
              { day: "CN", val: 90 },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center w-full group cursor-pointer"
              >
                {/* Cột Bar Chart (Đã bỏ overflow-hidden để Tooltip hiện ra ngoài) */}
                <div className="relative w-8 sm:w-10 md:w-12 h-48 bg-[#FDF2F6] dark:bg-slate-800 rounded-full flex flex-col justify-end">
                  {/* Cột dữ liệu (Màu xanh) */}
                  <div
                    className="w-full bg-[#A7245B] rounded-full relative transition-all duration-500 group-hover:bg-[#851A4B] flex justify-center"
                    style={{ height: `${item.val}%` }}
                  >
                    {/* --- TOOLTIP (Hiện khi hover) --- */}
                    <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 transform translate-y-2 group-hover:translate-y-0">
                      <div className="bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded-md shadow-lg whitespace-nowrap relative">
                        {item.val}%{/* Mũi tên nhỏ bên dưới tooltip */}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                      </div>
                    </div>

                    {/* Vạch trắng trang trí */}
                    <div className="absolute top-2 w-4 h-0.5 bg-white/50 rounded-full"></div>
                  </div>
                </div>

                {/* Nhãn Ngày */}
                <span className="mt-3 text-xs font-bold text-slate-500 uppercase tracking-wider dark:text-slate-400 group-hover:text-[#A7245B] transition-colors">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Content Status (Giữ nguyên hoặc chỉnh sửa nhẹ) */}
        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-[#26101B] border border-slate-100 dark:border-slate-800">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Trạng Thái Nội Dung
            </h3>
          </div>
          <div className="flex flex-col gap-6">
            {[
              { label: "Tour Đã Xuất Bản", val: "85%", color: "bg-primary" },
              { label: "Tin Tức Đã Đăng", val: "62%", color: "bg-purple-500" },
              {
                label: "Điểm Đến Hoạt Động",
                val: "94%",
                color: "bg-orange-500",
              },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-slate-700 dark:text-slate-200">
                    {item.label}
                  </span>
                  <span className="text-slate-900 dark:text-white font-bold">
                    {item.val}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: item.val }}
                  ></div>
                </div>
              </div>
            ))}

            <div className="mt-2 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/50 flex items-center gap-3">
              <div className="rounded-full bg-green-100 p-2 text-green-600">
                <CheckCircle className="text-[20px]" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-slate-500">
                  Hệ Thống
                </span>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  Hoạt động bình thường
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Recent Bookings Table */}
      <div className="rounded-xl bg-white shadow-sm dark:bg-[#26101B] border border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Đơn Đặt Chỗ Gần Đây
          </h3>
          <button className="flex items-center text-sm font-semibold text-primary hover:text-primary/80">
            Xem Tất Cả <ArrowForward className="ml-1 text-[18px]" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-3">Mã Đơn</th>
                <th className="px-6 py-3">Khách Hàng</th>
                <th className="px-6 py-3">Tour / Dịch Vụ</th>
                <th className="px-6 py-3">Ngày Đặt</th>
                <th className="px-6 py-3">Trạng Thái</th>
                <th className="px-6 py-3 text-right">Hành Động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                {
                  id: "BK-7831",
                  name: "Nguyễn Văn A",
                  tour: "Tour Jeep Mũi Né",
                  date: "24/10/2023",
                  status: "Confirmed",
                  statusText: "Đã xác nhận",
                  color: "green",
                },
                {
                  id: "BK-7832",
                  name: "Trần Thị B",
                  tour: "Thuê Xe 7 Chỗ",
                  date: "23/10/2023",
                  status: "Pending",
                  statusText: "Chờ xử lý",
                  color: "yellow",
                },
                {
                  id: "BK-7833",
                  name: "Lê Hoàng C",
                  tour: "Tour Cù Lao Câu",
                  date: "23/10/2023",
                  status: "Confirmed",
                  statusText: "Đã xác nhận",
                  color: "green",
                },
                {
                  id: "BK-7834",
                  name: "Phạm Minh D",
                  tour: "Xe Đưa Đón Sân Bay",
                  date: "22/10/2023",
                  status: "Cancelled",
                  statusText: "Đã hủy",
                  color: "red",
                },
              ].map((row, idx) => (
                <tr
                  key={idx}
                  className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    #{row.id}
                  </td>
                  <td className="px-6 py-4">{row.name}</td>
                  <td className="px-6 py-4 text-slate-600">{row.tour}</td>
                  <td className="px-6 py-4 text-slate-600">{row.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                        row.color === "green"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : row.color === "yellow"
                          ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }`}
                    >
                      {row.statusText}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-primary">
                      <MoreVert />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
