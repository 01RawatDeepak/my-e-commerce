'use client'

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import {
    HiCpuChip,
    HiHomeModern,
    HiEye,
    HiDevicePhoneMobile,
    HiMusicalNote,
    HiCircleStack,
    HiChevronLeft,
    HiChevronRight
} from 'react-icons/hi2'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const categories = [
    { name: 'Computing', icon: HiCpuChip },
    { name: 'Smart Home', icon: HiHomeModern },
    { name: 'Optics', icon: HiEye },
    { name: 'Electronics', icon: HiDevicePhoneMobile },
    { name: 'Audio', icon: HiMusicalNote },
    { name: 'Storage', icon: HiCircleStack },
    { name: 'Wearables', icon: HiDevicePhoneMobile },
    { name: 'Appliances', icon: HiHomeModern }
]

export const CategorySection = () => {
    return (
        <section className="py-16 md:py-24 bg-surface-container select-none transition-colors duration-300" id="categories">
            <div className="max-w-[1440px] mx-auto px-container-padding">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-8">
                    <div className="space-y-4 text-center md:text-left w-full md:w-auto">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <span className="w-8 h-[2px] bg-secondary"></span>
                            <span className="font-label-caps text-xs text-secondary tracking-widest uppercase font-bold">
                                Browse Categories
                            </span>
                        </div>
                        <h2 className="font-display-lg text-4xl md:text-5xl tracking-tight text-on-surface leading-tight">
                            Shop by <br className="hidden md:block" />
                            <span className="text-primary">Department.</span>
                        </h2>
                    </div>

                    {/* Custom Navigation */}
                    <div className="hidden md:flex gap-4">
                        <button className="cat-prev w-12 h-12 rounded-full border border-outline-variant bg-surface flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 active:scale-90 shadow-sm">
                            <HiChevronLeft className="text-xl" />
                        </button>
                        <button className="cat-next w-12 h-12 rounded-full border border-outline-variant bg-surface flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 active:scale-90 shadow-sm">
                            <HiChevronRight className="text-xl" />
                        </button>
                    </div>
                </div>

                {/* Swiper Container */}
                <div className="relative group/swiper">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        spaceBetween={16}
                        slidesPerView={2.5}
                        navigation={{
                            prevEl: '.cat-prev',
                            nextEl: '.cat-next',
                        }}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 3.5, spaceBetween: 20 },
                            768: { slidesPerView: 4.5, spaceBetween: 24 },
                            1024: { slidesPerView: 6, spaceBetween: 30 },
                            1280: { slidesPerView: 7, spaceBetween: 30 },
                        }}
                        className="!pb-12"
                    >
                        {categories.map((cat, i) => (
                            <SwiperSlide key={`${cat.name}-${i}`}>
                                <div className="flex flex-col items-center group cursor-pointer">
                                    {/* Icon Circle */}
                                    <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-background border border-outline-variant flex items-center justify-center mb-4 transition-all duration-500 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(40,116,240,0.15)] group-hover:scale-105 shadow-sm text-on-surface-variant group-hover:text-primary">
                                        <cat.icon className="text-4xl md:text-5xl" />
                                    </div>
                                    <h3 className="font-bold text-xs md:text-sm text-on-surface text-center tracking-tight transition-colors group-hover:text-primary">
                                        {cat.name}
                                    </h3>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}
