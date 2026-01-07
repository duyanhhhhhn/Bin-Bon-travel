
export type VehicleType = "car" | "tour" | "motorbike";

export interface VehicleData {
  id: string;        
  type: VehicleType; 
  title: string;     
  description: string; 
  heroImage: string; 
  features: string[]; 
  gallery: string[]; 
  pricing: {         
    route: string;   
    price: string;   
    note?: string;   
  }[];
}


export const vehicles: Record<string, VehicleData> = {

  "4-cho": {
    id: "4-cho",
    type: "car",
    title: "Thuê Xe 4 Chỗ Đi Mũi Né - Phan Thiết",
    description: "Dòng xe Vios, Accent, Honda City đời mới 2022+. Phù hợp cho gia đình nhỏ 3 người hoặc cặp đôi, di chuyển êm ái, tiết kiệm.",
    heroImage: "/cars/xe4cho.avif",
    features: [
      "Xe đời mới 2022+ (Vios, Accent)",
      "Nước suối, khăn lạnh miễn phí",
      "Tài xế bản địa, rành đường",
      "Không phụ thu, không cọc trước"
    ],
    gallery: [
        "/cars/lua-chon-xe-quay-dau.jpg",
        "/cars/xe4cho.jpg",
    ],
    pricing: [
      { route: "Sài Gòn - Mũi Né", price: "1.400.000đ", note: "1 chiều (Cao tốc)" },
      { route: "Sân Bay TSN - Mũi Né", price: "1.500.000đ", note: "Đón sảnh ga" },
      { route: "Cam Ranh - Mũi Né", price: "1.500.000đ", note: "1 chiều" },
      { route: "Nha Trang - Mũi Né", price: "1.400.000đ", note: "1 chiều" },
      { route: "Đà Lạt - Mũi Né", price: "1.700.000đ", note: "Đèo Đại Ninh/Gia Bắc" },
      { route: "Vũng Tàu - Mũi Né", price: "1.600.000đ", note: "Đường ven biển" },
    ]
  },

  "7-cho": {
    id: "7-cho",
    type: "car",
    title: "Thuê Xe 7 Chỗ Fortuner / Carnival",
    description: "Lựa chọn tối ưu cho gia đình 5-6 người. Xe gầm cao, rộng rãi, cốp để được nhiều hành lý. Có dòng Phổ thông và Thương gia.",
    heroImage: "/cars/xe7cho.jpg",
    features: [
      "Điều hòa 2 vùng mát lạnh",
      "Wifi 4G tốc độ cao",
      "Ghế ngả lưng thoải mái",
      "Khoang hành lý rộng rãi"
    ],
    gallery: [
      "/cars/xe7cho.jpg",
      "/cars/xecanival.jpeg"
    ],
    pricing: [
      { route: "Sài Gòn - Mũi Né (Fortuner)", price: "1.600.000đ", note: "Xe Phổ thông" },
      { route: "Sài Gòn - Mũi Né (Carnival)", price: "2.800.000đ", note: "Xe VIP" },
      { route: "Cam Ranh - Mũi Né", price: "1.700.000đ", note: "Xe Phổ thông" },
      { route: "Nha Trang - Mũi Né", price: "1.600.000đ", note: "Xe Phổ thông" },
      { route: "Đà Lạt - Mũi Né", price: "1.900.000đ", note: "Xe Phổ thông" },
    ]
  },

  "16-cho": {
    id: "16-cho",
    type: "car",
    title: "Thuê Xe 16/18 Chỗ Ford Transit / Solati",
    description: "Giải pháp cho đại gia đình hoặc nhóm bạn 10-15 người. Xe trần cao, thoáng mát, phù hợp đi tour dài ngày hoặc đón sân bay.",
    heroImage: "/cars/xe16c.jpg",
    features: [
      "Ford Transit / Hyundai Solati",
      "Trần cao, không gian thoáng",
      "Tài xế chuyên chạy tour đoàn",
      "Hỗ trợ mang vác hành lý"
    ],
    gallery: [
      "/cars/xe16c.jpg",
      "/cars/xe-18-ghe.jpg",
    ],
    pricing: [
      { route: "Sài Gòn - Mũi Né", price: "2.500.000đ", note: "1 chiều" },
      { route: "Sân Bay TSN - Mũi Né", price: "2.600.000đ", note: "Đón sảnh ga" },
      { route: "Cam Ranh - Mũi Né", price: "2.600.000đ", note: "1 chiều" },
      { route: "Nha Trang - Mũi Né", price: "2.500.000đ", note: "1 chiều" },
      { route: "Đà Lạt - Mũi Né", price: "3.000.000đ", note: "Đường đèo" },
    ]
  },


  "jeep": {
    id: "jeep",
    type: "tour",
    title: "Tour Xe Jeep Bàu Trắng - Đồi Cát Bay",
    description: "Trải nghiệm 'đặc sản' Mũi Né. Xe Jeep mui trần đưa bạn băng qua đồi cát trắng, ngắm bình minh/hoàng hôn và chụp bộ ảnh để đời.",
    heroImage: "/cars/xe-jeep.png",
    features: [
      "Tài xế kiêm thợ chụp ảnh",
      "Xe màu sắc rực rỡ (Vàng, Hồng, Cam...)",
      "Tham quan 4 điểm nổi tiếng",
      "Hỗ trợ thuê xe ATV/Moto địa hình"
    ],
    gallery: [
      "/cars/xe-jeep.png",
    ],
    pricing: [
      { route: "Tour Riêng (Xe 4 chỗ)", price: "550.000đ/xe", note: "4.5 tiếng" },
      { route: "Tour Riêng (Xe 7 chỗ)", price: "650.000đ/xe", note: "4.5 tiếng" },
      { route: "Tour Ghép Khách", price: "150.000đ/khách", note: "Chỉ buổi sáng" },
    ]
  },

  "xe-may": {
    id: "xe-may",
    type: "motorbike",
    title: "Thuê Xe Máy Mũi Né - Giao Tận Nơi",
    description: "Tự do khám phá cung đường biển đẹp nhất Việt Nam (DT716). Giao xe miễn phí tận Resort/Khách sạn khu vực Hàm Tiến, Mũi Né.",
    heroImage: "/xe-may/vario.png",
    features: [
      "Giao xe miễn phí Hàm Tiến - Mũi Né",
      "Kèm 2 mũ bảo hiểm sạch sẽ",
      "Hỗ trợ 1 lít xăng khi nhận xe",
      "Thủ tục đơn giản (Chụp CCCD)"
    ],
    gallery: [
      "/xe-may/vario.png",
      "/xe-may/vision.png",
    ],
    pricing: [
      { route: "Xe Số (Wave, Sirius)", price: "120.000đ/ngày", note: "Tính 24h" },
      { route: "Xe Ga (Vision, Airblade)", price: "150.000đ/ngày", note: "Tính 24h" },
      { route: "Xe Ga Đời Mới (AB 160, Vario)", price: "180.000đ/ngày", note: "Xe mới 99%" },
    ]
  }
};