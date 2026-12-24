/* eslint-disable @next/next/no-img-element */
"use client";
import BookingDetailModal from "@/components/booking/BookingDetailModal";
import {
  Search,
  Edit,
  Delete,
  ChevronLeft,
  ChevronRight,
  ExpandMore,
  Tune,
  Visibility, 
} from "@mui/icons-material";
import { useState } from "react";

// 1. Định nghĩa kiểu dữ liệu cho Booking
interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  startDate: string;
  totalAmount: string;
  paymentStatus: "paid" | "unpaid" | "deposit";
  paymentText: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  statusText: string;
  statusColor: "yellow" | "green" | "blue" | "red";
  avatarUrl: string; // Ảnh đại diện khách (hoặc placeholder)
}

// 2. Dữ liệu mẫu (Booking Data)
const bookings: Booking[] = [
  {
    id: "BK-001",
    customerName: "Nguyễn Văn An",
    customerPhone: "0909 123 456",
    serviceName: "Tour Jeep Bàu Trắng (Xe riêng)",
    startDate: "25/10/2023",
    totalAmount: "550,000 ₫",
    paymentStatus: "unpaid",
    paymentText: "Chưa thanh toán",
    status: "pending",
    statusText: "Chờ xử lý",
    statusColor: "yellow",
    avatarUrl:
      "https://ui-avatars.com/api/?name=Nguyen+Van+An&background=random",
  },
  {
    id: "BK-002",
    customerName: "Trần Thị Bích",
    customerPhone: "0912 345 678",
    serviceName: "Thuê xe 7 chỗ Sài Gòn - Mũi Né",
    startDate: "26/10/2023",
    totalAmount: "1,600,000 ₫",
    paymentStatus: "deposit",
    paymentText: "Đã cọc 50%",
    status: "confirmed",
    statusText: "Đã xác nhận",
    statusColor: "green",
    avatarUrl:
      "https://ui-avatars.com/api/?name=Tran+Thi+Bich&background=random",
  },
  {
    id: "BK-003",
    customerName: "Michael Smith",
    customerPhone: "+1 202 555 0199",
    serviceName: "Tour Cù Lao Câu 1 Ngày",
    startDate: "27/10/2023",
    totalAmount: "2,500,000 ₫",
    paymentStatus: "paid",
    paymentText: "Đã thanh toán",
    status: "completed",
    statusText: "Hoàn thành",
    statusColor: "blue",
    avatarUrl:
      "https://ui-avatars.com/api/?name=Michael+Smith&background=random",
  },
  {
    id: "BK-004",
    customerName: "Lê Hoàng Nam",
    customerPhone: "0988 777 666",
    serviceName: "Xe 4 chỗ đón sân bay",
    startDate: "24/10/2023",
    totalAmount: "1,400,000 ₫",
    paymentStatus: "unpaid",
    paymentText: "Chưa thanh toán",
    status: "cancelled",
    statusText: "Đã hủy",
    statusColor: "red",
    avatarUrl:
      "https://ui-avatars.com/api/?name=Le+Hoang+Nam&background=random",
  },
  {
    id: "BK-005",
    customerName: "Phạm Thu Hà",
    customerPhone: "0933 111 222",
    serviceName: "Tour Xe Máy Mũi Né",
    startDate: "28/10/2023",
    totalAmount: "450,000 ₫",
    paymentStatus: "paid",
    paymentText: "Đã thanh toán",
    status: "confirmed",
    statusText: "Đã xác nhận",
    statusColor: "green",
    avatarUrl: "https://ui-avatars.com/api/?name=Pham+Thu+Ha&background=random",
  },
];

export default function BookingManagement() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark min-h-screen">
      {/* 1. Header Section */}
      <header className="bg-white dark:bg-[#26101B] border-b border-slate-200 dark:border-slate-800 py-5">
        <div className="flex flex-col gap-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400">
            <a
              href="/cms/dashboard"
              className="hover:text-[#C72D6B] transition-colors"
            >
              Trang chủ
            </a>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 dark:text-white font-medium">
              Quản lý Đơn Hàng
            </span>
          </nav>

          {/* Title & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Danh Sách Đặt Chỗ
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Theo dõi đơn hàng, trạng thái thanh toán và thông tin khách
                hàng.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Content */}
      <div className="flex-1 overflow-auto py-5">
        <div className="flex flex-col gap-6">
          {/* Filters Toolbar */}
          <div className="bg-white dark:bg-[#26101B] rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search fontSize="small" />
              </div>
              <input
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                placeholder="Tìm tên khách, mã đơn, SĐT..."
                type="text"
              />
            </div>

            {/* Filters Group */}
            <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
              {/* Filter: Payment Status */}
              <div className="relative min-w-[150px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white dark:bg-[#26101B] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer">
                  <option value="">Thanh toán</option>
                  <option value="paid">Đã thanh toán</option>
                  <option value="deposit">Đã đặt cọc</option>
                  <option value="unpaid">Chưa thanh toán</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ExpandMore fontSize="small" />
                </div>
              </div>

              {/* Filter: Order Status */}
              <div className="relative min-w-[150px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white dark:bg-[#26101B] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none cursor-pointer">
                  <option value="">Trạng thái</option>
                  <option value="pending">Chờ xử lý</option>
                  <option value="confirmed">Đã xác nhận</option>
                  <option value="completed">Hoàn thành</option>
                  <option value="cancelled">Đã hủy</option>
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
                      Khách Hàng
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Dịch Vụ / Tour
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Ngày Đi
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Tổng Tiền
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Trạng Thái
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">
                      Hành Động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {bookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="group hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-primary bg-white border-slate-300 rounded focus:ring-primary dark:bg-slate-800 dark:border-slate-700"
                        />
                      </td>

                      {/* Cột 1: Thông tin khách hàng */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                            <img
                              src={booking.avatarUrl}
                              alt={booking.customerName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white text-sm">
                              {booking.customerName}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {booking.customerPhone}
                            </p>
                            <p className="text-[10px] text-primary font-bold mt-0.5">
                              #{booking.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Cột 2: Tên Dịch vụ */}
                      <td className="p-4 text-sm font-medium text-slate-700 dark:text-slate-200 max-w-[200px]">
                        {booking.serviceName}
                      </td>

                      {/* Cột 3: Ngày đi */}
                      <td className="p-4 text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {booking.startDate}
                      </td>

                      {/* Cột 4: Tổng tiền & Thanh toán */}
                      <td className="p-4">
                        <p className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                          {booking.totalAmount}
                        </p>
                        <p
                          className={`text-[11px] font-medium mt-1 ${
                            booking.paymentStatus === "paid"
                              ? "text-green-600"
                              : booking.paymentStatus === "deposit"
                              ? "text-orange-500"
                              : "text-slate-400"
                          }`}
                        >
                          {booking.paymentText}
                        </p>
                      </td>

                      {/* Cột 5: Trạng thái đơn */}
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            booking.statusColor === "green"
                              ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800"
                              : booking.statusColor === "yellow"
                              ? "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800"
                              : booking.statusColor === "blue"
                              ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800"
                              : "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 mr-1.5 rounded-full ${
                              booking.statusColor === "green"
                                ? "bg-green-500"
                                : booking.statusColor === "yellow"
                                ? "bg-yellow-500"
                                : booking.statusColor === "blue"
                                ? "bg-blue-500"
                                : "bg-red-500"
                            }`}
                          ></span>
                          {booking.statusText}
                        </span>
                      </td>

                      {/* Cột 6: Hành động */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-md transition-colors"
                            title="Xem chi tiết"
                            onClick={() => setIsOpen(true)}
                          >
                            <Visibility fontSize="small" />
                          </button>
                          <button
                            className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-md transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit fontSize="small" />
                          </button>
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
                  128
                </span>{" "}
                đơn hàng
              </p>
              <div className="flex items-center gap-1">
                <button
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled
                >
                  <ChevronLeft fontSize="small" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-[#C72D6B] text-white text-sm font-bold flex items-center justify-center shadow-sm shadow-primary/30">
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
                  12
                </button>
                <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors">
                  <ChevronRight fontSize="small" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <BookingDetailModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    </div>
  );
}
