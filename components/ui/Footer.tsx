import React from 'react'

const Footer = () => {
    return (
        <>
            <footer className="bg-surface-container border-t border-outline-variant pt-20 pb-10 transition-colors duration-500">
                <div className="max-w-breakpoint-lg mx-auto px-container-padding">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-20">
                        <div className="col-span-2">
                            <span className="font-display-lg text-4xl md:text-5xl tracking-tighter text-primary dark:text-on-surface font-bold">Elara</span>
                            <p className="mt-4 text-on-surface-variant font-body-sm leading-relaxed max-w-xs">Your one-stop destination for premium fashion, fresh grocery, cutting-edge electronics, and home essentials. Experience the future of shopping.</p>
                            <div className="flex gap-4 mt-6">
                                <a className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface transition-colors" href="#">
                                    <img alt="X" className="w-4 h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDShSzap6thjDlPlMx7PZ4e1zNHxUIDKs-YZFCz0lRtAg1bHJJQ2JVNKFLPaiwJcK5t-cnJNLJ7jcCpT4R8-rvJKiM9-kY6sK9IKy05IUsDxbhiRvMhd6FZ3PwXK_A1Qa0e1UhCP-cD0P1s2d_Ovxw7-Fety_TN2-E27UaN-vEJDPU_ArtMcC-87jUcd_5VacynYQYY6hI45nF9QsJAeyFSwM8KWQOME3s7bmBCktEmasPNxWCd7pWdmp6obSWp7qLieNQmQIcr638I" />
                                </a>
                                <a className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface transition-colors" href="#">
                                    <img alt="LinkedIn" className="w-4 h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9wBAPuKSuZLeOBxPJvWBcXI2qsTpqjZCh0us-eSSR7iGStbIU9bhqncFCarZRUXsVxslJxJKzysi0jnesVgphrvqKnwFiNiVicF2CP5HrcpyFaN8v_R18D_U6kCfzP3z9GBTq2PErmkUQE73Km1BWnsk1XsawPOClM9Tz3iQm6eILaynyS2jugjyU9D7xbjIZ2Jhd6WWxgQoBpxot1R9fp1szT7WyhoHnE6PaaqdmDLWrlz-PBAeEbuFiONx-Y6SypKD0qf_5G5bg" />
                                </a>
                                <a className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface transition-colors" href="#">
                                    <img alt="Instagram" className="w-4 h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9VxDgvU8vICZj67CKganv7D6wVmVAbMtZvRf9ylK1Az6Ye60VZHMEPcglV42aa8joIJiXR4WeuLwpMVTYi3IZCbqcFrAPWITozizK0Vc37Ub4vamic8n-WUbZiZg96gj3l9soMY55gBEEW-V_I6fsVOHPYb4I5DVayjQH1CKTNlaHLmimc2NP2XoLBEbBSpy3t-j62F2M-hrPmsquvTMquDFlbfsZsP5peLnyTPARufn_eT6muWCT4WmZLeonY-XkldFZC-a0aknx" />
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-label-caps text-label-caps text-primary mb-6">Shop</h4>
                            <ul className="space-y-4 text-on-surface-variant text-sm">
                                <li><a className="hover:text-secondary transition-colors" href="#">Computers</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Components</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Peripherals</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Audio</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-label-caps text-label-caps text-primary mb-6">Support</h4>
                            <ul className="space-y-4 text-on-surface-variant text-sm">
                                <li><a className="hover:text-secondary transition-colors" href="#">Order Tracking</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Warranty</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Returns</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-label-caps text-label-caps text-primary mb-6">Company</h4>
                            <ul className="space-y-4 text-on-surface-variant text-sm">
                                <li><a className="hover:text-secondary transition-colors" href="#">About Elara</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Careers</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Press Kit</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Sustainability</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-label-caps text-label-caps text-primary mb-6">Legal</h4>
                            <ul className="space-y-4 text-on-surface-variant text-sm">
                                <li><a className="hover:text-secondary transition-colors" href="#">Privacy</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Terms</a></li>
                                <li><a className="hover:text-secondary transition-colors" href="#">Patents</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-outline-variant pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-[12px] text-on-surface-variant">© 2024 Elara Technologies Inc. All rights reserved.</p>
                        <div className="flex gap-6 grayscale opacity-60">
                            <img alt="Visa" className="h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwoTZzrhK0m9MyZZw69nfEI-zSPl7JcS5R5OPdxTwQ2AG62touzfZbAz6G8zSSP0iplVLwORqfZQBZj8k3oxgoqhC0GF-BDspLDzoRcePNGRI9U3N1zFvTdr_x-F5kyWT1eLhqDlLhtVo1-cgfeJpogDuXXr6wuiN2906AHHkIVRkq0-lyxmipn-VQaCKtK_9P5Y66m2G7POe29jcjyPMzxSfny0Y7mKX1FKDcBRk0qwIguHVv67ys6PbHbbDUcAWTuAwIdJvXOewU" />
                            <img alt="Mastercard" className="h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-Yob_mikssRyNOG-kH2LaLgxeNxoTqUKCwFMbXXN70Zw0MsvfWnjdEjsxGBRoEZ7_FytwpgPWGO2BhWzDh1qAsOj6t0Ybzv3FbA9Jnq3BDjmr-cGvfW93tIA-81e6Ys9vIxIj0l5ky9QijM-Iszz6WVM0iEl9UbfL9kd49ufviN3YlswjZywCLCMmg5dpJ619MQXxmumT9TZTc6TLsGwyP3xGulUBrypIpuz9NXO1sMtw5SiSFN81WIQ1_PZWtCDHTSxd5lBpeoOt" />
                            <img alt="Apple Pay" className="h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq-qiGUmkanno9lcRDxHqYKsi4m9f3kSGImyLfVMPgmZcKW4_ojFm_7DbXzAqKfFs4mWRrEjVDjtBpOGaeauZwWkuIiZf8OBqv3ybPuzyi0OVWvXZxZT9L3zpwad0Be7w5bmp7bT1vnx-LQB91SLK3pzTc7kqVcRPvhXbvqhQdt8nDk-Io4qA8hTXg1nDOCAw-2ueUMxZsy4wXulo8MpTz5dp9AWUyH4oOmtQpG0zq1VUfuAhQl7RR00m6ZJ7MXOCPdhrcjEfijmvK" />
                            <img alt="Google Pay" className="h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABSSdNrZx680ziah5Pf4Ism3MSOWH1BL9pAM8e_2FfmFV7kyoVZVjtmNUCe1VtFaaVi9dEfWNQa4x8XD6W1L91aliAL7v-OR2f2iapp9jWli4z34_lpAXk9uvIqTJNaLiaJXnY8vLlpfu7_7nJY_XHApKsJnhLc__ZTNmzLcctwNr95Fxa4bC5-iQyVVAEzccxjkoiyFMyfhgfKi610AiUb9G3VH7U1ODfDUkV4i_3VT2g1zkDqYsUktUr0hA4QuinL1sm61ETi_qI" />
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer