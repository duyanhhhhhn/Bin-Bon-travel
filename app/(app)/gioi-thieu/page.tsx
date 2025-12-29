"use client";

import HeroBanner from "@/components/about/HeroBanner";

import WhoUs from "@/components/about/WhoUs";
import Vision from "@/components/about/Vision";
import Polices from "@/components/about/Polices";
import Service from "@/components/about/Service";
import Cta from "@/components/about/Cta";

export default function AboutPage() {
  return (
    <main className="bg-white font-sans text-slate-800">
      {/* 1. HERO BANNER: ĐỊNH VỊ THƯƠNG HIỆU */}
      <HeroBanner />

      {/* 2. CHÚNG TÔI LÀ AI? (WHO - WHAT - WHERE) */}
      <WhoUs />

      {/* 3. SỨ MỆNH - TẦM NHÌN - GIÁ TRỊ CỐT LÕI */}
      <Vision />

      {/* 6. DỊCH VỤ CHÍNH (TÓM TẮT) */}
    <Service />

      {/* 7. CAM KẾT & CHÍNH SÁCH */}
     <Polices />

      {/* 8. CTA - KÊU GỌI HÀNH ĐỘNG */}
     <Cta />
    </main>
  );
}
