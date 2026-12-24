/* eslint-disable @next/next/no-img-element */
import {
  Search,
  Add,
  Edit,
  Delete,
  ChevronLeft,
  ChevronRight,
  ExpandMore,
  Tune,
} from "@mui/icons-material";

// Định nghĩa kiểu dữ liệu cho Tour
interface Tour {
  id: number;
  name: string;
  duration: string;
  destination: string;
  price: string;
  status: "published" | "draft" | "sold-out";
  statusText: string;
  statusColor: "green" | "gray" | "red";
  updatedAt: string;
  image: string;
}

// Dữ liệu mẫu (Việt hóa)
const tours: Tour[] = [
  {
    id: 1,
    name: "Khám Phá Đảo Bali",
    duration: "7 Ngày, 6 Đêm",
    destination: "Indonesia",
    price: "12,000,000 ₫",
    status: "published",
    statusText: "Đã đăng",
    statusColor: "green",
    updatedAt: "24/10/2023",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 2,
    name: "Lãng Mạn Mùa Thu Paris",
    duration: "5 Ngày, 4 Đêm",
    destination: "Pháp",
    price: "45,000,000 ₫",
    status: "draft",
    statusText: "Bản nháp",
    statusColor: "gray",
    updatedAt: "22/10/2023",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 3,
    name: "Ánh Sáng Tokyo",
    duration: "6 Ngày, 5 Đêm",
    destination: "Nhật Bản",
    price: "28,000,000 ₫",
    status: "published",
    statusText: "Đã đăng",
    statusColor: "green",
    updatedAt: "20/10/2023",
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92a805?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 4,
    name: "Safari Hoang Dã Kenya",
    duration: "8 Ngày, 7 Đêm",
    destination: "Kenya",
    price: "65,000,000 ₫",
    status: "sold-out",
    statusText: "Hết chỗ",
    statusColor: "red",
    updatedAt: "15/10/2023",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 5,
    name: "Thành Phố New York",
    duration: "4 Ngày, 3 Đêm",
    destination: "Mỹ",
    price: "22,000,000 ₫",
    status: "published",
    statusText: "Đã đăng",
    statusColor: "green",
    updatedAt: "10/10/2023",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4a0e29f129?auto=format&fit=crop&q=80&w=200",
  },
];

export default function TourManagement() {
  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark min-h-screen">
      {/* 1. Header Section */}
      <header className="bg-white dark:bg-[#26101B] border-b border-slate-200 dark:border-slate-800 py-5">
        <div className=" flex flex-col gap-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400">
            <a href="/cms/dashboard" className="hover:text-[#C72D6B] transition-colors">
              Trang chủ
            </a>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 dark:text-white font-medium">
              Quản lý Tour
            </span>
          </nav>

          {/* Title & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Danh Sách Tour
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Quản lý các tour du lịch, giá cả và tình trạng hiển thị.
              </p>
            </div>
              <a href="/cms/tour/new" className="flex items-center gap-2 bg-[#C72D6B] hover:bg-[#A7245B] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm shadow-pink-200 dark:shadow-none">
                <span>Thêm Tour Mới</span>
                <Add fontSize="small" />
              </a>
          </div>
        </div>
      </header>

      {/* 2. Main Content */}
      <div className="flex-1 overflow-auto py-5">
        <div className=" flex flex-col gap-6">
          {/* Filters Toolbar */}
          <div className="bg-white dark:bg-[#26101B] rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search fontSize="small" />
              </div>
              <input
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                placeholder="Tìm kiếm tên tour, điểm đến..."
                type="text"
              />
            </div>

            {/* Filters Group */}
            <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
              {/* Filter: Destination */}
              <div className="relative min-w-[140px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white dark:bg-[#26101B] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer">
                  <option value="">Điểm đến</option>
                  <option value="bali">Bali</option>
                  <option value="paris">Paris</option>
                  <option value="tokyo">Tokyo</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ExpandMore fontSize="small" />
                </div>
              </div>

              {/* Filter: Status */}
              <div className="relative min-w-[140px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white dark:bg-[#26101B] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer">
                  <option value="">Trạng thái</option>
                  <option value="published">Đã đăng</option>
                  <option value="draft">Bản nháp</option>
                  <option value="sold-out">Hết chỗ</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ExpandMore fontSize="small" />
                </div>
              </div>

              <button
                className="p-2.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-800"
                title="Bộ lọc khác"
              >
                <Tune fontSize="small" />
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white dark:bg-[#26101B] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                    <th className="p-4 w-12 text-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-primary bg-white border-slate-300 rounded focus:ring-primary dark:bg-slate-800 dark:border-slate-700"
                      />
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Tên Tour
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Điểm Đến
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Giá Tour
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Trạng Thái
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden md:table-cell">
                      Cập Nhật
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">
                      Hành Động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {tours.map((tour) => (
                    <tr
                      key={tour.id}
                      className="group hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-primary bg-white border-slate-300 rounded focus:ring-primary dark:bg-slate-800 dark:border-slate-700"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                            <img
                              src={tour.image}
                              alt={tour.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <a href={`/cms/tour/${tour.id}/edit`} className="font-bold text-slate-900 dark:text-white text-sm hover:text-primary cursor-pointer transition-colors">
                              {tour.name}
                            </a>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {tour.duration}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-slate-600 dark:text-slate-300">
                        {tour.destination}
                      </td>
                      <td className="p-4 text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                        {tour.price}
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            tour.statusColor === "green"
                              ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800"
                              : tour.statusColor === "gray"
                              ? "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
                              : "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 mr-1.5 rounded-full ${
                              tour.statusColor === "green"
                                ? "bg-green-500"
                                : tour.statusColor === "gray"
                                ? "bg-slate-500"
                                : "bg-red-500"
                            }`}
                          ></span>
                          {tour.statusText}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-slate-500 dark:text-slate-400 hidden md:table-cell">
                        {tour.updatedAt}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`/cms/tour/${tour.id}/edit`}
                            className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-md transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit fontSize="small" />
                          </a>
                          <button
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                            title="Xóa"
                          >
                            <Delete fontSize="small" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Hiển thị{" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  1
                </span>{" "}
                đến{" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  5
                </span>{" "}
                trong tổng số{" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  50
                </span>{" "}
                kết quả
              </p>
              <div className="flex items-center gap-1">
                <button
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled
                >
                  <ChevronLeft fontSize="small" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-[#C72D6B] text-sm font-bold flex items-center justify-center shadow-sm shadow-primary/30">
                  1
                </button>
                <button className="w-8 h-8 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium flex items-center justify-center transition-colors">
                  2
                </button>
                <button className="w-8 h-8 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium flex items-center justify-center transition-colors">
                  3
                </button>
                <span className="text-slate-400 px-1">...</span>
                <button className="w-8 h-8 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium flex items-center justify-center transition-colors">
                  10
                </button>
                <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors">
                  <ChevronRight fontSize="small" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
