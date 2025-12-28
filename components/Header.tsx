/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
// MUI Icons
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="w-full bg-background-light shadow-md relative z-50">
      {/* Top Bar */}
      <div className=" px-4 sm:px-6 lg:px-8 border-b border-border-light">
        <div className="flex flex-row justify-between items-center py-2 text-sm text-gray-600">
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
            <a
              href="tel:0945474264"
              className="flex  hover:text-primary transition-colors font-bold"
            >
              <CallOutlinedIcon fontSize="small" className="mr-1.5" />
              <span className="font-medium">0945 474 264</span>
            </a>
            <span className="hidden sm:inline-block text-gray-300">|</span>
            <a
              href="mailto:minhhytravel@gmail.com"
              className="hidden md:flex items-center hover:text-primary transition-colors"
            >
              <EmailOutlinedIcon fontSize="small" className="mr-1.5" />
              <span>minhhytravel@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center mt-2 md:mt-0 space-x-3">
            <button className="px-3 py-1 rounded-full border border-gray-300  hover:border-primary hover:text-primary transition-colors font-medium text-xs sm:text-sm">
              Tiếng Việt
            </button>
            <span className="text-gray-300">|</span>
            <button className="hover:text-primary transition-colors font-medium text-xs sm:text-sm">
              English
            </button>
            <span className="text-gray-300">|</span>

            <button className="hover:text-primary transition-colors font-medium text-xs sm:text-sm ">
              Chinese
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Area */}
      <div className="relative h-24 flex items-center">
        {/* Background Shape */}
        <div
          className="absolute top-0 left-0 h-full w-[300px] sm:w-[350px] lg:w-[400px] bg-[#79F7FA] z-0"
          style={{ borderBottomRightRadius: "80px" }}
        ></div>

        <div className=" px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo Section */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center group">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mr-3 relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <img
                    src="/logo/logo_minh_hy.png"
                    alt="Minh Hy Travels"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[#8B5E3C] font-display font-extrabold text-xl sm:text-2xl tracking-wide uppercase leading-none">
                    Minh Hy
                  </span>
                  <span className=" text-2xl sm:text-3xl text-gray-800 mt-[-4px] ">
                    Travels
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <Link
                href="/"
                className="flex items-center text-gray-700 hover:text-primary font-bold text-base transition-colors"
              >
                <HomeOutlinedIcon className="text-lg mr-1" />
              </Link>
              <Link
                href="#"
                className="text-gray-700 hover:text-primary font-bold text-base transition-colors"
              >
                Giới Thiệu
              </Link>

              {/* Dropdown */}
              <div className="relative group">
                <button className="flex items-center text-gray-700 hover:text-primary font-bold text-base transition-colors focus:outline-none">
                  Thuê Xe
                  <ExpandMoreIcon fontSize="small" className="ml-1" />
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left z-50">
                  <Link
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Xe 4 chỗ
                  </Link>
                  <Link
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Xe 7 chỗ
                  </Link>
                  <Link
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Xe 16 chỗ
                  </Link>
                </div>
              </div>

              <Link
                href="#"
                className="text-gray-700 hover:text-primary font-bold text-base transition-colors"
              >
                Tour Du Lịch
              </Link>
              <Link
                href="#"
                className="text-gray-700 hover:text-primary font-bold text-base transition-colors"
              >
                Tin Tức
              </Link>
              <Link
                href="#"
                className="text-gray-700 hover:text-primary font-bold text-base transition-colors"
              >
                Album
              </Link>
              <Link
                href="#"
                className="text-gray-700 hover:text-primary font-bold text-base transition-colors"
              >
                Liên Hệ
              </Link>
            </nav>

            {/* CTA Button (Desktop) */}
            <div className="hidden lg:block">
              <Link
                href="#"
                className="bg-[#8B5E3C] hover:bg-[#8B5E3C]/80  text-white font-extrabold py-2.5 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center transform hover:-translate-y-0.5"
              >
                <span className="tracking-wider uppercase">Đặt Xe</span>
                <ArrowForwardIcon className="ml-2 text-lg" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="text-gray-700 hover:text-primary focus:outline-none"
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

      {/* Mobile Navigation Menu */}
      <div
        className={`${
          isMobileMenuOpen ? "block" : "hidden"
        } lg:hidden bg-background-light border-t border-gray-200`}
      >
        <nav className="flex flex-col p-4 space-y-3">
          <Link
            href="#"
            className="font-bold text-gray-700 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Trang Chủ
          </Link>
          <Link
            href="#"
            className="font-bold text-gray-700 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Giới Thiệu
          </Link>
          <Link
            href="#"
            className="font-bold text-gray-700 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Thuê Xe
          </Link>
          <Link
            href="#"
            className="font-bold text-gray-700 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Tour Du Lịch
          </Link>
          <Link
            href="#"
            className="font-bold text-gray-700 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Tin Tức
          </Link>
          <Link
            href="#"
            className="font-bold text-gray-700 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Album
          </Link>
          <Link
            href="#"
            className="font-bold text-gray-700 hover:text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Liên Hệ
          </Link>
          <Link
            href="#"
            className="bg-[#8B5E3C] hover:bg-[#8B5E3C]/80 text-white font-extrabold py-2.5 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center transform hover:-translate-y-0.5"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Đặt Xe Ngay
          </Link>
        </nav>
      </div>
    </header>
  );
}
