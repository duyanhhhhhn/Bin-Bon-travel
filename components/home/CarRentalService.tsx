"use client";


import { useRef } from "react";
import { ArrowBack, ArrowForward, Person } from "@mui/icons-material";
import { carTypes } from "@/app/data/carTypes";

export default function CarRentalService() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 340;
      const scrollPosition =
        carouselRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-[#FCE6EA] py-8 relative">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Header & Navigation */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-[#D83875] font-bold tracking-wider uppercase text-xs mb-2 block">
              Đội Xe Của Chúng Tôi
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#2E1422] uppercase tracking-tight">
              Các Dòng Xe Phục Vụ
            </h2>
          </div>

          {/* Nút điều hướng */}
          <div className="hidden lg:flex gap-3">
            <button
              onClick={() => scrollCarousel("left")}
              className="size-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-pink-600 hover:text-pink-600 hover:bg-pink-50 transition-all active:scale-95"
            >
              <ArrowBack fontSize="small" />
            </button>
            <button
              onClick={() => scrollCarousel("right")}
              className="size-10 rounded-full bg-[#D83875] text-white flex items-center justify-center shadow-lg shadow-[#D83875]/30 hover:bg-[#D83875]/70 transition-all active:scale-95"
            >
              <ArrowForward fontSize="small" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <div
            ref={carouselRef}
            className="overflow-x-auto pb-8 -mx-4 px-4 scroll-smooth snap-x snap-mandatory flex gap-6 hide-scrollbar"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {carTypes.map((car) => (
              <div
                key={car.id}
                className="flex-shrink-0 w-[320px] snap-start group/card"
              >
                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
                  {/* Header Style Name (Italic Gray) */}
                  <h3 className="text-black font-black italic text-lg uppercase tracking-wide mb-4 group-hover/card:text-[#A7245B] transition-colors z-10 line-clamp-1">
                    {car.name}
                  </h3>

                  {/* Image Area */}
                  <div className="relative h-48 mb-6 flex items-center justify-center overflow-hidden z-10">
                    <picture>
                      {car.imageAvif && (
                        <source srcSet={car.imageAvif} type="image/avif" />
                      )}
                      <img
                        src={car.image}
                        alt={car.alt}
                        className="w-full h-full object-cover rounded-xl transform group-hover/card:scale-105 transition-transform duration-500 shadow-sm"
                        loading="lazy"
                      />
                    </picture>
                  </div>

                  {/* Divider */}
                  <div className="h-px w-full bg-gray-100 mb-4 z-10"></div>

                  {/* Details Row 1: Name */}
                  <div className="mb-2 z-10">
                    <h4 className="text-[#D83875] font-bold text-sm uppercase">
                      {car.name}
                    </h4>
                  </div>

                  {/* Details Row 2: Description & Action */}
                  <div className="flex justify-between items-end mt-auto z-10 gap-2">
                    <div className="flex flex-col flex-1">
                      <span className="text-[10px] text-black font-medium uppercase tracking-wider mb-1">
                        Đặc điểm
                      </span>
                      <span className="text-gray-600 text-xs font-medium flex items-start gap-1 leading-relaxed">
                        <Person
                          sx={{ fontSize: 14, marginTop: "2px" }}
                          className="text-gray-400 shrink-0"
                        />
                        <span className="line-clamp-2">{car.description}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Overlay Hint */}
          <div className="lg:hidden absolute right-0 top-0 bottom-8 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}
