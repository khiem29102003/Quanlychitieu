import React from 'react';
import { Link } from 'react-router-dom';

export default function NeuralOptimizationSettings() {
  return (
    <>
      
{/*  Aurora Backgrounds  */}
<div className="aurora-blur w-[500px] h-[500px] bg-primary top-[-10%] left-[-10%] rounded-full"></div>
<div className="aurora-blur w-[600px] h-[600px] bg-secondary-container bottom-[-20%] right-[-10%] rounded-full"></div>
{/*  Top Navigation  */}
<header className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between glass-panel border-b-0">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center overflow-hidden">
<img alt="User Profile" className="w-full h-full object-cover" data-alt="User profile avatar icon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6bsHv8AdDqdlqN6Z6_yJkdlMRXKlKLSJJK_PpBzyolSS6_5QuZWc8fKHYKU90JrapKprpMQeWP-AORelICWA_Vg7dJGvcYbkPClt4wiYJek6GNBAPmiOg3zwkbDdErQ_sMymLGoCluSsYdVuwtg-L4lE0KE6Ev1TeFOyrXlR-Jhv5orQ0eWkr18Kx6z6Zoaa-xjybFUQEhJQCbGPiRQPoy855O8APNw7K4DIbXmicNBhmlwm1Me5iV12zLN7PAOJpF2XiNH2Y_753"/>
</div>
<h1 className="font-headline text-xl font-bold tracking-tight text-on-surface">Cài Đặt AI</h1>
</div>
<div className="flex items-center gap-4">
<button className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 0' }}>notifications</span>
</button>
</div>
</header>
<main className="max-w-7xl mx-auto px-6 py-12 pb-32">
{/*  Hero Section: Title & Branding  */}
<div className="mb-16">
<div className="flex items-baseline gap-2 mb-2">
<span className="font-mono text-primary text-sm tracking-widest uppercase">Giao Thức Hệ Thống</span>
<div className="h-[1px] flex-grow bg-gradient-to-r from-primary/30 to-transparent"></div>
</div>
<h2 className="font-headline text-6xl font-bold neo-gradient-text leading-tight">Sổ Thu Chi AI<br/><span className="text-on-surface/50 font-light">Tối Ưu Hóa Cá Nhân</span></h2>
</div>
<div className="asymmetric-grid">
{/*  Left Column: Primary Logic & Precision  */}
<div className="space-y-8">
{/*  AI Logic Profile  */}
<section className="glass-panel p-8 rounded-xl relative overflow-hidden">
<div className="absolute top-0 right-0 p-4">
<span className="material-symbols-outlined text-primary/20 text-4xl">psychology</span>
</div>
<h3 className="font-headline text-lg font-medium mb-6 flex items-center gap-3">
<span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#00f0ff]"></span>
                        Hồ Sơ Tư Duy AI
                    </h3>
<div className="bg-surface-container-lowest p-1 rounded-full flex border border-outline-variant/30">
<button className="flex-1 py-3 px-4 rounded-full font-label text-sm font-medium text-on-surface-variant hover:text-on-surface transition-all">An Toàn</button>
<button className="flex-1 py-3 px-4 rounded-full font-label text-sm font-medium text-on-surface-variant hover:text-on-surface transition-all">Cân Bằng</button>
<button className="flex-1 py-3 px-4 rounded-full font-label text-sm font-medium text-on-surface-variant hover:text-on-surface transition-all">Mạnh Mẽ</button>
<button className="flex-1 py-3 px-4 rounded-full font-label text-sm font-bold bg-primary text-on-primary-fixed shadow-[0_0_15px_rgba(0,240,255,0.4)]">Chế độ AI</button>
</div>
<p className="mt-4 text-sm text-on-surface-variant font-light max-w-md">Chế độ AI sẽ tự động phân tích hành vi chi tiêu của bạn và đưa ra các đề xuất tiết kiệm tối ưu nhất.</p>
</section>
{/*  Neural Precision Sliders  */}
<section className="glass-panel p-8 rounded-xl">
<h3 className="font-headline text-lg font-medium mb-8">Neural Precision</h3>
<div className="space-y-10">
{/*  Slider Item 1  */}
<div className="space-y-4">
<div className="flex justify-between items-end">
<label className="font-label text-sm text-on-surface-variant tracking-wider uppercase">Ngưỡng Chi Tiêu</label>
<span className="font-mono text-primary text-lg">0.82<span className="text-xs opacity-50 ml-1">σ</span></span>
</div>
<input className="w-full glass-slider appearance-none bg-transparent" type="range" value="82"/>
</div>
{/*  Slider Item 2  */}
<div className="space-y-4">
<div className="flex justify-between items-end">
<label className="font-label text-sm text-on-surface-variant tracking-wider uppercase">Độ Sâu Phân Tích</label>
<span className="font-mono text-primary text-lg">14<span className="text-xs opacity-50 ml-1">LY</span></span>
</div>
<input className="w-full glass-slider appearance-none bg-transparent" type="range" value="65"/>
</div>
{/*  Slider Item 3  */}
<div className="space-y-4">
<div className="flex justify-between items-end">
<label className="font-label text-sm text-on-surface-variant tracking-wider uppercase">Processing Power</label>
<span className="font-mono text-primary text-lg">94<span className="text-xs opacity-50 ml-1">%</span></span>
</div>
<input className="w-full glass-slider appearance-none bg-transparent" type="range" value="94"/>
</div>
</div>
</section>
</div>
{/*  Right Column: Autonomy & Health  */}
<div className="space-y-8">
{/*  System Health Visualization  */}
<section className="glass-panel p-8 rounded-xl bg-gradient-to-br from-surface-container-highest/20 to-transparent">
<div className="flex justify-between items-start mb-12">
<div>
<h3 className="font-headline text-lg font-medium">Neural Sync</h3>
<p className="font-mono text-xs text-secondary-fixed-dim">Uptime: 99.999%</p>
</div>
<div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_#00f0ff] animate-pulse"></div>
</div>
<div className="relative h-32 flex items-center justify-center">
{/*  Abstract Waveform Visualization  */}
<div className="absolute inset-0 flex items-center justify-around px-4">
<div className="w-1 bg-primary/20 h-12 rounded-full"></div>
<div className="w-1 bg-primary/40 h-20 rounded-full"></div>
<div className="w-1 bg-primary/60 h-28 rounded-full"></div>
<div className="w-1 bg-primary h-16 rounded-full"></div>
<div className="w-1 bg-primary/70 h-24 rounded-full"></div>
<div className="w-1 bg-primary/40 h-10 rounded-full"></div>
<div className="w-1 bg-primary/10 h-14 rounded-full"></div>
</div>
<span className="font-mono text-4xl text-on-surface font-light z-10 tracking-tighter">98.4<span className="text-xl opacity-30">hz</span></span>
</div>
<div className="mt-8 pt-6 border-t border-outline-variant/20 flex justify-between items-center">
<span className="text-xs font-mono text-on-surface-variant">NODE: 0x4F92...E2</span>
<span className="text-xs font-mono text-secondary">ACTIVE PROTOCOL</span>
</div>
</section>
{/*  Autonomous Execution  */}
<section className="glass-panel p-8 rounded-xl">
<h3 className="font-headline text-lg font-medium mb-6">Autonomous Systems</h3>
<div className="space-y-6">
{/*  Toggle Item 1  */}
<div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
<div>
<p className="font-label text-sm font-medium">Auto-Rebalancing</p>
<p className="text-xs text-on-surface-variant">Real-time asset equilibrium</p>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked="" className="sr-only peer" type="checkbox"/>
<div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary/20 peer-checked:after:shadow-[0_0_8px_#00f0ff]"></div>
</label>
</div>
{/*  Toggle Item 2  */}
<div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
<div>
<p className="font-label text-sm font-medium">Smart Tax Harvesting</p>
<p className="text-xs text-on-surface-variant">Algorithmic loss optimization</p>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input checked="" className="sr-only peer" type="checkbox"/>
<div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary/20 peer-checked:after:shadow-[0_0_8px_#00f0ff]"></div>
</label>
</div>
{/*  Toggle Item 3  */}
<div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/10 opacity-60">
<div>
<p className="font-label text-sm font-medium">Neural Governance</p>
<p className="text-xs text-on-surface-variant">Auto-vote on DAO proposals</p>
</div>
<label className="relative inline-flex items-center cursor-not-allowed">
<input className="sr-only peer" disabled="" type="checkbox"/>
<div className="w-11 h-6 bg-surface-container-highest rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-outline after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
</label>
</div>
</div>
</section>
</div>
</div>
</main>
{/*  Floating Action Button  */}
<div className="fixed bottom-24 right-8 z-50">
<button className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-[0_0_20px_rgba(0,240,255,0.5)] active:scale-95 transition-transform">
<span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
</button>
</div>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-0 left-0 right-0 glass-panel border-t border-outline-variant/20 z-40">
<div className="max-w-md mx-auto flex justify-between px-6 py-4">
<Link className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors" to="/">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 0' }}>home</span>
<span className="font-label text-[10px] tracking-widest uppercase">Trang Chủ</span>
</Link>
<Link className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors" to="/neural_forecast">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 0' }}>timeline</span>
<span className="font-label text-[10px] tracking-widest uppercase">Dự Báo</span>
</Link>
<Link className="flex flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors" to="/asset_vault">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 0' }}>account_balance_wallet</span>
<span className="font-label text-[10px] tracking-widest uppercase">Ví Tiền</span>
</Link>
<Link className="flex flex-col items-center gap-1 text-primary" to="/neural_optimization_settings">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>settings</span>
<span className="font-label text-[10px] tracking-widest uppercase">Cài Đặt</span>
</Link>
</div>
</nav>
{/*  Background Decoration Grid  */}
<div className="fixed inset-0 pointer-events-none z-[-2] opacity-5">
<div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #00f0ff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
</div>

    </>
  );
}
