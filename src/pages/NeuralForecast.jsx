import React from 'react';
import { Link } from 'react-router-dom';

export default function NeuralForecast() {
  return (
    <>
      
{/*  Ambient Background  */}
<div className="aurora-blur aurora-cyan"></div>
<div className="aurora-blur aurora-purple"></div>
{/*  Top App Bar  */}
<nav className="sticky top-0 z-50 glass-panel border-b border-outline-variant/10 px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary" data-icon="menu">menu</span>
<span className="font-headline font-bold text-xl tracking-tight holographic-glow">Dự Báo Tài Chính</span>
</div>
<div className="flex items-center gap-6">
<div className="flex flex-col items-end hidden md:flex">
<span className="text-[10px] font-mono text-primary/60 uppercase tracking-widest">Trạng Thái Hệ Thống</span>
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00f0ff]"></span>
<span className="text-xs font-mono">Đã Đồng Bộ AI</span>
</div>
</div>
<span className="material-symbols-outlined text-surface-tint text-3xl" data-icon="account_circle">account_circle</span>
</div>
</nav>
<main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
{/*  Hero: Temporal Trajectory  */}
<section className="relative">
<div className="flex justify-between items-end mb-8">
<div className="space-y-2">
<h2 className="font-headline text-4xl font-light tracking-tighter">Kế Hoạch Tài Sản</h2>
<p className="text-on-surface-variant font-body max-w-md opacity-80">Hình ảnh hóa lộ trình phát triển tài sản trong 24 tháng tới dựa trên mô hình dự báo của Trợ lý AI.</p>
</div>
<div className="flex flex-col items-end font-mono">
<span className="text-primary text-5xl font-bold holographic-glow">250,540,000đ</span>
<span className="text-secondary text-sm tracking-widest">+12.5% Tăng trưởng dự kiến</span>
</div>
</div>
{/*  Main Chart Area  */}
<div className="relative h-[400px] w-full glass-panel rounded-xl overflow-hidden spline-container">
<div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#3b494b 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
{/*  SVG Spline Simulation  */}
<svg className="absolute inset-0 w-full h-full preserve-3d" viewBox="0 0 1000 400">
{/*  Conservative  */}
<path d="M0,350 Q250,340 500,320 T1000,280" fill="none" opacity="0.4" stroke="#d05bff" strokeDasharray="8 4" strokeWidth="2"></path>
{/*  Optimistic  */}
<path d="M0,350 Q250,280 500,150 T1000,40" fill="none" opacity="0.3" stroke="#00f0ff" strokeWidth="1"></path>
<path d="M0,350 Q250,280 500,150 T1000,40" fill="none" filter="blur(8px)" opacity="0.2" stroke="#00f0ff" strokeWidth="4"></path>
{/*  Standard (Primary)  */}
<path d="M0,350 Q250,310 500,220 T1000,120" fill="none" stroke="#dbfcff" strokeWidth="3"></path>
<circle className="animate-pulse" cx="500" cy="220" fill="#00dbe9" r="4"></circle>
<line stroke="rgba(219, 252, 255, 0.1)" strokeDasharray="4 4" x1="500" x2="500" y1="0" y2="400"></line>
</svg>
{/* Floating Data Point */}
<div className="absolute left-[50%] top-[220px] -translate-x-1/2 -translate-y-12 glass-panel px-3 py-1.5 rounded-lg border-primary/20">
<span className="font-mono text-[10px] text-primary block uppercase">Dự Báo Quý 3</span>
<span className="font-mono text-sm font-bold">185,000,000đ</span>
</div>
</div>
{/*  Scenario Architect Slider  */}
<div className="mt-8 flex justify-center">
<div className="glass-panel p-1.5 rounded-full flex gap-1 border-white/5">
<button className="px-6 py-2 rounded-full font-label text-xs uppercase tracking-widest text-on-surface-variant hover:text-white transition-all">TIẾT KIỆM</button>
<button className="px-8 py-2 rounded-full font-label text-xs uppercase tracking-widest bg-primary text-on-primary-fixed font-bold shadow-[0_0_20px_rgba(0,240,255,0.3)]">BÌNH THƯỜNG</button>
<button className="px-6 py-2 rounded-full font-label text-xs uppercase tracking-widest text-on-surface-variant hover:text-white transition-all">PHÁT ĐẠT</button>
</div>
</div>
</section>
{/*  Feature 1: Predictive Insight Cards  */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-8">
<div className="glass-panel p-8 rounded-xl border-l-4 border-l-primary/40 flex flex-col justify-between h-64 hover:bg-surface-container-highest/40 transition-all cursor-pointer group">
<div>
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-primary text-3xl" data-icon="query_stats">query_stats</span>
<span className="font-mono text-[10px] text-primary/60 border border-primary/20 px-2 py-0.5 rounded">AUG 2025</span>
</div>
<h3 className="font-headline text-xl font-medium group-hover:text-primary transition-colors">Đỉnh Điểm Lợi Nhuận</h3>
<p className="text-sm text-on-surface-variant mt-2 font-body">Thuật toán dự báo mức sinh lời cao nhất từ các khoản gửi tiết kiệm.</p>
</div>
<div className="flex items-end justify-between">
<span className="font-mono text-lg text-primary">+18.2%</span>
<span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity" data-icon="arrow_forward">arrow_forward</span>
</div>
</div>
<div className="glass-panel p-8 rounded-xl border-l-4 border-l-secondary/40 flex flex-col justify-between h-64 mt-4 md:-mt-4 hover:bg-surface-container-highest/40 transition-all cursor-pointer group">
<div>
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-secondary text-3xl" data-icon="water_drop">water_drop</span>
<span className="font-mono text-[10px] text-secondary/60 border border-secondary/20 px-2 py-0.5 rounded">OCT 2025</span>
</div>
<h3 className="font-headline text-xl font-medium group-hover:text-secondary transition-colors">Q3 Liquidity Surge</h3>
<p className="text-sm text-on-surface-variant mt-2 font-body">Projected inflow from institutional synthetic assets reaching maturity.</p>
</div>
<div className="flex items-end justify-between">
<span className="font-mono text-lg text-secondary">$1.2M INF</span>
<span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity" data-icon="arrow_forward">arrow_forward</span>
</div>
</div>
<div className="glass-panel p-8 rounded-xl border-l-4 border-l-surface-tint/40 flex flex-col justify-between h-64 hover:bg-surface-container-highest/40 transition-all cursor-pointer group">
<div>
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-surface-tint text-3xl" data-icon="account_balance_wallet">account_balance_wallet</span>
<span className="font-mono text-[10px] text-surface-tint/60 border border-surface-tint/20 px-2 py-0.5 rounded">JAN 2026</span>
</div>
<h3 className="font-headline text-xl font-medium group-hover:text-surface-tint transition-colors">Asset Rebalancing</h3>
<p className="text-sm text-on-surface-variant mt-2 font-body">Optimal window for neural reallocation based on volatility decay.</p>
</div>
<div className="flex items-end justify-between">
<span className="font-mono text-lg text-surface-tint">SYSTEMIC</span>
<span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity" data-icon="arrow_forward">arrow_forward</span>
</div>
</div>
</section>
{/*  Additional Data Grid (Asymmetric)  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-24">
<div className="lg:col-span-8 glass-panel p-8 rounded-xl">
<h4 className="font-headline text-sm uppercase tracking-widest text-primary mb-6">Probability Distribution</h4>
<div className="space-y-6">
<div className="space-y-2">
<div className="flex justify-between font-mono text-xs uppercase">
<span>High Confidence (85%)</span>
<span>$3.2M - $3.8M</span>
</div>
<div className="h-1.5 w-full bg-surface-container-low rounded-full overflow-hidden">
<div className="h-full bg-primary w-[85%] rounded-full shadow-[0_0_10px_#00f0ff]"></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between font-mono text-xs uppercase">
<span>Medium Confidence (42%)</span>
<span>$4.5M - $5.1M</span>
</div>
<div className="h-1.5 w-full bg-surface-container-low rounded-full overflow-hidden">
<div className="h-full bg-surface-tint w-[42%] rounded-full shadow-[0_0_10px_#00dbe9]"></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between font-mono text-xs uppercase">
<span>Low Confidence (12%)</span>
<span>$7.8M+</span>
</div>
<div className="h-1.5 w-full bg-surface-container-low rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[12%] rounded-full shadow-[0_0_10px_#d05bff]"></div>
</div>
</div>
</div>
</div>
<div className="lg:col-span-4 bg-primary text-on-primary-fixed p-8 rounded-xl flex flex-col justify-center items-center text-center space-y-4">
<span className="material-symbols-outlined text-5xl" data-icon="auto_awesome" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
<h4 className="font-headline text-2xl font-bold">Initiate Oracle Hedge</h4>
<p className="font-body text-sm opacity-80">Lock in the 'Standard' trajectory with a decentralized risk-offset protocol.</p>
<button className="w-full py-4 bg-on-primary-fixed text-primary font-label font-bold uppercase tracking-widest rounded-lg hover:scale-[1.02] transition-transform">Execute Strategy</button>
</div>
</section>
</main>
{/*  Bottom Nav Bar  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-outline-variant/10 px-6 py-2">
<div className="max-w-md mx-auto flex justify-between items-center">
<Link to="/asset_vault" className="flex flex-col items-center gap-1 py-2 opacity-50 text-on-surface">
<span className="material-symbols-outlined text-2xl" data-icon="account_balance_wallet">account_balance_wallet</span>
<span className="font-label text-[10px] uppercase tracking-tighter">Ví Tiền</span>
</Link>
<div className="flex flex-col items-center gap-1 py-2 text-primary">
<span className="material-symbols-outlined text-2xl" data-icon="query_stats" style={{ fontVariationSettings: '"FILL" 1' }}>query_stats</span>
<span className="font-label text-[10px] uppercase tracking-tighter font-bold">Dự Báo</span>
</div>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 py-2 opacity-50 text-on-surface">
<span className="material-symbols-outlined text-2xl" data-icon="swap_vert">receipt_long</span>
<span className="font-label text-[10px] uppercase tracking-tighter">Lịch Sử</span>
</Link>
<Link to="/neural_wealth_projection" className="flex flex-col items-center gap-1 py-2 opacity-50 text-on-surface">
<span className="material-symbols-outlined text-2xl" data-icon="inventory_2">event_upcoming</span>
<span className="font-label text-[10px] uppercase tracking-tighter">Mục Tiêu</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 py-2 opacity-50 text-on-surface">
<span className="material-symbols-outlined text-2xl" data-icon="settings">settings</span>
<span className="font-label text-[10px] uppercase tracking-tighter">Cài Đặt</span>
</Link>
</div>
</nav>

    </>
  );
}
