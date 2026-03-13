import React from 'react';
import { Link } from 'react-router-dom';

export default function OracleFinanceAiOracleSidebar() {
  return (
    <>
      
{/*  Aurora Background Elements  */}
<div className="aurora-blur bg-primary-container top-[-10%] left-[-10%]"></div>
<div className="aurora-blur bg-secondary-container bottom-[-10%] right-[-10%]"></div>
{/*  Navigation Drawer  */}
<aside className="fixed left-0 top-0 h-full w-80 cyber-glass border-r border-primary/20 z-[100] flex flex-col p-8 backdrop-blur-[40px] shadow-[20px_0_50px_rgba(0,0,0,0.5)]">
<div className="mb-12 flex items-center gap-3">
<div className="w-2 h-8 bg-primary shadow-[0_0_15px_rgba(0,240,255,0.8)]"></div>
<h2 className="font-headline text-2xl font-bold tracking-[0.2em] text-primary uppercase">Trợ Lý AI</h2>
</div>
<div className="flex-1 space-y-10">
{/*  Wealth Projection Section  */}
<section>
<h3 className="font-headline text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mb-4">Dự Báo Tài Chính</h3>
<div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 relative group overflow-hidden">
<div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-all"></div>
<div className="relative">
<p className="mono-nums text-4xl font-bold text-primary drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]">+12.0%</p>
<p className="font-mono text-[10px] text-on-surface-variant mt-2">DỰ KIẾN TĂNG TRƯỞNG QUÝ 4</p>
</div>
</div>
</section>
{/*  Neural Optimization Section  */}
<section>
<h3 className="font-headline text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mb-4">Tối Ưu Hóa Chi Tiêu</h3>
<div className="space-y-4">
<div className="flex justify-between items-end">
<span className="font-headline text-xs text-on-surface">Hiệu Quả Chi Tiêu</span>
<span className="font-mono text-xs text-primary">94%</span>
</div>
<div className="h-[2px] w-full bg-white/5">
<div className="h-full bg-primary shadow-[0_0_10px_#00F0FF] w-[94%]"></div>
</div>
<p className="text-[11px] text-on-surface-variant leading-relaxed">
<span className="text-primary">●</span> Đang tối ưu hóa chi tiêu. Phát hiện 240,000đ từ các dịch vụ đăng ký không cần thiết.
        </p>
</div>
</section>
{/*  Market Sentiment  */}
<section>
<h3 className="font-headline text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mb-4">Tâm Lý Thị Trường</h3>
<div className="flex items-center gap-4">
<div className="flex-1 h-12 flex items-center justify-center border border-white/10 rounded-lg group hover:border-primary/50 cursor-pointer transition-all">
<span className="material-symbols-outlined text-primary group-hover:animate-pulse">radar</span>
</div>
<div className="flex-1 h-12 flex items-center justify-center border border-white/10 rounded-lg group hover:border-secondary/50 cursor-pointer transition-all">
<span className="material-symbols-outlined text-secondary group-hover:scale-110">hub</span>
</div>
</div>
</section>
</div>
{/*  Bottom Interactive Orb  */}
<div className="mt-auto">
<div className="p-6 rounded-3xl cyber-glass border border-primary/20 relative group cursor-pointer hover:border-primary/40 transition-all">
<div className="absolute inset-0 bg-primary/5 rounded-3xl"></div>
<div className="relative flex items-center gap-4">
<div className="relative flex items-center justify-center">
<div className="absolute inset-0 bg-primary/30 blur-xl animate-pulse rounded-full"></div>
<div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary animate-spin-slow flex items-center justify-center z-10">
<span className="material-symbols-outlined text-on-primary-fixed text-lg" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
</div>
</div>
<div>
<p className="font-headline text-[10px] tracking-[0.2em] text-primary uppercase">Đang Hoạt Động</p>
<p className="font-mono text-[9px] text-on-surface-variant">ĐỘ TRỄ: 4ms</p>
</div>
</div>
</div>
</div>
</aside>
{/*  Main Content Area  */}
<main className="ml-72 p-8 pb-32">
{/*  Top App Bar  */}
<header className="flex items-center justify-between mb-12">
<div className="flex items-center gap-6">
<div className="w-12 h-12 rounded-full border-2 border-primary/30 p-1">
<img alt="User Profile" className="w-full h-full rounded-full object-cover" data-alt="Futuristic user profile avatar with neon accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDguD86R7gx1pMnq9kTu3y5MVkCpbIKcp7urqemmPcABYjABGgoOJKUDvZaPnhSFM1m0zApuvcARZJhJ41bIpTt2G4dShixqNYSYOuyNcc9djgn5RME0k3SEgQsGjIyfZJxfIWeRQwoscK0mqxkkJk7AVq4r6el_ye5XmEnOYNVrB1pWwHNFGFw1D81ox4A6iGGmj6NHdXLXx0AdPL8Zc6tcRMDyvbsbyD70lAHi7FJPHn7TRh8A6aNi0G1Xd8Bgb071NIpEkzEB6KS"/>
</div>
<div>
<Link to="/" className="hover:opacity-80 transition-opacity"><h1 className="font-headline text-3xl font-light text-on-surface">Quản Lý Tài Chính</h1></Link>
<p className="text-on-surface-variant text-sm tracking-wider uppercase">Danh Mục / Thông Minh / Hiệu Quả</p>
</div>
</div>
<div className="flex items-center gap-4">
<button className="w-12 h-12 flex items-center justify-center rounded-xl cyber-glass text-on-surface-variant hover:text-primary transition-all">
<span className="material-symbols-outlined">notifications</span>
</button>
</div>
</header>
{/*  Bento Grid Layout  */}
<div className="grid grid-cols-12 gap-8 items-start">
{/*  Holographic Centerpiece (The Chart)  */}
<div className="col-span-12 lg:col-span-8 cyber-glass rounded-full p-10 relative overflow-hidden h-[500px] border border-primary/10">
<div className="absolute top-0 right-0 p-8 text-right z-10">
<p className="font-label text-on-surface-variant text-sm uppercase tracking-tighter">Tốc Độ Tăng Trưởng Ròng</p>
<h3 className="mono-nums text-4xl font-bold text-primary mt-2">12,450,000đ</h3>
</div>
<div className="absolute inset-0 flex items-center justify-center opacity-40">
<div className="w-full h-full relative">
{/*  Abstract SVG Spline Chart representation  */}
<svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 400">
<defs>
<linearGradient id="grad-cyan" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" style={{ stopColor: '#00dbe9', stopOpacity: '0.5' }}></stop>
<stop offset="100%" style={{ stopColor: '#00dbe9', stopOpacity: '0' }}></stop>
</linearGradient>
</defs>
{/*  Income Spline  */}
<path className="drop-shadow-lg" d="M0,350 Q100,280 200,320 T400,150 T600,200 T800,50" fill="none" stroke="#00dbe9" strokeWidth="4"></path>
<path d="M0,350 Q100,280 200,320 T400,150 T600,200 T800,50 L800,400 L0,400 Z" fill="url(#grad-cyan)"></path>
{/*  Expense Spline  */}
<path d="M0,380 Q150,340 300,360 T500,280 T700,310 T800,250" fill="none" stroke="#d05bff" strokeDasharray="8 4" strokeWidth="2"></path>
</svg>
</div>
</div>
<div className="absolute bottom-0 left-0 p-10 flex gap-12 z-10">
<div>
<p className="text-xs text-on-surface-variant uppercase tracking-widest mb-2">Dòng Tiền Vào</p>
<div className="flex items-center gap-3">
<div className="w-2 h-2 bg-primary rounded-full"></div>
<p className="mono-nums text-2xl text-on-surface">48,201,120đ</p>
</div>
</div>
<div>
<p className="text-xs text-on-surface-variant uppercase tracking-widest mb-2">Dòng Tiền Ra</p>
<div className="flex items-center gap-3">
<div className="w-2 h-2 bg-secondary rounded-full"></div>
<p className="mono-nums text-2xl text-on-surface">35,751,120đ</p>
</div>
</div>
</div>
</div>
{/*  Asymmetric Floating Glass Panels  */}
<div className="col-span-12 lg:col-span-4 grid grid-cols-1 gap-8">
{/*  Wealth Card  */}
<div className="cyber-glass rounded-full p-8 relative overflow-hidden transform translate-y-4 hover:translate-y-0 transition-transform duration-500 border-l-4 border-l-secondary">
<div className="flex justify-between items-start mb-8">
<div>
<p className="font-label text-xs uppercase text-on-surface-variant tracking-widest">Growth Vector</p>
<h4 className="text-xl font-headline mt-1">Ethereal Equities</h4>
</div>
<span className="material-symbols-outlined text-secondary">trending_up</span>
</div>
<div className="mb-6">
<span className="mono-nums text-3xl font-bold text-on-surface">+18.4%</span>
<p className="text-on-surface-variant text-sm">Synthetic Yield Engine Active</p>
</div>
<div className="h-1 w-full bg-surface-container rounded-full overflow-hidden">
<div className="h-full bg-secondary w-3/4 shadow-[0_0_10px_#ecb1ff]"></div>
</div>
</div>
{/*  AI Oracle Floating Orb Section  */}
<div className="cyber-glass rounded-full p-8 relative min-h-[220px] flex flex-col justify-center border border-primary/20 group">
<div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-primary/10 blur-xl group-hover:bg-primary/20 transition-all"></div>
<div className="relative flex items-center gap-6">
<div className="relative">
<div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary via-secondary to-primary-container animate-pulse orb-glow flex items-center justify-center">
<span className="material-symbols-outlined text-on-primary-fixed text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
</div>
</div>
<div>
<p className="font-label text-sm text-primary tracking-tighter uppercase mb-1">Oracle Insight</p>
<p className="text-on-surface font-light leading-relaxed italic">"Optimal liquidity threshold reached. Consider reallocating $2.4k to high-yield synthetic pools."</p>
</div>
</div>
</div>
</div>
{/*  Recessed Transaction Pocket (Tonal Nesting)  */}
<div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
<div className="bg-surface-container-lowest rounded-full p-8 border border-outline-variant/5">
<div className="flex items-center justify-between mb-6">
<span className="material-symbols-outlined text-on-surface-variant">account_balance</span>
<span className="mono-nums text-xs text-on-surface-variant">MÃ: 4492-X</span>
</div>
<p className="text-on-surface-variant text-xs uppercase tracking-widest mb-1">Kho Lưu Trữ</p>
<h5 className="text-xl font-headline text-on-surface mb-4">Két Sắt 01</h5>
<p className="mono-nums text-2xl font-bold text-primary">152,000,000đ</p>
</div>
<div className="bg-surface-container-lowest rounded-full p-8 border border-outline-variant/5">
<div className="flex items-center justify-between mb-6">
<span className="material-symbols-outlined text-on-surface-variant">electric_bolt</span>
<span className="mono-nums text-xs text-on-surface-variant">DỮ LIỆU SỐNG</span>
</div>
<p className="text-on-surface-variant text-xs uppercase tracking-widest mb-1">Dòng Chi Tiêu</p>
<h5 className="text-xl font-headline text-on-surface mb-4">Thẻ Nexus</h5>
<p className="mono-nums text-2xl font-bold text-secondary">8,450,210đ</p>
</div>
<div className="bg-surface-container-lowest rounded-full p-8 border border-outline-variant/5 relative group cursor-pointer overflow-hidden">
<div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform"></div>
<div className="relative h-full flex flex-col justify-center items-center text-center">
<span className="material-symbols-outlined text-primary-fixed-dim mb-2 text-4xl">add_circle</span>
<p className="font-label text-primary font-bold">Incorporate New Node</p>
<p className="text-on-surface-variant text-xs mt-1">Expand Oracle Governance</p>
</div>
</div>
</div>
</div>
</main>
{/*  Floating Action Button  */}
<button className="fixed bottom-24 right-12 w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-primary-container text-on-primary-fixed shadow-[0_0_30px_rgba(0,219,233,0.4)] flex items-center justify-center z-50 hover:scale-110 transition-transform">
<span className="material-symbols-outlined text-3xl">blur_on</span>
</button>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-8 left-1/2 -translate-x-1/2 cyber-glass px-10 py-4 rounded-full flex items-center gap-16 z-50 border border-primary/10">
<Link to="/" className="flex flex-col items-center gap-1 group cursor-pointer text-primary">
<span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>grid_view</span>
<div className="w-1 h-1 bg-primary rounded-full"></div>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 group cursor-pointer text-on-surface-variant hover:text-primary transition-all">
<span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 group cursor-pointer text-on-surface-variant hover:text-primary transition-all">
<span className="material-symbols-outlined text-2xl">receipt_long</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 group cursor-pointer text-on-surface-variant hover:text-primary transition-all">
<span className="material-symbols-outlined text-2xl">settings</span>
</Link>
</nav>
{/*  Micro-interaction Glass Scrim Background Overlay (Subtle)  */}
<div className="fixed inset-0 pointer-events-none z-[-2]" style={{ backgroundImage: 'radial-gradient(circle at center, transparent 0%, rgba(5, 5, 16, 0.8) 100%)' }}></div>

    </>
  );
}
