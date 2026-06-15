"use client"
import React from 'react'

import { HiArrowRight } from 'react-icons/hi2'

export const Cta = () => {
    return (
        <section className="w-full bg-primary relative overflow-hidden">
            {/* Subtle Pattern Overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            <div className="max-w-breakpoint-lg mx-auto px-container-padding py-16 relative z-10">
                <div className="flex items-center justify-between gap-8 flex-wrap">
                    <div className="flex-1 min-w-[240px] text-white">
                        <p className="font-label-caps text-[11px] uppercase tracking-widest text-white/50 mb-2">
                            Join the club
                        </p>
                        <h2 className="font-display-lg text-headline-lg md:text-[32px] font-bold mb-2">
                            Get 10% off your first order
                        </h2>
                        <p className="text-body-md text-white/60">
                            Sign up for restock alerts, early access, and exclusive drops.
                        </p>
                    </div>

                    <form
                        className="flex gap-3 flex-1 min-w-[280px] max-w-[420px] w-full"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <input
                            type="email"
                            required
                            placeholder="Enter your email"
                            className="flex-1 h-12 rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-white/40 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300"
                        />
                        <button
                            type="submit"
                            className="bg-secondary text-white px-6 h-12 rounded-xl font-bold text-sm hover:bg-white hover:text-primary transition-all duration-300 flex items-center gap-2 whitespace-nowrap group"
                        >
                            Subscribe
                            <HiArrowRight className="text-base group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}