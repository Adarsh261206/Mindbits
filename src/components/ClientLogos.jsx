import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function ClientLogos() {
  // Placeholder array for logos
  const logos = Array.from({ length: 8 }, (_, i) => `Client ${i + 1}`);

  return (
    <section className="py-12 border-t border-b border-gray-100 bg-white">
      <div className="container-default">
        <h3 className="text-center text-sm font-bold uppercase tracking-wider text-gray-400 mb-8">
          Trusted by industry leaders across the globe
        </h3>
        
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          className="w-full"
        >
          {logos.map((logo, idx) => (
            <SwiperSlide key={idx}>
              <div className="h-20 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <span className="font-heading font-bold text-xl text-gray-800">{logo}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
