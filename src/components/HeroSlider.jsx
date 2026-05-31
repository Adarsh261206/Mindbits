import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import Button from './Button';

export default function HeroSlider() {
  const slides = [
    {
      title: "Empowering Businesses Through Smart Digital Technology",
      desc: "We design, build, automate, and support modern digital solutions that help businesses grow, improve efficiency, and deliver better customer experiences.",
      ctaText: "Explore Integration Services",
      ctaLink: "/services",
      bgImg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
      align: "left"
    },
    {
      title: "Empowering Growth Through Global Capability Center",
      desc: "Build dedicated offshore teams that seamlessly integrate with your culture and scale your operations globally.",
      ctaText: "Explore Our Capabilities",
      ctaLink: "/services",
      bgImg: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
      align: "right"
    },
    {
      title: "Elevating Business with AI-Driven Solutions",
      desc: "Harness the power of artificial intelligence to automate processes, gain insights, and drive innovation.",
      ctaText: "Discover Our Solutions",
      ctaLink: "/products",
      bgImg: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop",
      align: "left"
    }
  ];

  return (
    <div className="relative w-full h-[600px] md:h-[700px] bg-gray-100">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx} className="h-full">
            <div className="relative h-full w-full flex items-center justify-center">
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{ backgroundImage: `url(${slide.bgImg})` }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="container-default relative z-10">
                <div className={`max-w-2xl ${slide.align === 'right' ? 'ml-auto' : ''}`}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[var(--color-primary)] leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed max-w-xl">
                    {slide.desc}
                  </p>
                  <Button variant="primary" to={slide.ctaLink}>
                    {slide.ctaText}
                  </Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Swiper Styles added globally or via module, targeting .swiper-button-next etc to use theme colors */}
      <style>{`
        .swiper-button-next, .swiper-button-prev {
          color: var(--color-primary);
          background: rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(8px);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        .swiper-button-next:hover, .swiper-button-prev:hover {
          background: rgba(200, 200, 200, 0.4); /* Silver/Gray glass effect */
          backdrop-filter: blur(12px);
          color: var(--color-primary);
          transform: scale(1.1);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          border-color: rgba(255, 255, 255, 0.5);
        }
        .swiper-button-next:after, .swiper-button-prev:after {
          font-size: 18px; /* Smaller font to fit entirely within the 54px circle */
          font-weight: bold;
        }
        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: var(--color-primary);
          opacity: 0.3;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          background: var(--color-secondary);
          opacity: 1;
          width: 24px;
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
}
