'use client'

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { HiChevronLeft, HiChevronRight, HiOutlineArrowSmallRight, HiOutlineClock } from 'react-icons/hi2'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'

const recentItems = [
    {
        id: 1,
        name: 'Cryo-Cooling Node v4',
        date: '2h ago',
        category: 'Thermal Management',
        price: '$249',
        image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 2,
        name: 'Hex-Array SSD 2TB',
        date: 'Yesterday',
        category: 'Data Storage',
        price: '$399',
        image: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?q=80&w=1974&auto=format&fit=crop',
    },
    {
        id: 3,
        name: 'Vector Tracking Sensor',
        date: '3 days ago',
        category: 'Optics & Sensing',
        price: '$1,100',
        image: 'https://images.unsplash.com/photo-1616467916326-646357314d4a?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 4,
        name: 'Quantum X-1 Pro',
        date: 'Just now',
        category: 'Computing',
        price: '$1,299',
        image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=1974&auto=format&fit=crop',
    }
]

export const RecentViewSection = () => {
    return (
        <section className="bg-background py-24 relative group/section overflow-hidden transition-colors duration-500">
            <div className="max-w-breakpoint-lg mx-auto px-container-padding">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">

                        <div>
                            <h2 className="font-display-lg text-3xl tracking-tight text-primary dark:text-on-surface">Recent View</h2>
                            <p className="text-[10px] font-label-caps text-on-surface-variant uppercase tracking-[0.2em] opacity-60">You recently viewed these items</p>
                        </div>
                    </div>
                </div>

                {/* Swiper Container */}
                <div className="relative">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={30}
                        slidesPerView={1.2}
                        navigation={{
                            prevEl: '.recent-prev',
                            nextEl: '.recent-next',
                        }}
                        breakpoints={{
                            768: { slidesPerView: 2.2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="overflow-visible"
                    >
                        {recentItems.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="relative bg-surface-container rounded-[40px] border border-outline-variant/30 overflow-hidden aspect-[3/4] group cursor-pointer hover:shadow-2xl hover:border-primary/20 transition-all duration-700">
                                    {/* Card Background Image */}
                                    <div className="absolute inset-0 z-0 bg-surface-container-low transition-all duration-700">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                                        />
                                        {/* Static Header (Visible by default) */}
                                        <div className="absolute top-10 left-10 z-20 group-hover:opacity-0 transition-opacity duration-300">
                                            <h3 className="text-xl font-bold text-on-surface max-w-[80%] leading-tight">{item.name}</h3>
                                            <p className="text-xs text-on-surface-variant mt-2 opacity-60 uppercase tracking-widest">{item.date}</p>
                                        </div>
                                    </div>

                                    {/* Floating Hover Panel (Dark Glassmorphism) */}
                                    <div className="absolute inset-x-6 bottom-6 z-10 p-8 rounded-[32px] bg-black/70 backdrop-blur-3xl border border-white/10 translate-y-32 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out shadow-2xl">
                                        <div className="space-y-6">
                                            <div className="space-y-1">
                                                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">{item.category}</span>
                                                <h3 className="text-2xl font-bold text-white leading-tight">{item.name}</h3>
                                            </div>

                                            <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                                <span className="font-price-lg text-xl text-white font-bold">{item.price}</span>
                                                <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all transform hover:rotate-[360deg] duration-500">
                                                    <HiOutlineArrowSmallRight className="text-2xl" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Buttons */}
                    <button className="recent-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-30 w-14 h-14 rounded-full bg-surface-container border border-outline-variant shadow-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all opacity-0 group-hover/section:opacity-100 group-hover/section:-translate-x-1/2 active:scale-90">
                        <HiChevronLeft className="text-2xl" />
                    </button>
                    <button className="recent-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-30 w-14 h-14 rounded-full bg-surface-container border border-outline-variant shadow-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all opacity-0 group-hover/section:opacity-100 group-hover/section:translate-x-1/2 active:scale-90">
                        <HiChevronRight className="text-2xl" />
                    </button>
                </div>
            </div>
        </section>
    )
}
