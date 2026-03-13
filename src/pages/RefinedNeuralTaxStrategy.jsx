import React from 'react';
import { Link } from 'react-router-dom';

export default function RefinedNeuralTaxStrategy() {
  return (
    <>
      
{/*  Top Navigation Bar  */}
<header className="sticky top-0 z-50 glass-panel border-b-0">
<div className="px-6 h-16 flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary" data-icon="menu">menu</span>
<h1 className="font-headline font-bold text-lg tracking-tight">Chiến Lược Tối Ưu Phí Nâng Cao</h1>
</div>
<span className="material-symbols-outlined text-outline" data-icon="account_circle">account_circle</span>
</div>
</header>
<main className="px-6 py-8 pb-32 space-y-12 max-w-lg mx-auto relative">
<div className="aurora-blur top-20 -left-20"></div>
<div className="aurora-blur bottom-0 -right-20" style={{ background: 'radial-gradient(circle, rgba(208, 91, 255, 0.1) 0%, transparent 70%)' }}></div>
{/*  Section 1: Tax Liability Hologram  */}
<section className="relative">
<div className="flex flex-col items-center text-center">
<div className="relative w-72 h-72 mb-8">
<div className="absolute inset-0 flex items-center justify-center hologram-glow">
<svg className="w-full h-full transform -rotate-90 scale-110" viewBox="0 0 100 100">
<circle cx="50" cy="50" fill="none" r="48" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="1"></circle>
<circle cx="50" cy="50" fill="none" r="45" stroke="rgba(0, 240, 255, 0.1)" strokeWidth="4"></circle>
<circle cx="50" cy="50" fill="none" r="45" stroke="url(#cyan-gradient)" strokeDasharray="283" stroke-dashoffset="60" strokeLinecap="round" strokeWidth="4"></circle>
<circle className="node-path" cx="50" cy="50" fill="none" r="38" stroke="rgba(208, 91, 255, 0.1)" strokeWidth="2"></circle>
<circle cx="50" cy="50" fill="none" r="35" stroke="rgba(208, 91, 255, 0.1)" strokeWidth="6"></circle>
<circle cx="50" cy="50" fill="none" r="35" stroke="url(#purple-gradient)" strokeDasharray="220" stroke-dashoffset="110" strokeLinecap="round" strokeWidth="6"></circle>
<defs>
<linearGradient id="cyan-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" style={{ stopColor: '#00f0ff', stopOpacity: '1' }}></stop>
<stop offset="100%" style={{ stopColor: '#00dbe9', stopOpacity: '1' }}></stop>
</linearGradient>
<linearGradient id="purple-gradient" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" style={{ stopColor: '#d05bff', stopOpacity: '1' }}></stop>
<stop offset="100%" style={{ stopColor: '#ecb1ff', stopOpacity: '1' }}></stop>
</linearGradient>
</defs>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="text-[10px] uppercase tracking-[0.3em] text-outline font-headline mb-1">Ma Trận Thuế & Chi Phí</span>
<span className="font-headline text-5xl font-bold text-primary mono-glow tabular-nums">42.805.000đ</span>
<div className="mt-3 flex flex-col items-center">
<div className="flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-secondary" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
<span className="text-secondary font-mono text-sm font-bold tracking-tight">-12.400.000đ Dự kiến giảm.</span>
</div>
<span className="text-[9px] font-mono text-primary-fixed-dim uppercase tracking-[0.1em] mt-1">+14.2% Hiệu quả tối ưu dự kiến</span>
</div>
</div>
</div>
</div>
<div className="space-y-2">
<h2 className="font-headline text-2xl font-light">Đang Tối Ưu Hóa</h2>
<p className="text-sm text-outline max-w-xs mx-auto">AI đã xác định được 4 phương án giúp bạn tiết kiệm chi phí tối đa.</p>
</div>
</div>
</section>
{/*  Section 2: Harvesting Matrix  */}
<section className="space-y-6">
<div className="flex items-center justify-between">
<h3 className="font-headline text-lg font-medium tracking-wide">Danh Mục Cắt Giảm</h3>
<span className="text-xs font-mono text-primary opacity-60">REFRESH_SYNC: OK</span>
</div>
<div className="grid grid-cols-1 gap-4">{/*  ETH Node  */}
<div className="glass-panel p-5 rounded-xl border-l-2 border-l-primary/40 flex items-center justify-between relative overflow-hidden group">
<div className="flex items-center gap-4 relative z-10">
<div className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center border border-primary/20">
<span className="material-symbols-outlined text-primary" data-icon="currency_eth">currency_eth</span>
</div>
<div>
<div className="flex items-center gap-2 mb-0.5">
<p className="text-xs text-outline font-headline tracking-wider uppercase">ETH-L1 Node</p>
<span className="px-1.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[8px] font-bold text-primary tracking-widest uppercase">Ready</span>
</div>
<p className="font-mono text-error font-medium text-sm">-$5,120.25</p>
</div>
</div>
<div className="text-right relative z-10">
<p className="text-[9px] text-outline uppercase mb-0.5 tracking-tighter">Potential Credit</p>
<p className="font-mono text-primary-fixed-dim mono-glow font-bold text-base">+$1,536.07</p>
</div>
</div>
{/*  WBTC Node  */}
<div className="glass-panel p-5 rounded-xl border-l-2 border-l-secondary/40 flex items-center justify-between relative overflow-hidden group translate-x-1">
<div className="flex items-center gap-4 relative z-10">
<div className="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center border border-secondary/20">
<span className="material-symbols-outlined text-secondary" data-icon="currency_bitcoin">currency_bitcoin</span>
</div>
<div>
<div className="flex items-center gap-2 mb-0.5">
<p className="text-xs text-outline font-headline tracking-wider uppercase">WBTC Vault</p>
<span className="px-1.5 py-0.5 rounded-full bg-secondary/10 border border-secondary/20 text-[8px] font-bold text-secondary tracking-widest uppercase animate-pulse">Optimizing</span>
</div>
<p className="font-mono text-error font-medium text-sm">-$12,450.00</p>
</div>
</div>
<div className="text-right relative z-10">
<p className="text-[9px] text-outline uppercase mb-0.5 tracking-tighter">Potential Credit</p>
<p className="font-mono text-primary-fixed-dim mono-glow font-bold text-base">+$3,735.00</p>
</div>
</div></div>
</section>
{/*  Section 3: Strategic Allocation  */}
<section className="space-y-6">
<h3 className="font-headline text-lg font-medium tracking-wide">Strategic Re-Allocation</h3>
<div className="space-y-4">{/*  Re-Allocation Card 1  */}
<div className="glass-panel p-6 rounded-xl border-t border-white/5">
<div className="flex justify-between items-start mb-4">
<h4 className="font-headline font-bold text-primary text-sm uppercase tracking-widest">High-Yield Relocation</h4>
<span className="material-symbols-outlined text-primary-container text-lg animate-pulse" data-icon="bolt">bolt</span>
</div>
<div className="flex items-center justify-between gap-2 mb-4">
<div className="flex-1 p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/10 text-center">
<p className="text-[8px] uppercase text-outline mb-1 font-mono">Source Node</p>
<p className="text-xs font-bold font-headline text-on-surface">Taxable Wallet</p>
</div>
<span className="material-symbols-outlined text-outline/40" data-icon="arrow_forward">arrow_forward</span>
<div className="flex-1 p-3 rounded-lg bg-primary/5 border border-primary/20 text-center">
<p className="text-[8px] uppercase text-primary mb-1 font-mono">Target Node</p>
<p className="text-xs font-bold font-headline text-primary">Roth-IRA Node</p>
</div>
</div>
<p className="text-xs text-on-surface-variant leading-relaxed mb-4">Auto-balancing dividend-heavy nodes to mitigate <span className="text-primary font-mono">15%</span> tax drag.</p>
<div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center">
<span className="text-[9px] font-mono uppercase tracking-[0.2em] text-outline">Projected Alpha</span>
<span className="text-primary font-mono font-bold">+4.2% APY</span>
</div>
</div>
{/*  Re-Allocation Card 2  */}
<div className="glass-panel p-6 rounded-xl border-t border-white/5">
<div className="flex justify-between items-start mb-4">
<h4 className="font-headline font-bold text-secondary text-sm uppercase tracking-widest">Bond Substitution</h4>
<span className="material-symbols-outlined text-secondary/40 text-lg" data-icon="swap_calls">swap_calls</span>
</div>
<div className="flex items-center justify-between gap-2 mb-4">
<div className="flex-1 p-3 rounded-lg bg-surface-container-lowest border border-outline-variant/10 text-center">
<p className="text-[8px] uppercase text-outline mb-1 font-mono">Source Node</p>
<p className="text-xs font-bold font-headline text-on-surface uppercase">Corp. Bonds</p>
</div>
<span className="material-symbols-outlined text-outline/40" data-icon="arrow_forward">arrow_forward</span>
<div className="flex-1 p-3 rounded-lg bg-secondary/5 border border-secondary/20 text-center">
<p className="text-[8px] uppercase text-secondary mb-1 font-mono">Target Node</p>
<p className="text-xs font-bold font-headline text-secondary uppercase">Muni-Links</p>
</div>
</div>
<p className="text-xs text-on-surface-variant leading-relaxed">Swapping <span className="text-on-surface font-mono">$50k</span> position to eliminate Federal tax exposure.</p>
<button className="w-full mt-4 py-3 rounded-lg bg-surface-container-highest/50 text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-surface-bright transition-all border border-outline-variant/30 mono-glow">Initialize Risk Analysis</button>
</div></div>
</section>
{/*  Section 4: Actions  */}
<div className="pt-4 flex gap-4">
<button className="flex-1 h-14 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center gap-2 group transition-all active:scale-95 shadow-lg shadow-primary/10">
<span className="material-symbols-outlined text-on-primary-fixed group-hover:rotate-12 transition-transform" data-icon="auto_awesome" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
<span className="font-headline font-bold text-on-primary-fixed tracking-wide">Tối Ưu Toàn Bộ</span>
</button>
</div>
</main>
{/*  Floating Action Button  */}
<div className="fixed bottom-24 right-6 z-50">
<button className="w-16 h-16 rounded-full bg-primary-container text-on-primary-fixed shadow-[0_0_30px_rgba(0,240,255,0.6)] flex items-center justify-center hover:scale-110 active:scale-90 transition-transform border border-white/20">
<span className="material-symbols-outlined text-2xl" data-icon="auto_awesome">auto_awesome</span>
</button>
</div>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-0 left-0 right-0 glass-panel border-t-0 py-3 px-6 z-50">
<div className="flex items-center justify-between max-w-lg mx-auto">
<Link to="/" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline" data-icon="home">home</span>
<span className="text-[10px] font-headline text-outline">Trang Chủ</span>
</Link>
<Link to="/neural_portfolio_audit" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-primary-fixed-dim" data-icon="insights" style={{ fontVariationSettings: '"FILL" 1' }}>insights</span>
<span className="text-[10px] font-headline text-primary-fixed-dim">Phân Tích</span>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline" data-icon="storefront">payments</span>
<span className="text-[10px] font-headline text-outline">Ví Tiền</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline" data-icon="swap_horiz">receipt_long</span>
<span className="text-[10px] font-headline text-outline">Lịch Sử</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline" data-icon="psychology">settings</span>
<span className="text-[10px] font-headline text-outline">Cài Đặt</span>
</Link>
</div>
</nav>
{/*  Background Decoration  */}
<div className="fixed inset-0 pointer-events-none -z-10 opacity-30">
<div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-secondary blur-[120px] rounded-full mix-blend-screen"></div>
<div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-primary blur-[150px] rounded-full mix-blend-screen"></div>
</div>

    </>
  );
}
