/* eslint-disable @next/next/no-img-element */
import {
  Groups,
  Public,
} from "@mui/icons-material";

interface FeatureProps {
  image: string;
  title: string;
  description: string;
}

const topFeatures: FeatureProps[] = [
    {
      image: "/dat-xe.png",
    title: "Đặt Xe Dễ Dàng",
    description:
      "Quy trình đặt xe đơn giản, nhanh chóng, giúp bạn hoàn tất chỉ trong vài bước.",
  },
  {
    image: "/tai-xe.png",
    title: "Tài Xế Chuyên Nghiệp",
    description:
      "Đội ngũ tài xế kinh nghiệm và tận tâm, đảm bảo chuyến đi an toàn, thoải mái.",
  },
  {
    image: "/gia-ca.png",
    title: "Giá Cả Cạnh Tranh",
    description:
      "Giá hợp lý, giúp bạn tiết kiệm chi phí mà vẫn tận hưởng dịch vụ chất lượng.",
  },
  {
    image: "/ho-tro.png",
    title: "Hỗ Trợ 24/7",
    description:
      "Hỗ trợ khách hàng liên tục, sẵn sàng giúp đỡ mọi lúc, mọi nơi.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 border-b border-gray-100 pb-12">
          {topFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center group cursor-default"
            >
              <div className="w-auto h-20 rounded-full  mb-4 shadow-sm">
                <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* --- PHẦN 2: CONTENT CHÍNH & HÌNH ẢNH --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* CỘT TRÁI: LƯỚI ẢNH TRÒN */}
          <div className="grid grid-cols-2 gap-4 relative">
            {/* Ảnh 1 */}
            <div className="aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg transform translate-y-8">
              <img
                src="/service/doi-cat.png"
                alt="Đội cát"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            {/* Ảnh 2 */}
            <div className="aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img
                src="/service/lang-chai.png"
                alt="Lăng chai"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            {/* Ảnh 3 */}
            <div className="aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg transform translate-y-8">
              <img
                src="/service/suoi-tien.png"
                alt="Suối tiên"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            {/* Ảnh 4 */}
            <div className="aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img
                src="/service/doi-ngu.png"
                alt="Đội ngũ"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          {/* CỘT PHẢI: NỘI DUNG TEXT */}
          <div className="lg:pl-10">
            <span className="font-script text-2xl text-[#1CA8CB] mb-2 block">
              Minh Hy Travels
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
              Dịch Vụ Thuê Xe Du Lịch Uy Tín - Giá Cạnh Tranh | Minh Hy
              Travels
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed text-justify">
              Minh Hy Travels tự hào là đơn vị hàng đầu trong việc cung cấp
              dịch vụ thuê xe du lịch và tổ chức các tour tham quan tại Phan
              Thiết, Bình Thuận. Với đội ngũ tài xế chuyên nghiệp và các dòng xe
              đa dạng từ 4, 7, 16 chỗ, Limousine, đến Carnival, chúng tôi cam
              kết mang đến cho bạn những hành trình an toàn, thoải mái và đầy
              trải nghiệm. Hãy để chúng tôi đồng hành cùng bạn khám phá những
              điểm đến hấp dẫn như Phan Thiết, Mũi Né, Cù Lao Câu, Bàu Trắng,
              Nha Trang, và Vũng Tàu.
            </p>

            {/* Feature List nhỏ */}
            <div className="space-y-6 mb-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1CA8CB] text-white flex items-center justify-center shrink-0 shadow-md">
                  <Groups />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">
                    Vị Thế Của Công Ty:
                  </h4>
                  <p className="text-gray-500 text-sm mt-1">
                    Chúng tôi tự hào là đơn vị cung cấp dịch vụ thuê xe chất
                    lượng với giá cả cạnh tranh, đáp ứng mọi nhu cầu của khách
                    hàng.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1CA8CB] text-white flex items-center justify-center shrink-0 shadow-md">
                  <Public />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">
                    Có Mặt Khắp Nơi:
                  </h4>
                  <p className="text-gray-500 text-sm mt-1">
                    Minh Hy Travels sẽ là bạn đồng hành cùng Quý khách trên
                    mọi nẻo đường, mang đến trải nghiệm tuyệt vời ở mọi nơi bạn
                    đến.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
