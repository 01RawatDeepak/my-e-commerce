'use client'

import React, { useEffect, useState } from 'react'
import {
    HiOutlineShoppingBag,
    HiOutlineTicket,
    HiOutlineTruck,
} from 'react-icons/hi2'
import { TbShirt, TbCarrot, TbDeviceLaptop, TbArmchair } from 'react-icons/tb'

const SALE_END = new Date()
SALE_END.setHours(SALE_END.getHours() + 18)
SALE_END.setMinutes(SALE_END.getMinutes() + 20)

const deals = [
    {
        title: 'Fresh Grocery',
        desc: 'Organic & Daily Essentials',
        discount: 'UP TO 40% OFF',
        icon: TbCarrot,
        color: 'bg-emerald-500',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop',
    },
    {
        title: 'Fashion Trends',
        desc: 'New Season Styles',
        discount: 'MIN 50% OFF',
        icon: TbShirt,
        color: 'bg-rose-500',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Electronics',
        desc: 'Premium Gadgets & Computing',
        discount: 'SAVE $200',
        icon: TbDeviceLaptop,
        color: 'bg-blue-600',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2070&auto=format&fit=crop',
    },
    {
        title: 'Home & Decor',
        desc: 'Modern Comfort for Living',
        discount: 'FLAT 25% OFF',
        icon: TbArmchair,
        color: 'bg-amber-500',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop',
    }
]

function getTimeLeft() {
    const diff = Math.max(0, SALE_END.getTime() - Date.now())
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return { hours, minutes, seconds }
}

export const OfferSection = () => {
    const [time, setTime] = useState(getTimeLeft())

    useEffect(() => {
        const interval = setInterval(() => setTime(getTimeLeft()), 1000)
        return () => clearInterval(interval)
    }, [])

    const pad = (n: number) => n.toString().padStart(2, '0')

    return (
        <section className="py-24 bg-surface-container-low transition-colors duration-300">
            <div className="max-w-breakpoint-lg mx-auto px-container-padding">
                {/* Header with Countdown */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16 px-2">
                    <div className="space-y-3 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
                            <span className="font-label-caps text-xs tracking-widest text-error uppercase font-bold">Limited Time Flash Sale</span>
                        </div>
                        <h2 className="font-display-lg text-4xl md:text-5xl tracking-tight text-primary dark:text-on-surface">Unbeatable Offers.</h2>
                        <p className="text-on-surface-variant font-body-sm max-w-sm">Premium selections across all categories, curated specifically for your lifestyle needs.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        {[
                            { label: 'Hours', value: time.hours },
                            { label: 'Mins', value: time.minutes },
                            { label: 'Secs', value: time.seconds },
                        ].map((unit) => (
                            <div key={unit.label} className="flex flex-col items-center bg-surface-container border border-outline-variant rounded-2xl px-5 py-3 min-w-[80px] shadow-sm">
                                <span className="text-2xl font-bold font-mono text-primary dark:text-on-surface leading-none">{pad(unit.value)}</span>
                                <span className="text-[10px] font-label-caps text-on-surface-variant uppercase mt-1.5 opacity-60 font-bold">{unit.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Deal Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {deals.map((deal) => (
                        <div key={deal.title} className="group relative rounded-[32px] overflow-hidden aspect-[4/5] bg-surface-container border border-outline-variant/30 hover:border-secondary/40 hover:shadow-2xl transition-all duration-500 cursor-pointer">
                            {/* Visual Layer */}
                            <div className="absolute inset-0 z-0">
                                <img 
                                    src={deal.image} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                                    alt={deal.title}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent group-hover:via-black/50 transition-all duration-500"></div>
                            </div>

                            {/* Info Layer */}
                            <div className="absolute inset-0 z-10 p-8 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className={`w-12 h-12 ${deal.color} rounded-2xl flex items-center justify-center text-white shadow-xl shadow-black/20 group-hover:rotate-[360deg] transition-transform duration-700`}>
                                        <deal.icon fontSize="24" />
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                                        <span className="text-[10px] text-white font-bold tracking-widest uppercase">{deal.discount}</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">{deal.discount}</span>
                                        <h3 className="text-2xl font-bold text-white tracking-tight leading-none group-hover:text-primary transition-colors">{deal.title}</h3>
                                    </div>
                                    
                                    <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                        <span className="text-white/60 text-sm">{deal.desc}</span>
                                        <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all transform hover:rotate-[360deg] duration-500">
                                            <HiOutlineShoppingBag className="text-2xl" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Massive Bottom Banner */}
                <div className="mt-8 p-10 rounded-[40px] bg-secondary flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden relative shadow-2xl shadow-secondary/20 group hover:bg-electric-blue transition-colors duration-500">
                    <div className="space-y-4 relative z-10 flex-1 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full border border-white/20 text-white font-bold text-xs uppercase tracking-widest">
                            <HiOutlineTicket fontSize="18" />
                            Mega Clearance Event
                        </div>
                        <h3 className="font-display-lg text-4xl md:text-5xl text-white tracking-tighter leading-none">
                            Save Everywhere. <br />
                            <span className="opacity-50">Style for Everyone.</span>
                        </h3>
                        <p className="text-white/80 max-w-lg">Get flat 70% off on over 10,000 products across fashion, home, and essentials. Free delivery on all clearance orders.</p>
                    </div>

                    <div className="flex flex-col items-center lg:items-end gap-6 relative z-10 shrink-0">
                        <div className="flex items-center gap-4 text-white/90">
                            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
                                <HiOutlineTruck fontSize="20" />
                                <span className="text-xs font-bold font-label-caps tracking-widest">Free Express Shipping</span>
                            </div>
                        </div>
                        <button className="bg-white text-secondary px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all duration-500 shadow-xl group/btn flex items-center gap-4">
                            Explore the Sale
                            <HiOutlineShoppingBag className="text-xl group-hover/btn:translate-x-2 transition-transform" />
                        </button>
                    </div>
                    
                    {/* Decorative Abstract Orb */}
                    <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none group-hover:scale-150 transition-transform duration-1000"></div>
                </div>
            </div>
        </section>
    )
}