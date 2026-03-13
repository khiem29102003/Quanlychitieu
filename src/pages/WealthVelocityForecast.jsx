import React from 'react';
import { Link } from 'react-router-dom';

export default function WealthVelocityForecast() {
  return (
    <>
      
{/*  Top Navigation Shell  */}
<nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 cyber-glass">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 0' }}>menu</span>
<h1 className="font-headline text-xl font-bold tracking-tight text-primary uppercase">Tốc Độ Tăng Trưởng</h1>
</div>
<div className="flex items-center gap-4">
<div className="hidden md:flex flex-col items-end mr-2">
<span className="text-[10px] font-mono text-outline uppercase tracking-widest">System Status</span>
<span className="text-[10px] font-mono text-primary flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#00dbe9]"></span>
                    TỐI ƯU
                </span>
</div>
<span className="material-symbols-outlined text-on-surface-variant text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>account_circle</span>
</div>
</nav>
{/*  Main Content Canvas  */}
<main className="pt-24 pb-32 px-6 max-w-7xl mx-auto relative">
{/*  Background Decorative Auroras  */}
<div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary opacity-5 rounded-full aurora-blur pointer-events-none"></div>
<div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary opacity-5 rounded-full aurora-blur pointer-events-none"></div>
{/*  Hero Section: Velocity Engine  */}
<section className="mb-16 relative">
<div className="flex flex-col lg:flex-row gap-12 items-center">
{/*  Holographic Radial Visualization  */}
<div className="relative w-full lg:w-1/2 aspect-square flex items-center justify-center">
{/*  Rotating Ring Simulation  */}
<div className="absolute inset-0 border-2 border-primary/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
<div className="absolute inset-8 border border-secondary/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
<div className="absolute inset-20 border-[0.5px] border-outline-variant/30 rounded-full"></div>
{/*  Central Data Core  */}
<div className="text-center z-10">
<p className="font-label text-sm tracking-[0.3em] text-outline uppercase mb-2">Accumulation Velocity</p>
<div className="font-headline text-6xl md:text-8xl font-bold holographic-glow text-primary flex items-baseline justify-center gap-2">
<span className="text-3xl opacity-50 font-mono">đ</span>
<span className="font-mono">142,800</span>
</div>
<p className="font-mono text-secondary text-lg mt-2 tracking-widest">/ HOUR</p>
<div className="mt-8 py-2 px-6 rounded-full border border-primary/20 bg-primary/5 inline-block">
<span className="text-xs font-mono text-primary-fixed uppercase tracking-widest">+12.4% SO VỚI CƠ SỞ</span>
</div>
</div>
{/*  Floating Orbiting Points (Decorative)  */}
<div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#00dbe9]"></div>
<div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-secondary rounded-full shadow-[0_0_15px_#ecb1ff]"></div>
</div>
{/*  Tactical Targets (Asymmetric Side)  */}
<div className="w-full lg:w-1/2 space-y-8">
<header className="mb-8">
<h2 className="font-headline text-4xl font-light text-on-surface">Momentum <span className="text-primary font-bold">Diagnostics</span></h2>
<div className="h-1 w-24 primary-gradient mt-4 rounded-full"></div>
</header>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
<div className="cyber-glass p-6 rounded-xl relative overflow-hidden group">
<div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
<span className="material-symbols-outlined text-4xl">track_changes</span>
</div>
<p className="text-outline text-xs font-label uppercase tracking-widest mb-4">Mục Tiêu Số 1</p>
<p className="font-mono text-2xl text-on-surface mb-1">1,250,000,000đ</p>
<p className="text-primary text-xs font-mono uppercase">Dự kiến: 142 Ngày</p>
</div>
<div className="cyber-glass p-6 rounded-xl border-l-2 border-l-secondary/40">
<p className="text-outline text-xs font-label uppercase tracking-widest mb-4">Dự Báo AI</p>
<p className="font-mono text-2xl text-on-surface mb-1">4,821,040,000đ</p>
<p className="text-secondary text-xs font-mono uppercase">Khi đạt tốc độ tối đa</p>
</div>
</div>
<div className="surface-container-low p-8 rounded-xl border border-outline-variant/10">
<div className="flex justify-between items-center mb-6">
<h3 className="font-headline text-lg">Velocity Distribution</h3>
<span className="material-symbols-outlined text-outline">info</span>
</div>
<div className="space-y-4">
<div>
<div className="flex justify-between text-xs mb-2 font-mono uppercase tracking-tighter">
<span>Passive Flow</span>
<span className="text-primary">64%</span>
</div>
<div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full primary-gradient" style={{ width: '64%' }}></div>
</div>
</div>
<div>
<div className="flex justify-between text-xs mb-2 font-mono uppercase tracking-tighter">
<span>Yield Harvesting</span>
<span className="text-secondary">28%</span>
</div>
<div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary" style={{ width: '28%' }}></div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Momentum Trajectories: Horizontal Scroll Layout  */}
<section className="mb-16">
<h3 className="font-headline text-xl mb-8 tracking-wide text-outline uppercase">Momentum Trajectories</h3>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/*  30-Day Card  */}
<div className="cyber-glass p-8 rounded-xl border-t-2 border-t-primary/30 relative overflow-hidden transition-transform hover:-translate-y-2">
<span className="absolute top-4 right-6 font-mono text-4xl opacity-5">30D</span>
<p className="font-label text-sm uppercase tracking-widest text-primary mb-6">Short Range</p>
<div className="space-y-1">
<p className="text-outline text-xs font-mono uppercase">Projected Gain</p>
<p className="font-mono text-3xl text-on-surface">$102,816</p>
</div>
<div className="mt-8 pt-6 border-t border-outline-variant/10 flex items-center justify-between">
<span className="text-[10px] font-mono uppercase text-outline">Confidence</span>
<span className="text-xs font-mono text-primary">98.2%</span>
</div>
</div>
{/*  90-Day Card (Focused/High Nesting)  */}
<div className="surface-container-highest p-8 rounded-xl ring-1 ring-primary/40 shadow-[0_0_30px_rgba(0,219,233,0.1)] relative transition-transform hover:-translate-y-2">
<div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary-fixed text-[10px] px-3 py-1 rounded-full font-bold tracking-widest uppercase">Crucial Pivot</div>
<p className="font-label text-sm uppercase tracking-widest text-primary-container mb-6">Mid Range</p>
<div className="space-y-1">
<p className="text-outline text-xs font-mono uppercase">Projected Gain</p>
<p className="font-mono text-3xl text-primary">$342,910</p>
</div>
<div className="mt-8 pt-6 border-t border-outline-variant/10 flex items-center justify-between">
<span className="text-[10px] font-mono uppercase text-outline">Confidence</span>
<span className="text-xs font-mono text-primary">84.5%</span>
</div>
</div>
{/*  1-Year Card  */}
<div className="cyber-glass p-8 rounded-xl border-t-2 border-t-secondary/30 relative overflow-hidden transition-transform hover:-translate-y-2">
<span className="absolute top-4 right-6 font-mono text-4xl opacity-5">01Y</span>
<p className="font-label text-sm uppercase tracking-widest text-secondary mb-6">Strategic Orbit</p>
<div className="space-y-1">
<p className="text-outline text-xs font-mono uppercase">Projected Gain</p>
<p className="font-mono text-3xl text-on-surface">$1,684,200</p>
</div>
<div className="mt-8 pt-6 border-t border-outline-variant/10 flex items-center justify-between">
<span className="text-[10px] font-mono uppercase text-outline">Confidence</span>
<span className="text-xs font-mono text-secondary">71.0%</span>
</div>
</div>
</div>
</section>
{/*  Yield Accelerators: Bento Style  */}
<section className="mb-24">
<h3 className="font-headline text-xl mb-8 tracking-wide text-outline uppercase">Velocity Accelerators</h3>
<div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[400px]">
{/*  AI Insight 1  */}
<div className="md:col-span-2 md:row-span-2 cyber-glass p-8 rounded-xl border-l-4 border-l-primary flex flex-col justify-between group cursor-pointer overflow-hidden">
<div className="relative z-10">
<div className="flex items-center gap-3 mb-6">
<span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">auto_awesome</span>
<span className="font-mono text-xs uppercase tracking-tighter text-primary">Oracle Intelligence</span>
</div>
<h4 className="font-headline text-2xl mb-4 group-hover:text-primary transition-colors">DeFi Liquidity Rebalancing</h4>
<p className="text-on-surface-variant text-sm leading-relaxed max-w-sm">
                            System detected a 4.2% yield delta in Protocol Sigma. Reallocating $45k assets could boost hourly velocity by <span className="text-primary font-mono">+$8.40</span>.
                        </p>
</div>
<button className="w-full mt-8 py-4 primary-gradient rounded-lg text-on-primary-fixed font-bold font-label uppercase tracking-widest text-xs transition-all hover:scale-[1.02] shadow-[0_10px_20px_rgba(0,219,233,0.2)]">Execute Shift</button>
{/*  Background pattern  */}
<div className="absolute -bottom-20 -right-20 w-64 h-64 border border-primary/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform"></div>
</div>
{/*  Accelerator 2  */}
<div className="md:col-span-2 md:row-span-1 surface-container p-6 rounded-xl flex items-center justify-between border border-outline-variant/10 hover:border-primary/30 transition-colors">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center">
<span className="material-symbols-outlined text-secondary">rocket_launch</span>
</div>
<div>
<p className="font-headline text-lg">Hyper-Compounding</p>
<p className="text-xs text-outline font-mono uppercase">Estimated Boost: 2.1%</p>
</div>
</div>
<span className="material-symbols-outlined text-outline">chevron_right</span>
</div>
{/*  Accelerator 3  */}
<div className="md:col-span-1 md:row-span-1 surface-container p-6 rounded-xl flex flex-col justify-center border border-outline-variant/10 hover:border-primary/30 transition-colors">
<p className="text-[10px] font-mono uppercase text-outline mb-2">Gas Optimization</p>
<p className="font-headline text-xl text-primary">ACTIVE</p>
</div>
{/*  Accelerator 4  */}
<div className="md:col-span-1 md:row-span-1 surface-container p-6 rounded-xl flex flex-col justify-center border border-outline-variant/10 hover:border-primary/30 transition-colors">
<p className="text-[10px] font-mono uppercase text-outline mb-2">Risk Ceiling</p>
<p className="font-headline text-xl text-secondary">MODERATE</p>
</div>
</div>
</section>
</main>
{/*  Floating Action Button  */}
<div className="fixed bottom-28 right-8 z-[60]">
<button className="w-14 h-14 primary-gradient rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(0,219,233,0.5)] group">
<span className="material-symbols-outlined text-on-primary-fixed group-hover:rotate-12 transition-transform" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
</button>
</div>
{/*  Bottom Navigation Shell  */}
<footer className="fixed bottom-0 left-0 right-0 z-50 px-6 py-4">
<div className="max-w-md mx-auto cyber-glass rounded-full px-6 py-3 flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
<Link to="/" className="flex flex-col items-center gap-1 group text-on-surface">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" style={{ fontVariationSettings: '"FILL" 0' }}>home</span>
<span className="text-[10px] font-label uppercase text-on-surface-variant group-hover:text-primary">Trang Chủ</span>
</Link>
<Link to="/neural_forecast" className="flex flex-col items-center gap-1 group relative text-primary">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>insights</span>
<span className="text-[10px] font-label uppercase text-primary">Dự Báo</span>
<div className="absolute -top-1 w-1 h-1 bg-primary rounded-full"></div>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 group text-on-surface">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" style={{ fontVariationSettings: '"FILL" 0' }}>account_balance_wallet</span>
<span className="text-[10px] font-label uppercase text-on-surface-variant group-hover:text-primary">Ví Tiền</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 group text-on-surface">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" style={{ fontVariationSettings: '"FILL" 0' }}>receipt_long</span>
<span className="text-[10px] font-label uppercase text-on-surface-variant group-hover:text-primary">Lịch Sử</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 group text-on-surface">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" style={{ fontVariationSettings: '"FILL" 0' }}>settings</span>
<span className="text-[10px] font-label uppercase text-on-surface-variant group-hover:text-primary">Cài Đặt</span>
</Link>
</div>
</footer>

    </>
  );
}
