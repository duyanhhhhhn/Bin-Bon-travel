/* eslint-disable @next/next/no-img-element */
"use client";

const contactLinks = [
  {
    name: "Hotline",
    icon: "/social/phone.svg",
    href: "tel:0393934534", // Thay số điện thoại của bạn
    delay: "delay-0",
  },
  {
    name: "Zalo",
    icon: "/social/zalo_blue.svg",
    color: "bg-blue-600", // Màu xanh Zalo
    href: "https://zalo.me/0393934534", // Link Zalo của bạn
    delay: "delay-100",
  },
  {
    name: "WhatsApp",
    icon: "/social/Whatapps.svg",
    href: "https://wa.me/0393934534",
    delay: "delay-200",
  },
  {
    name: "Viber",
    icon: "/social/Viber.svg",
    color: "bg-[#7360F2]", // Màu tím Viber
    href: "viber://chat?number=%2B0393934534",
    delay: "delay-300",
  },
  {
    name: "Telegram",
    icon: "/social/telegram.svg",
    color: "bg-[#23A0DE]", // Màu xanh Telegram
    href: "https://t.me/minhhytravel",
    delay: "delay-400",
  },
  {
    name: "WeChat",
    icon: "/social/wechat.svg",
    color: "bg-[#44B036]", // Màu xanh WeChat
    href: "https://wechat.com/minhhytravel",
    delay: "delay-400",
  },
];

export default function FloatingContact() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
      {contactLinks.map((item, index) => (
        <a
          key={index}
          href={item.href}
          className={`
            relative group flex items-center justify-center w-12 h-12 
            bg-white shadow-lg border border-gray-100 
            
            
            rounded-l-lg overflow-hidden
            ${index === 0 ? "rounded-tl-xl" : ""}
            ${index === contactLinks.length - 1 ? "rounded-bl-xl" : ""}
          `}
        >
          <div
            className={`
              absolute left-0 w-12 h-12 flex items-center justify-center 
              text-white transition-colors duration-300 z-10
              ${item.color}
            `}
          >
            {index === 0 && (
              <span className="absolute inline-flex h-full w-full opacity-75"></span>
            )}
            <span className="relative z-10">
              <img src={item.icon} alt={item.name} />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
