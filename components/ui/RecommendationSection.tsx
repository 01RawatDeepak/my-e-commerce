import React from 'react'
import { HiPlus, HiChevronLeft, HiChevronRight, HiOutlineShoppingBag } from 'react-icons/hi2'

const products = [
    {
        id: 1,
        brand: 'Logitech G',
        name: 'Precision Wireless Mouse v2',
        price: '$129.00',
        status: 'Low Stock',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 2,
        brand: 'Keychron',
        name: 'Mechanical Pro K8 Keyboard',
        price: '$189.00',
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 3,
        brand: 'Sony Alpha',
        name: '85mm f/1.4 G-Master Lens',
        price: '$1,799.00',
        image: 'https://images.unsplash.com/photo-1617005851412-887754b20719?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 4,
        brand: 'Apple',
        name: 'iPad Pro M2 12.9"',
        price: '$1,099.00',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=2030&auto=format&fit=crop'
    },
    {
        id: 5,
        brand: 'Nothing',
        name: 'Ear (Stick) Wireless',
        price: '$99.00',
        image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=2070&auto=format&fit=crop'
    }
]

export const RecommendationSection = () => {
    return (
        <section className="bg-background py-24 transition-colors duration-300">
            <div className="max-w-breakpoint-lg mx-auto px-container-padding">
                <div className="flex items-center justify-between mb-12">
                    <div className="space-y-1">
                        <h2 className="font-display-lg text-3xl md:text-4xl text-on-surface tracking-tight">Best Suggestions <span className="text-primary italic">for You.</span></h2>
                        <p className="text-on-surface-variant text-sm font-body-md opacity-70">Highly curated products based on your interest</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-all active:scale-95">
                            <HiChevronLeft className="text-xl" />
                        </button>
                        <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-all active:scale-95">
                            <HiChevronRight className="text-xl" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-12">
                    {products.map((product) => (
                        <div key={product.id} className="group cursor-pointer space-y-4">
                            <div className="aspect-square bg-surface-container-low rounded-2xl relative overflow-hidden">
                                <img 
                                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" 
                                    src={product.image} 
                                    alt={product.name} 
                                />
                                <button className="absolute bottom-4 right-4 bg-surface-container text-on-surface w-11 h-11 rounded-full shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center hover:bg-primary hover:text-white border border-outline-variant/10">
                                    <HiOutlineShoppingBag className="text-xl" />
                                </button>
                                {product.status && (
                                    <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full border border-outline-variant/20">
                                        <span className="text-[10px] font-bold text-error uppercase tracking-wider">{product.status}</span>
                                    </div>
                                )}
                            </div>
                            
                            <div className="space-y-1 px-1">
                                <span className="text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest block opacity-60">
                                    {product.brand}
                                </span>
                                <h3 className="font-bold text-on-surface line-clamp-1 group-hover:text-primary transition-colors duration-300 text-sm md:text-base">
                                    {product.name}
                                </h3>
                                <div className="pt-1">
                                    <span className="font-price-lg text-lg text-primary dark:text-secondary opacity-90">{product.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
