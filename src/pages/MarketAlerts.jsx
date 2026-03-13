import React from 'react';
import { Link } from 'react-router-dom';

export default function MarketAlerts() {
  return (
    <>
      
<div className="aurora-bg"></div>
{/*  Top App Bar  */}
<header className="sticky top-0 z-50 glass-panel px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary cursor-pointer">arrow_back</span>
<h1 className="font-headline text-xl font-bold tracking-tight">Cảnh Báo & Nhắc Nhở</h1>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer">settings</span>
</div>
</header>
<main className="max-w-5xl mx-auto px-6 pt-8 space-y-12">
{/*  Hero: Neural Alert Intensity  */}
<section className="relative flex flex-col items-center justify-center py-12">
<div className="relative w-72 h-72 flex items-center justify-center">
{/*  Outer Ring  */}
<div className="absolute inset-0 rounded-full border border-outline-variant opacity-20 animate-pulse"></div>
{/*  Gauge  */}
<div className="absolute inset-4 rounded-full p-[2px] gauge-gradient opacity-60">
<div className="w-full h-full rounded-full bg-background flex flex-col items-center justify-center text-center p-8">
<span className="text-xs font-label text-primary uppercase tracking-widest mb-1">Cường Độ Chi Tiêu</span>
<span className="text-5xl font-headline font-bold holographic-glow mono-data">72.5</span>
<span className="text-[10px] font-label text-secondary mt-2">MỨC ĐỘ TRUNG BÌNH</span>
</div>
</div>
{/*  Decorative Particles  */}
<div className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full blur-[2px]"></div>
<div className="absolute bottom-10 left-4 w-1 h-1 bg-secondary rounded-full blur-[1px]"></div>
</div>
<div className="mt-8 text-center space-y-2">
<h2 className="font-headline text-2xl font-light">Phân Tích Cảnh Báo AI</h2>
<p className="text-on-surface-variant text-sm max-w-xs mx-auto">Hệ thống AI theo dõi dòng tiền và đưa ra cảnh báo khi bạn chi tiêu vượt định mức hoặc sắp tới kỳ thanh toán.</p>
</div>
</section>
{/*  Section 1: Active Triggers  */}
<section className="space-y-6">
<div className="flex items-center justify-between">
<h3 className="font-headline text-lg font-medium flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-primary-fixed-dim shadow-[0_0_8px_rgba(0,219,233,0.8)]"></span>
                    Cảnh Báo Đang Bật
                </h3>
<span className="text-xs font-label text-on-surface-variant uppercase tracking-wider">3 Cảnh báo đang hoạt động</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/*  Card 1  */}
<div className="glass-panel p-6 rounded-xl relative overflow-hidden group hover:bg-surface-container-high transition-all duration-500">
<div className="absolute -top-12 -right-12 w-24 h-24 bg-primary/5 rounded-full blur-3xl"></div>
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>monitoring</span>
<div className="w-10 h-5 bg-surface-container-highest rounded-full relative cursor-pointer border border-outline-variant/30">
<div className="absolute right-1 top-1 w-3 h-3 bg-primary rounded-full"></div>
</div>
</div>
<div className="space-y-1">
<h4 className="font-headline text-sm text-on-surface-variant uppercase tracking-wide">Chi tiêu &gt; 5tr/ngày</h4>
<p className="mono-data text-2xl font-bold holographic-glow">1,250,000đ</p>
</div>
<div className="mt-4 pt-4 border-t border-outline-variant/10 text-[10px] font-label text-on-surface-variant">
                        CẬP NHẬT 2 GIÂY TRƯỚC
                    </div>
</div>
{/*  Card 2  */}
<div className="glass-panel p-6 rounded-xl relative overflow-hidden group hover:bg-surface-container-high transition-all duration-500 md:translate-y-4">
<div className="absolute -bottom-12 -left-12 w-24 h-24 bg-secondary/5 rounded-full blur-3xl"></div>
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
<div className="w-10 h-5 bg-surface-container-highest rounded-full relative cursor-pointer border border-outline-variant/30">
<div className="absolute right-1 top-1 w-3 h-3 bg-secondary rounded-full"></div>
</div>
</div>
<div className="space-y-1">
<h4 className="font-headline text-sm text-on-surface-variant uppercase tracking-wide">Tâm lý: Mua sắm bốc đồng</h4>
<p className="mono-data text-2xl font-bold text-secondary">65/100</p>
</div>
<div className="mt-4 pt-4 border-t border-outline-variant/10 text-[10px] font-label text-on-surface-variant">
                        PHÂN TÍCH HÀNH VI AI
                    </div>
</div>
{/*  Card 3  */}
<div className="glass-panel p-6 rounded-xl relative overflow-hidden group hover:bg-surface-container-high transition-all duration-500">
<div className="flex justify-between items-start mb-4">
<span className="material-symbols-outlined text-on-surface-variant">waves</span>
<div className="w-10 h-5 bg-surface-container-low rounded-full relative cursor-pointer border border-outline-variant/30">
<div className="absolute left-1 top-1 w-3 h-3 bg-outline rounded-full"></div>
</div>
</div>
<div className="space-y-1">
<h4 className="font-headline text-sm text-on-surface-variant uppercase tracking-wide">Số dư &lt; 2tr đồng</h4>
<p className="mono-data text-2xl font-bold text-on-surface-variant/50">ĐANG TẮT</p>
</div>
<div className="mt-4 pt-4 border-t border-outline-variant/10 text-[10px] font-label text-on-surface-variant">
                        GIÁM SÁT SỐ DƯ VÍ
                    </div>
</div>
</div>
</section>
{/*  Section 2: Neural Condition Architect  */}
<section className="space-y-6">
<h3 className="font-headline text-lg font-medium">Thiết Lập Cảnh Báo Mới</h3>
<div className="glass-panel rounded-xl overflow-hidden">
<div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-outline-variant/10">
{/*  Step 1: Asset Selection  */}
<div className="p-8 space-y-6">
<div className="flex items-center gap-3">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-[10px] font-bold">01</span>
<span className="text-xs font-label uppercase tracking-widest">Hạng Mục & Chỉ Số</span>
</div>
<div className="space-y-3">
<button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-container-highest border border-primary/20">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-sm">attach_money</span>
</div>
<span className="text-sm font-medium">Asset Price</span>
</div>
<span className="material-symbols-outlined text-primary text-sm">check_circle</span>
</button>
<button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors border border-transparent">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-on-surface-variant/10 flex items-center justify-center">
<span className="material-symbols-outlined text-on-surface-variant text-sm">bar_chart</span>
</div>
<span className="text-sm font-medium">Volume Spike</span>
</div>
</button>
<button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors border border-transparent">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-on-surface-variant/10 flex items-center justify-center">
<span className="material-symbols-outlined text-on-surface-variant text-sm">hub</span>
</div>
<span className="text-sm font-medium">On-chain Flux</span>
</div>
</button>
</div>
</div>
{/*  Step 2: Logic Matrix  */}
<div className="p-8 space-y-6 bg-surface-container-lowest/30">
<div className="flex items-center gap-3">
<span className="w-6 h-6 rounded-full bg-outline-variant text-on-surface flex items-center justify-center text-[10px] font-bold">02</span>
<span className="text-xs font-label uppercase tracking-widest">Logic Matrix</span>
</div>
<div className="grid grid-cols-2 gap-3">
<div className="p-4 rounded-xl border border-outline-variant/20 flex flex-col items-center gap-2 hover:border-primary/40 cursor-pointer group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">keyboard_double_arrow_up</span>
<span className="text-[10px] font-label uppercase">Greater Than</span>
</div>
<div className="p-4 rounded-xl border border-primary bg-primary/5 flex flex-col items-center gap-2 cursor-pointer">
<span className="material-symbols-outlined text-primary">keyboard_double_arrow_down</span>
<span className="text-[10px] font-label uppercase">Less Than</span>
</div>
<div className="p-4 rounded-xl border border-outline-variant/20 flex flex-col items-center gap-2 hover:border-primary/40 cursor-pointer group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">percent</span>
<span className="text-[10px] font-label uppercase">Change %</span>
</div>
<div className="p-4 rounded-xl border border-outline-variant/20 flex flex-col items-center gap-2 hover:border-primary/40 cursor-pointer group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">analytics</span>
<span className="text-[10px] font-label uppercase">Deviation</span>
</div>
</div>
</div>
{/*  Step 3: Threshold Input  */}
<div className="p-8 space-y-6">
<div className="flex items-center gap-3">
<span className="w-6 h-6 rounded-full bg-outline-variant text-on-surface flex items-center justify-center text-[10px] font-bold">03</span>
<span className="text-xs font-label uppercase tracking-widest">Threshold</span>
</div>
<div className="space-y-4">
<div className="relative">
<input className="w-full bg-surface-container-lowest border-0 border-b-2 border-primary py-6 text-4xl mono-data font-bold holographic-glow text-center focus:ring-0 focus:outline-none placeholder-outline-variant/50" type="text" value="65,000.00"/>
<div className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary blur-sm opacity-50"></div>
</div>
<div className="flex justify-between text-[10px] font-label text-on-surface-variant uppercase pt-2">
<span>Số tiền hiện tại: 58,150,000đ</span>
<span>Ngưỡng cảnh báo: 80%</span>
</div>
<button className="w-full mt-6 py-4 bg-gradient-to-r from-primary-fixed-dim to-primary-container text-on-primary-fixed font-headline font-bold uppercase tracking-widest rounded-xl hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all">
                                Thiết Lập Ngay
                            </button>
</div>
</div>
</div>
</div>
</section>
{/*  Section 3: Notification Synthesis  */}
<section className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="space-y-6">
<h3 className="font-headline text-lg font-medium">Notification Synthesis</h3>
<div className="glass-panel p-6 rounded-xl space-y-4">
<div className="flex items-center justify-between p-3 rounded-lg bg-surface-container/50 border border-outline-variant/10">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary">notifications_active</span>
<span className="text-sm">Mobile Push Broadcast</span>
</div>
<div className="w-12 h-6 bg-primary rounded-full relative">
<div className="absolute right-1 top-1 w-4 h-4 bg-on-primary rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between p-3 rounded-lg bg-surface-container/50 border border-outline-variant/10">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary">diversity_1</span>
<span className="text-sm">Neural Sync (Direct Interface)</span>
</div>
<div className="w-12 h-6 bg-surface-container-highest rounded-full relative">
<div className="absolute left-1 top-1 w-4 h-4 bg-outline rounded-full"></div>
</div>
</div>
</div>
</div>
<div className="space-y-6">
<h3 className="font-headline text-lg font-medium text-error">Emergency Protocols</h3>
<div className="glass-panel p-6 rounded-xl border-error/20 bg-error-container/5">
<div className="flex items-center gap-4 mb-4">
<div className="w-12 h-12 rounded-xl bg-error-container flex items-center justify-center">
<span className="material-symbols-outlined text-error">lock_reset</span>
</div>
<div>
<p className="text-sm font-bold">Emergency Kill-switch</p>
<p className="text-[10px] text-on-surface-variant uppercase">Automated Asset Liquidation</p>
</div>
</div>
<p className="text-xs text-on-surface-variant mb-6 leading-relaxed">Execute a full position exit if alert intensity crosses the 95th percentile threshold.</p>
<button className="w-full py-3 border border-error/50 text-error font-label text-xs uppercase tracking-widest rounded-lg hover:bg-error-container/20 transition-all">
                        Configure Protocol
                    </button>
</div>
</div>
</section>
</main>
{/*  FAB  */}
<div className="fixed bottom-24 right-8 z-50">
<button className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-[0_8px_32px_rgba(0,240,255,0.3)] hover:scale-110 transition-transform">
<span className="material-symbols-outlined text-3xl">add</span>
</button>
</div>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-outline-variant/10 px-6 py-3">
<div className="max-w-md mx-auto flex justify-between items-center">
<Link to="/" className="flex flex-col items-center gap-1 cursor-pointer group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">home</span>
<span className="text-[10px] font-label text-on-surface-variant group-hover:text-primary">Trang Chủ</span>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 cursor-pointer group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">account_balance_wallet</span>
<span className="text-[10px] font-label text-on-surface-variant group-hover:text-primary">Ví Tiền</span>
</Link>
<div className="flex flex-col items-center gap-1 cursor-pointer">
<div className="relative">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>notifications_active</span>
<span className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full"></span>
</div>
<span className="text-[10px] font-label text-primary">Cảnh Báo</span>
</div>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 cursor-pointer group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">receipt_long</span>
<span className="text-[10px] font-label text-on-surface-variant group-hover:text-primary">Lịch Sử</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 cursor-pointer group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">settings</span>
<span className="text-[10px] font-label text-on-surface-variant group-hover:text-primary">Cài Đặt</span>
</Link>
</div>
</nav>

    </>
  );
}
