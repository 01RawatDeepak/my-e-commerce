'use client'

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import { HiArrowRight, HiTruck, HiShieldCheck, HiArrowPath } from 'react-icons/hi2'

import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

const slides = [
    {
        tag: 'New collection',
        title: ['Gear up for', 'every season'],
        description:
            'Premium outdoor essentials, engineered for comfort and built to last. Free shipping on orders over $50.',
        image:
            'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
        primaryCta: 'Shop now',
        secondaryCta: 'New arrivals',
    },
    {
        tag: 'Summer sale — up to 40% off',
        title: ['Step into', 'comfort.'],
        description:
            'Lightweight footwear designed for all-day wear, indoors or out on the trail.',
        image:
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
        primaryCta: 'Explore footwear',
        secondaryCta: 'View deals',
    },
    {
        tag: 'Limited edition',
        title: ['Travel light,', 'travel smart.'],
        description:
            'Durable bags and accessories made for everyday adventures and weekend escapes.',
        image:
            'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=2070&auto=format&fit=crop',
        primaryCta: 'Shop bags',
        secondaryCta: 'Learn more',
    },
]

export const Hero = () => {
    return (
        <section className="relative w-full overflow-hidden">
            <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                loop
                className="w-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative min-h-[600px] md:min-h-[800px] w-full flex items-center">
                            {/* Background Image */}
                            <div className="absolute inset-0 z-0">
                                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent z-10 transition-colors duration-500"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 transition-colors duration-500"></div>
                                <img
                                    className="w-full h-full object-cover"
                                    src={slide.image}
                                    alt={slide.title.join(' ')}
                                />
                            </div>

                            {/* Content */}
                            <div className="relative z-20 max-w-breakpoint-lg mx-auto w-full px-container-padding py-16 md:py-24">
                                <div className="max-w-2xl space-y-6 md:space-y-8 text-on-surface">
                                    <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full font-label-caps text-[10px] md:text-[11px] uppercase tracking-widest backdrop-blur-md">
                                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                                        {slide.tag}
                                    </span>

                                    <h1 className="font-display-lg text-4xl md:text-display-lg lg:text-[72px] leading-[1.05] tracking-tight">
                                        {slide.title[0]} <br />
                                        <span className="text-primary italic">
                                            {slide.title[1]}
                                        </span>
                                    </h1>

                                    <p className="font-body-md text-on-surface-variant max-w-lg leading-relaxed text-base md:text-lg opacity-90">
                                        {slide.description}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-4 pt-2">
                                        <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-secondary transition-all duration-300 flex items-center gap-2 group shadow-lg shadow-primary/20">
                                            {slide.primaryCta}
                                            <HiArrowRight className="text-lg group-hover:translate-x-1 transition-transform duration-300" />
                                        </button>
                                        <button className="bg-surface-container border border-outline-variant text-on-surface px-8 py-4 rounded-xl font-bold hover:bg-surface transition-all duration-300 backdrop-blur-sm">
                                            {slide.secondaryCta}
                                        </button>
                                    </div>

                                    {/* Trust Badges - Hidden on very small screens */}
                                    <div className="hidden sm:flex flex-wrap items-center gap-8 pt-6">
                                        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                                            <HiTruck className="text-xl text-primary" />
                                            Free shipping over $50
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                                            <HiArrowPath className="text-xl text-primary" />
                                            30-day returns
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                                            <HiShieldCheck className="text-xl text-primary" />
                                            Secure checkout
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom pagination dot styling - place once globally if reused */}
            <style jsx global>{`
                .swiper-pagination {
                    bottom: 32px !important;
                    text-align: left !important;
                    left: 20px !important;
                    width: auto !important;
                }
                @media (min-width: 1280px) {
                    .swiper-pagination {
                        left: calc((100% - 1280px) / 2 + 20px) !important;
                    }
                }
            `}</style>
        </section>
    )
}