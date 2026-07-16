import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

export default function TestimonialCarousel({ testimonials }) {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={24}
      slidesPerView={1}
      breakpoints={{ 768: { slidesPerView: 2 } }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="pb-6"
    >
      {testimonials.map((t) => (
        <SwiperSlide key={t.name}>
          <figure className="flex h-full flex-col gap-2 rounded-lg bg-surface p-3 shadow-soft">
            <Quote className="text-primary/40" size={32} />
            <blockquote className="flex-1 text-base text-slate-700">"{t.quote}"</blockquote>
            <figcaption className="flex items-center gap-1.5">
              <img src={t.avatar} alt={t.name} className="h-6 w-6 rounded-full object-cover" />
              <div>
                <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
