"use client";

import React from "react";
import {
  Close,
  Person,
  EventNote,
  Map,
  Payments,
  Settings,
  History,
} from "@mui/icons-material";

interface BookingDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingDetailModal({
  isOpen,
  onClose,
}: BookingDetailModalProps) {
  // Nếu chưa mở thì không render gì cả
  if (!isOpen) return null;

  return (
    // Overlay nền đen mờ
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-8 overflow-y-auto font-sans">
      {/* Modal Container */}
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-full">
        {/* --- HEADER --- */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold text-slate-900">
              Chi Tiết Đặt Chỗ
            </h3>
            <span className="px-2.5 py-0.5 bg-blue-50 text-[#13a4ec] text-xs font-bold rounded-full">
              #BK-8492
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Close fontSize="medium" />
          </button>
        </div>

        {/* --- BODY (Scrollable) --- */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Section 1: Thông tin khách hàng */}
            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                <Person fontSize="small" /> Thông Tin Khách Hàng
              </h4>
              <div className="bg-[#f6f7f8] p-4 rounded-xl space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Họ tên</span>
                  <span className="text-sm font-semibold text-slate-900">
                    Nguyễn Văn A
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Email</span>
                  <span className="text-sm font-semibold text-slate-900">
                    nguyenvana@gmail.com
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Số điện thoại</span>
                  <span className="text-sm font-semibold text-slate-900">
                    +84 909 123 456
                  </span>
                </div>
              </div>
            </section>

            {/* Section 2: Thông tin dịch vụ */}
            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                <EventNote fontSize="small" /> Thông Tin Dịch Vụ
              </h4>
              <div className="bg-[#f6f7f8] p-4 rounded-xl space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Dịch vụ</span>
                  <span className="text-sm font-semibold text-slate-900">
                    Tour Ngắm Hoàng Hôn Santorini
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Loại hình</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#13a4ec]">
                    <Map style={{ fontSize: 14 }} /> TOUR DU LỊCH
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Ngày & Giờ</span>
                  <span className="text-sm font-semibold text-slate-900">
                    24/10/2023 lúc 16:30
                  </span>
                </div>
              </div>
            </section>

            {/* Section 3: Thanh toán */}
            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                <Payments fontSize="small" /> Chi Tiết Thanh Toán
              </h4>
              <div className="bg-[#f6f7f8] p-4 rounded-xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">
                    Giá gốc (x1 Người lớn)
                  </span>
                  <span className="text-sm font-medium text-slate-900">
                    5.000.000 đ
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">
                    Thuế & Phí (10%)
                  </span>
                  <span className="text-sm font-medium text-slate-900">
                    500.000 đ
                  </span>
                </div>
                <div className="border-t border-gray-200 my-2 pt-2 flex justify-between">
                  <span className="text-base font-bold text-slate-900">
                    Tổng cộng
                  </span>
                  <span className="text-base font-bold text-[#13a4ec]">
                    5.500.000 đ
                  </span>
                </div>
              </div>
            </section>

            {/* Section 4: Trạng thái */}
            <section>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
                <Settings fontSize="small" /> Trạng Thái Đơn
              </h4>
              <div className="space-y-4">
                <select className="w-full rounded-lg border-gray-200 bg-white text-sm text-slate-900 focus:ring-[#13a4ec] focus:border-[#13a4ec] outline-none p-2.5 border">
                  <option value="pending">Chờ xử lý</option>
                  <option value="confirmed" selected>
                    Đã xác nhận
                  </option>
                  <option value="completed">Hoàn thành</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
                <p className="text-xs text-gray-500 italic">
                  * Cập nhật trạng thái sẽ tự động gửi email thông báo cho khách
                  hàng.
                </p>
              </div>
            </section>
          </div>

          {/* Section 5: Lịch sử hoạt động */}
          <section>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 flex items-center gap-2">
              <History fontSize="small" /> Lịch Sử Hoạt Động
            </h4>
            <div className="border border-gray-100 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-[#f6f7f8]">
                  <tr>
                    <th className="p-3 text-[10px] font-bold text-gray-400 uppercase">
                      Thời gian
                    </th>
                    <th className="p-3 text-[10px] font-bold text-gray-400 uppercase">
                      Thay đổi
                    </th>
                    <th className="p-3 text-[10px] font-bold text-gray-400 uppercase">
                      Người thực hiện
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr>
                    <td className="p-3 text-xs text-gray-500">12/10, 14:20</td>
                    <td className="p-3 text-xs font-medium text-slate-700">
                      Trạng thái:{" "}
                      <span className="text-green-600 font-bold">
                        Đã xác nhận
                      </span>{" "}
                      (từ Chờ xử lý)
                    </td>
                    <td className="p-3 text-xs text-slate-600">
                      Hệ thống (Tự động)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 text-xs text-gray-500">12/10, 14:18</td>
                    <td className="p-3 text-xs font-medium text-slate-700">
                      Tạo đơn đặt chỗ mới
                    </td>
                    <td className="p-3 text-xs text-slate-600">Nguyễn Văn A</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* --- FOOTER (Actions) --- */}
        <div className="flex flex-end items-center justify-end gap-4 px-6 py-4 border-t border-gray-200 bg-[#f6f7f8] rounded-b-2xl">
         
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex items-center justify-center rounded-lg h-10 px-6 text-gray-500 text-sm font-bold hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Hủy
            </button>
            <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-[#13a4ec] text-white text-sm font-bold hover:bg-[#0b8acb] transition-all shadow-md">
              Lưu Thay Đổi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
