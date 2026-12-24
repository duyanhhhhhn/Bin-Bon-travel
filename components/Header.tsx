/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
// MUI Icons
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import TwoWheelerIcon from "@mui/icons-material/TwoWheeler";
import TerrainIcon from "@mui/icons-material/Terrain"; // Icon cho xe Jeep
import AirportShuttleIcon from "@mui/icons-material/AirportShuttle";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileRentalOpen, setIsMobileRentalOpen] = useState(false); // State cho submenu mobile
  const [settingLanguage, setSettingLanguage] = useState("vi");

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleSettingLanguage = (language: string) => {
    setSettingLanguage(language);
  };

  return (
    <header className="w-full bg-background-light shadow-md relative z-50 font-sans">
      {/* --- TOP BAR --- */}
      <div className="px-4 sm:px-6 lg:px-8 border-b border-gray-100 bg-white">
        <div className="flex flex-row justify-between items-center py-2 text-sm text-gray-600">
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
            <a
              href="tel:0393934534"
              className="flex items-center hover:text-[#D83875] transition-colors font-bold"
            >
              <CallOutlinedIcon fontSize="small" className="mr-1.5" />
              <span className="font-medium">0945474264</span>
            </a>
            <span className="hidden sm:inline-block text-gray-300">|</span>
            <a
              href="mailto:binbontravel@gmail.com"
              className="hidden md:flex items-center hover:text-[#D83875] transition-colors"
            >
              <EmailOutlinedIcon fontSize="small" className="mr-1.5" />
              <span>binbontravel@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center mt-2 md:mt-0 space-x-3">
            {["vi", "en", "zh"].map((lang) => (
              <button
                key={lang}
                onClick={() => handleSettingLanguage(lang)}
                className={`px-3 py-1 rounded-full border ${
                  settingLanguage === lang
                    ? "border-[#D83875] text-[#D83875] bg-pink-50"
                    : "border-transparent text-gray-500 hover:text-[#D83875]"
                } transition-all font-medium text-xs uppercase`}
              >
                {lang === "vi"
                  ? "Tiếng Việt"
                  : lang === "en"
                    ? "English"
                    : "Chinese"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- MAIN HEADER --- */}
      <div className="relative h-24 flex items-center bg-white">
        {/* Background Shape (Giữ nguyên design của bạn) */}
        <div
          className="absolute top-0 left-0 h-full w-[260px] sm:w-[320px] lg:w-[380px] bg-[#F8B8C9]/35 z-0"
          style={{ borderBottomRightRadius: "80px" }}
        ></div>

        <div className="px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex justify-between items-center h-full">
            {/* LOGO */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center group">
                <img
                  src="/logo/logo_bin_bon.png"
                  alt="Bin Bon Travel & Laundry"
                  className="h-14 sm:h-16 md:h-[72px] w-auto object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
            </div>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <Link
                href="/gioi-thieu"
                className="text-gray-700 hover:text-[#D83875] font-bold text-base transition-colors"
              >
                Giới Thiệu
              </Link>

              {/* --- MEGA MENU: THUÊ XE --- */}
              <div className="relative group h-24 flex items-center">
                <button className="flex items-center text-gray-700 group-hover:text-[#D83875] font-bold text-base transition-colors focus:outline-none">
                  Thuê Xe
                  <ExpandMoreIcon
                    fontSize="small"
                    className="ml-1 transition-transform group-hover:rotate-180"
                  />
                </button>

                {/* Dropdown Content */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-xl shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top z-50 overflow-hidden">
                  <div className="grid grid-cols-2">
                    {/* Cột 1: Xe Ô tô (Vận tải) */}
                    <div className="p-6 bg-white">
                      <h4 className="font-bold text-[#D83875] mb-4 text-xs uppercase tracking-wider flex items-center gap-2">
                        <DirectionsCarIcon fontSize="small" /> Xe Du Lịch
                      </h4>
                      <div className="space-y-2">
                        <Link
                          href="/thue-xe/4-cho"
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-pink-50 transition-colors group/item"
                        >
                          <div className="mt-1 text-gray-400 group-hover/item:text-[#D83875]">
                            <DirectionsCarIcon />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 group-hover/item:text-[#D83875]">
                              Xe 4 Chỗ
                            </p>
                            <p className="text-xs text-gray-500">
                              Vios, Accent, Mazda 3
                            </p>
                          </div>
                        </Link>
                        <Link
                          href="/thue-xe/7-cho"
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-pink-50 transition-colors group/item"
                        >
                          <div className="mt-1 text-gray-400 group-hover/item:text-[#D83875]">
                            <AirportShuttleIcon />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 group-hover/item:text-[#D83875]">
                              Xe 7 Chỗ
                            </p>
                            <p className="text-xs text-gray-500">
                              Xpander, Carnival, Fortuner
                            </p>
                          </div>
                        </Link>
                        <Link
                          href="/thue-xe/16-cho"
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-pink-50 transition-colors group/item"
                        >
                          <div className="mt-1 text-gray-400 group-hover/item:text-[#D83875]">
                            <AirportShuttleIcon />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 group-hover/item:text-[#D83875]">
                              Xe 16/18 Chỗ
                            </p>
                            <p className="text-xs text-gray-500">
                              Ford Transit, Solati
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>

                    {/* Cột 2: Trải Nghiệm (Jeep & Xe máy) */}
                    <div className="p-6 bg-slate-50">
                      <h4 className="font-bold text-[#A7245B] mb-4 text-xs uppercase tracking-wider flex items-center gap-2">
                        <TerrainIcon fontSize="small" /> Trải Nghiệm
                      </h4>
                      <div className="space-y-2">
                        <Link
                          href="/thue-xe/jeep"
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-white transition-colors group/item"
                        >
                          <div className="mt-1 text-gray-400 group-hover/item:text-[#A7245B]">
                            <TerrainIcon />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 group-hover/item:text-[#A7245B]">
                              Jeep Tour
                            </p>
                            <p className="text-xs text-gray-500">
                              Tour Bàu Trắng, Đồi Cát
                            </p>
                          </div>
                        </Link>
                        <Link
                          href="/thue-xe/xe-may"
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-white transition-colors group/item"
                        >
                          <div className="mt-1 text-gray-400 group-hover/item:text-[#A7245B]">
                            <TwoWheelerIcon />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 group-hover/item:text-[#A7245B]">
                              Thuê Xe Máy
                            </p>
                            <p className="text-xs text-gray-500">
                              Tự do khám phá Mũi Né
                            </p>
                          </div>
                        </Link>
                      </div>

                      {/* Promo Box nhỏ */}
                      <div className="mt-4 bg-gradient-to-r from-[#D83875] to-[#761645] rounded-lg p-3 text-white text-center shadow-md">
                        <p className="text-xs font-bold">Combo Jeep + Xe Máy</p>
                        <p className="text-[10px] opacity-90">
                          Giảm 10% khi đặt trước
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* --- END MEGA MENU --- */}

              <Link
                href="/tour-du-lich"
                className="text-gray-700 hover:text-[#D83875] font-bold text-base transition-colors"
              >
                Tour Du Lịch
              </Link>
              <Link
                href="/tin-tuc"
                className="text-gray-700 hover:text-[#D83875] font-bold text-base transition-colors"
              >
                Cẩm Nang
              </Link>
            </nav>

            {/* CTA BUTTON */}
            <div className="hidden lg:block">
              <Link
                href="/dat-xe"
                className="bg-[#D83875] hover:bg-[#D83875]/90 text-white font-extrabold py-2.5 px-6 rounded-full shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all duration-300 flex items-center transform hover:-translate-y-0.5"
              >
                <span className="tracking-wider uppercase text-sm">Đặt Xe</span>
                <ArrowForwardIcon className="ml-2 text-lg" />
              </Link>
            </div>

            {/* MOBILE MENU TOGGLE */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="text-gray-700 hover:text-[#D83875] focus:outline-none p-2"
              >
                {isMobileMenuOpen ? (
                  <CloseIcon fontSize="large" />
                ) : (
                  <MenuIcon fontSize="large" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- MOBILE NAVIGATION MENU --- */}
      <div
        className={`${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } lg:hidden bg-white overflow-hidden transition-all duration-300 ease-in-out border-t border-gray-100`}
      >
        <nav className="flex flex-col p-4 space-y-1">
          <Link
            href="/"
            className="font-bold text-gray-700 hover:text-[#D83875] hover:bg-gray-50 px-4 py-3 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Trang Chủ
          </Link>
          <Link
            href="/gioi-thieu"
            className="font-bold text-gray-700 hover:text-[#D83875] hover:bg-gray-50 px-4 py-3 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Giới Thiệu
          </Link>

          {/* Mobile Accordion cho Thuê Xe */}
          <div>
            <button
              onClick={() => setIsMobileRentalOpen(!isMobileRentalOpen)}
              className="w-full flex justify-between items-center font-bold text-gray-700 hover:text-[#D83875] hover:bg-gray-50 px-4 py-3 rounded-lg"
            >
              Thuê Xe
              {isMobileRentalOpen ? (
                <KeyboardArrowUpIcon />
              ) : (
                <KeyboardArrowDownIcon />
              )}
            </button>

            {/* Submenu Mobile */}
            <div
              className={`${
                isMobileRentalOpen ? "block" : "hidden"
              } pl-4 space-y-1 bg-gray-50 rounded-lg mx-2 mb-2`}
            >
              <p className="px-4 pt-3 pb-1 text-xs font-bold text-gray-400 uppercase">
                Xe Du Lịch
              </p>
              <Link
                href="/thue-xe/4-cho"
                className="block px-4 py-2 text-sm text-gray-600 hover:text-[#D83875]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Xe 4 Chỗ
              </Link>
              <Link
                href="/thue-xe/7-cho"
                className="block px-4 py-2 text-sm text-gray-600 hover:text-[#D83875]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Xe 7 Chỗ
              </Link>
              <Link
                href="/thue-xe/16-cho"
                className="block px-4 py-2 text-sm text-gray-600 hover:text-[#D83875]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Xe 16 Chỗ
              </Link>

              <p className="px-4 pt-3 pb-1 text-xs font-bold text-gray-400 uppercase border-t border-gray-200 mt-2">
                Trải Nghiệm
              </p>
              <Link
                href="/thue-xe/jeep"
                className="block px-4 py-2 text-sm text-[#A7245B] font-bold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Jeep Tour
              </Link>
              <Link
                href="/thue-xe/xe-may"
                className="block px-4 py-2 text-sm text-gray-600 hover:text-[#D83875] pb-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Thuê Xe Máy
              </Link>
            </div>
          </div>

          <Link
            href="/tour-du-lich"
            className="font-bold text-gray-700 hover:text-[#D83875] hover:bg-gray-50 px-4 py-3 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Tour Du Lịch
          </Link>
          <Link
            href="/tin-tuc"
            className="font-bold text-gray-700 hover:text-[#D83875] hover:bg-gray-50 px-4 py-3 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Cẩm Nang Du Lịch
          </Link>

          <div className="pt-4 px-2">
            <Link
              href="/dat-xe"
              className="w-full bg-[#D83875] hover:bg-[#D83875]/90 text-white font-extrabold py-3 rounded-full shadow-lg flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Đặt Xe Ngay <ArrowForwardIcon className="ml-2 text-lg" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
