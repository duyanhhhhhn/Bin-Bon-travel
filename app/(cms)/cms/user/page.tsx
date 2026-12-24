/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  Search,
  Add,
  Edit,
  Delete,
  ChevronLeft,
  ChevronRight,
  ExpandMore,
  Tune,
  LockReset,
  Shield,
  Person,
} from "@mui/icons-material";
import Link from "next/link";

// 1. Định nghĩa kiểu dữ liệu User
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "editor" | "user";
  roleText: string;
  status: "active" | "inactive" | "banned";
  statusText: string;
  statusColor: "green" | "gray" | "red";
  lastLogin: string;
  joinDate: string;
  avatar: string;
}

// 2. Dữ liệu giả lập (Mock Data)
const users: User[] = [
  {
    id: "USR-001",
    name: "Bin Bon",
    email: "admin@minhhytravels.com",
    phone: "0909 888 777",
    role: "admin",
    roleText: "Quản trị viên",
    status: "active",
    statusText: "Hoạt động",
    statusColor: "green",
    lastLogin: "Vừa xong",
    joinDate: "01/01/2023",
    avatar:
      "https://ui-avatars.com/api/?name=Minh+Hy&background=0D8ABC&color=fff",
  },
  {
    id: "USR-002",
    name: "Trần Biên Tập",
    email: "editor@minhhytravels.com",
    phone: "0912 345 678",
    role: "editor",
    roleText: "Biên tập viên",
    status: "active",
    statusText: "Hoạt động",
    statusColor: "green",
    lastLogin: "2 giờ trước",
    joinDate: "15/05/2023",
    avatar: "https://ui-avatars.com/api/?name=Tran+Bien+Tap&background=random",
  },
  {
    id: "USR-003",
    name: "Nguyễn Văn Khách",
    email: "khachhang1@gmail.com",
    phone: "0987 654 321",
    role: "user",
    roleText: "Khách hàng",
    status: "inactive",
    statusText: "Chưa kích hoạt",
    statusColor: "gray",
    lastLogin: "3 ngày trước",
    joinDate: "20/10/2023",
    avatar:
      "https://ui-avatars.com/api/?name=Nguyen+Van+Khach&background=random",
  },
  {
    id: "USR-004",
    name: "Lê Spam",
    email: "spam@fake.com",
    phone: "0123 456 789",
    role: "user",
    roleText: "Khách hàng",
    status: "banned",
    statusText: "Đã khóa",
    statusColor: "red",
    lastLogin: "1 tháng trước",
    joinDate: "10/09/2023",
    avatar: "https://ui-avatars.com/api/?name=Le+Spam&background=random",
  },
  {
    id: "USR-005",
    name: "Phạm Thu Hà",
    email: "thuha@gmail.com",
    phone: "0933 111 222",
    role: "user",
    roleText: "Khách hàng",
    status: "active",
    statusText: "Hoạt động",
    statusColor: "green",
    lastLogin: "1 phút trước",
    joinDate: "24/10/2023",
    avatar: "https://ui-avatars.com/api/?name=Pham+Thu+Ha&background=random",
  },
];

export default function UserManagement() {
  return (
    <div className="flex flex-col h-full  min-h-screen">
      {/* 1. Header Section */}
      <header className="bg-white border-b border-slate-200 py-5">
        <div className="flex flex-col gap-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-slate-500">
            <Link
              href="/admin"
              className="hover:text-[#C72D6B] transition-colors"
            >
              Trang chủ
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 font-medium">
              Quản lý Người Dùng
            </span>
          </nav>

          {/* Title & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Danh Sách Người Dùng
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Quản lý tài khoản, phân quyền và trạng thái hoạt động của thành
                viên.
              </p>
            </div>
            <Link
              href="/admin/user/new"
              className="flex items-center gap-2 bg-[#C72D6B] hover:bg-[#A7245B] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm shadow-pink-200"
            >
              <span>Thêm Mới</span>
              <Add fontSize="small" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Main Content */}
      <div className="flex-1 overflow-auto py-5">
        <div className="flex flex-col gap-6">
          {/* Filters Toolbar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search fontSize="small" />
              </div>
              <input
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-[#C72D6B]/50 focus:border-[#C72D6B] outline-none transition-all placeholder:text-slate-400"
                placeholder="Tìm tên, email, số điện thoại..."
                type="text"
              />
            </div>

            {/* Filters Group */}
            <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
              {/* Filter: Role */}
              <div className="relative min-w-[150px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#C72D6B] outline-none cursor-pointer">
                  <option value="">Vai trò</option>
                  <option value="admin">Quản trị viên</option>
                  <option value="editor">Biên tập viên</option>
                  <option value="user">Khách hàng</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ExpandMore fontSize="small" />
                </div>
              </div>

              {/* Filter: Status */}
              <div className="relative min-w-[150px]">
                <select className="w-full appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-[#C72D6B] outline-none cursor-pointer">
                  <option value="">Trạng thái</option>
                  <option value="active">Hoạt động</option>
                  <option value="inactive">Chưa kích hoạt</option>
                  <option value="banned">Đã khóa</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                  <ExpandMore fontSize="small" />
                </div>
              </div>

              <button
                className="p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border border-slate-200"
                title="Bộ lọc khác"
              >
                <Tune fontSize="small" />
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="p-4 w-12 text-center">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#C72D6B] bg-white border-slate-300 rounded focus:ring-[#C72D6B]"
                      />
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Thông Tin User
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Vai Trò
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Trạng Thái
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Lần Đăng Nhập
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">
                      Ngày Tham Gia
                    </th>
                    <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">
                      Hành Động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="group hover:bg-slate-50 transition-colors"
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#C72D6B] bg-white border-slate-300 rounded focus:ring-[#C72D6B]"
                        />
                      </td>

                      {/* Cột 1: Thông tin User (Avatar + Tên + Email) */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shrink-0">
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="max-w-xs">
                            <p className="font-bold text-slate-900 text-sm hover:text-[#C72D6B] cursor-pointer transition-colors">
                              {user.name}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Cột 2: Vai trò */}
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${
                            user.role === "admin"
                              ? "bg-purple-50 text-purple-700 border-purple-100"
                              : user.role === "editor"
                                ? "bg-orange-50 text-orange-700 border-orange-100"
                                : "bg-slate-100 text-slate-600 border-slate-200"
                          }`}
                        >
                          {user.role === "admin" && (
                            <Shield style={{ fontSize: 14 }} />
                          )}
                          {user.role === "user" && (
                            <Person style={{ fontSize: 14 }} />
                          )}
                          {user.roleText}
                        </span>
                      </td>

                      {/* Cột 3: Trạng thái */}
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            user.statusColor === "green"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : user.statusColor === "gray"
                                ? "bg-slate-100 text-slate-700 border-slate-200"
                                : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 mr-1.5 rounded-full ${
                              user.statusColor === "green"
                                ? "bg-green-500"
                                : user.statusColor === "gray"
                                  ? "bg-slate-500"
                                  : "bg-red-500"
                            }`}
                          ></span>
                          {user.statusText}
                        </span>
                      </td>

                      {/* Cột 4: Lần đăng nhập cuối */}
                      <td className="p-4 text-sm text-slate-600">
                        {user.lastLogin}
                      </td>

                      {/* Cột 5: Ngày tham gia */}
                      <td className="p-4 text-sm text-slate-500 hidden md:table-cell">
                        {user.joinDate}
                      </td>

                      {/* Cột 6: Hành động */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="p-1.5 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-md transition-colors"
                            title="Đổi mật khẩu"
                          >
                            <LockReset fontSize="small" />
                          </button>
                          <Link
                            href={`/admin/user/${user.id}/edit`}
                            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit fontSize="small" />
                          </Link>
                          <button
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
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
            <div className="px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                Hiển thị <span className="font-bold text-slate-900">1</span> đến{" "}
                <span className="font-bold text-slate-900">5</span> trong tổng
                số <span className="font-bold text-slate-900">128</span> tài
                khoản
              </p>
              <div className="flex items-center gap-1">
                <button
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled
                >
                  <ChevronLeft fontSize="small" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-[#C72D6B] text-white text-sm font-bold flex items-center justify-center shadow-sm shadow-pink-200">
                  1
                </button>
                <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium flex items-center justify-center transition-colors">
                  2
                </button>
                <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium flex items-center justify-center transition-colors">
                  3
                </button>
                <span className="text-slate-400 px-1">...</span>
                <button className="w-8 h-8 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium flex items-center justify-center transition-colors">
                  12
                </button>
                <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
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
