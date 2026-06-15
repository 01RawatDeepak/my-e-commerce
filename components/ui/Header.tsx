'use client'

import React, { useState, useEffect } from 'react'
import { 
    HiMagnifyingGlass, 
    HiOutlineUser, 
    HiOutlineShoppingBag, 
    HiBars3, 
    HiCheckBadge,
    HiXMark,
    HiSun,
    HiMoon
} from 'react-icons/hi2'

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isDarkMode, setIsDarkMode] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    // Handle Scroll for Header background
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Handle Theme Toggle
    const toggleTheme = () => {
        const newMode = !isDarkMode
        setIsDarkMode(newMode)
        if (newMode) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }

    return (
        <>
            <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'shadow-md' : ''}`} id="main-header">
                {/* Search Bar */}
                <div className="bg-surface-container border-b border-outline-variant transition-colors duration-300">
                    <div className="max-w-breakpoint-lg mx-auto h-16 px-container-padding flex justify-between items-center gap-4 md:gap-8">
                        {/* Mobile Menu Icon */}
                        <button 
                            className="block md:hidden text-2xl text-on-surface"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <HiBars3 />
                        </button>

                        <div className="flex items-center gap-4 shrink-0">
                            <span className="font-display-lg text-2xl md:text-display-lg tracking-tighter text-primary font-bold">Elara</span>
                        </div>

                        {/* Search Input */}
                        <div className="flex-1 max-w-2xl relative group hidden sm:block">
                            <input className="w-full h-11 bg-background border border-outline-variant rounded-lg px-12 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-on-surface-variant font-body-sm text-on-surface" placeholder="Search for products, brands and more..." type="text" />
                            <HiMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors text-xl" />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                <kbd className="hidden lg:block text-[10px] font-label-caps bg-surface px-1.5 py-1 rounded border border-outline-variant uppercase">Search</kbd>
                            </div>
                        </div>

                        {/* Action Nav */}
                        <nav className="flex items-center gap-4 md:gap-6">
                            <button 
                                onClick={toggleTheme}
                                className="w-10 h-10 rounded-full bg-background border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container transition-all active:scale-90"
                            >
                                {isDarkMode ? <HiSun className="text-xl" /> : <HiMoon className="text-xl" />}
                            </button>

                            <button className="hidden sm:flex flex-col items-center justify-center text-on-surface hover:text-primary transition-all active:scale-95">
                                <HiOutlineUser className="text-2xl" />
                                <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Login</span>
                            </button>

                            <button className="flex flex-col items-center justify-center text-on-surface hover:text-primary transition-all active:scale-95 relative">
                                <HiOutlineShoppingBag className="text-2xl" />
                                <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest mt-1">Cart</span>
                                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
                            </button>
                        </nav>
                    </div>
                </div>

                {/* Sub-Header Categories */}
                <div className="bg-surface-container border-b border-outline-variant hidden md:block overflow-x-auto hide-scrollbar transition-colors">
                    <div className="max-w-breakpoint-lg mx-auto flex items-center h-10 px-container-padding">
                        <ul className="flex items-center gap-8 whitespace-nowrap text-on-surface">
                            <li className="flex items-center gap-1.5 text-primary font-bold cursor-pointer hover:opacity-80 transition-opacity">
                                <HiBars3 className="text-xl" />
                                <span className="font-label-caps text-[12px] uppercase">Categories</span>
                            </li>
                            {['Electronics', 'Fashion', 'Home', 'Beauty', 'Grocery', 'Appliances'].map(cat => (
                                <li key={cat} className="text-on-surface-variant font-label-caps text-[12px] uppercase hover:text-primary transition-colors cursor-pointer">{cat}</li>
                            ))}
                            <li className="ml-auto flex items-center gap-4">
                                <span className="flex items-center gap-1 text-secondary font-bold cursor-pointer">
                                    <HiCheckBadge className="text-xl" />
                                    <span className="font-label-caps text-[12px] uppercase">Pro Membership</span>
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>

            {/* Mobile Navigation Drawer */}
            <div className={`fixed inset-0 z-[100] transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
                <div className="relative w-[80%] max-w-sm h-full bg-surface-container border-r border-outline-variant shadow-2xl flex flex-col">
                    <div className="h-16 flex items-center justify-between px-6 border-b border-outline-variant">
                        <span className="font-display-lg text-2xl text-primary font-bold">Elara</span>
                        <button onClick={() => setIsMenuOpen(false)} className="text-2xl text-on-surface">
                            <HiXMark />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                        <div>
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">My Account</h4>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-on-surface">
                                    <HiOutlineUser className="text-xl" />
                                    <span className="font-bold">Login / Sign Up</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Top Categories</h4>
                            <ul className="space-y-4">
                                {['Electronics', 'Fashion', 'Home', 'Grocery'].map(cat => (
                                    <li key={cat} className="text-lg font-bold text-on-surface hover:text-primary transition-colors">{cat}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="p-6 border-t border-outline-variant">
                        <div className="bg-secondary/10 p-4 rounded-xl border border-secondary/20 flex items-center gap-4">
                            <HiCheckBadge className="text-2xl text-secondary" />
                            <div>
                                <p className="text-xs font-bold text-on-surface">Elara Pro</p>
                                <p className="text-[10px] text-on-surface-variant">Exclusive deals & free shipping</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
