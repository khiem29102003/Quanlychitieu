import React from 'react';
import { Link } from 'react-router-dom';

export default function NeuralBridge() {
  return (
    <>
      
{/*  Top App Bar  */}
<header className="sticky top-0 z-50 px-6 py-4 cyber-glass border-b-0">
<div className="max-w-7xl mx-auto flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary-fixed-dim">menu</span>
<h1 className="font-headline text-xl font-bold tracking-tight">Liên Kết Tài Khoản</h1>
</div>
<div className="flex items-center gap-4 cyber-glass px-4 py-2 rounded-full border-primary/20">
<span className="font-mono text-sm text-primary-fixed-dim">150,000,000đ</span>
<span className="material-symbols-outlined text-primary-fixed-dim">account_balance_wallet</span>
</div>
</div>
</header>
<main className="flex-grow container mx-auto px-4 py-8 relative">
{/*  Aurora Background Elements  */}
<div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container aurora-bg rounded-full"></div>
<div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-container aurora-bg rounded-full"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
{/*  Left Column: Asset & Network Selection  */}
<div className="lg:col-span-4 flex flex-col gap-6">
{/*  Asset Selection Panel  */}
<section className="cyber-glass p-6 rounded-xl glow-border-primary">
<label className="font-label text-xs uppercase tracking-widest text-outline mb-4 block">Chọn Nguồn Tiền</label>
<div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/20 hover:border-primary/40 transition-colors cursor-pointer group">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center">
<span className="material-symbols-outlined text-on-primary-fixed" data-weight="fill">psychology</span>
</div>
<div>
<div className="font-headline font-semibold text-lg">Tài Khoản Chính</div>
<div className="text-xs text-outline">Vietcombank</div>
</div>
</div>
<div className="text-right">
<div className="font-mono text-sm holographic-glow">45.000.000</div>
<div className="text-xs text-outline">Số Dư</div>
</div>
</div>
</section>
{/*  Network Bridge Selector  */}
<section className="cyber-glass p-6 rounded-xl">
<label className="font-label text-xs uppercase tracking-widest text-outline mb-4 block">Lộ Trình Chuyển Tiền</label>
<div className="flex flex-col gap-4 relative">
{/*  Source  */}
<div className="p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/20">
<span className="text-[10px] text-outline mb-1 block uppercase">Từ</span>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary-fixed-dim">account_balance</span>
<span className="font-headline font-medium">Ngân Hàng (VCB)</span>
</div>
</div>
{/*  Connection Line  */}
<div className="flex justify-center -my-2 relative z-10">
<div className="w-10 h-10 rounded-full bg-surface-container-highest border border-primary/30 flex items-center justify-center shadow-lg shadow-primary/10">
<span className="material-symbols-outlined text-primary-fixed-dim text-sm">swap_vert</span>
</div>
</div>
{/*  Destination  */}
<div className="p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/20">
<span className="text-[10px] text-outline mb-1 block uppercase">Đến</span>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary">wallet</span>
<span className="font-headline font-medium">Ví MoMo / ZaloPay</span>
</div>
</div>
</div>
</section>
{/*  AI Oracle Insight  */}
<section className="cyber-glass p-4 rounded-xl border-secondary/20 bg-secondary/5">
<div className="flex items-start gap-3">
<span className="material-symbols-outlined text-secondary" data-weight="fill">auto_awesome</span>
<div>
<div className="flex items-center gap-2 mb-1">
<span className="font-label font-bold text-sm text-secondary">PHÂN TÍCH AI</span>
<span className="px-2 py-0.5 rounded-full bg-secondary/20 text-[10px] text-secondary border border-secondary/30">AN TOÀN</span>
</div>
<p className="text-xs text-on-surface-variant leading-relaxed">
                                Kết nối giữa ngân hàng và ví ổn định. Tốc độ xử lý dự kiến dưới 2 phút.
                            </p>
<div className="mt-2 flex gap-4">
<div className="text-[10px] text-outline">Security Score: <span className="text-secondary font-mono">AAA</span></div>
<div className="text-[10px] text-outline">Congestion: <span className="text-secondary font-mono">Low</span></div>
</div>
</div>
</div>
</section>
</div>
{/*  Right Column: Visualization & Controls  */}
<div className="lg:col-span-8 flex flex-col gap-8">
{/*  Liquidity Path Visualization (Bento Style)  */}
<section className="cyber-glass rounded-2xl p-8 relative overflow-hidden min-h-[400px] flex items-center justify-center">
<div className="absolute inset-0 pointer-events-none opacity-20">
{/*  Abstract Pattern  */}
<svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
<defs>
<linearGradient id="grad1" x1="0%" x2="100%" y1="0%" y2="100%">
<stop offset="0%" style={{ stopColor: 'var(--primary)', stopOpacity: '0.2' }}></stop>
<stop offset="100%" style={{ stopColor: 'var(--secondary)', stopOpacity: '0.2' }}></stop>
</linearGradient>
</defs>
<path d="M0,50 Q25,30 50,50 T100,50" fill="none" stroke="url(#grad1)" strokeWidth="0.1"></path>
<path d="M0,60 Q25,40 50,60 T100,60" fill="none" stroke="url(#grad1)" strokeWidth="0.1"></path>
</svg>
</div>
<div className="relative z-10 flex flex-col items-center w-full max-w-2xl">
<div className="flex justify-between w-full items-center mb-12">
{/*  Node 1  */}
<div className="flex flex-col items-center gap-2">
<div className="w-16 h-16 rounded-2xl cyber-glass border-primary/40 flex items-center justify-center transform rotate-45 shadow-2xl shadow-primary/20">
<span className="material-symbols-outlined -rotate-45 text-primary text-3xl">hub</span>
</div>
<span className="font-mono text-[10px] uppercase text-outline mt-4">Ether Node</span>
</div>
{/*  Animated Path  */}
<div className="flex-grow mx-4 relative h-0.5 bg-gradient-to-r from-primary/50 via-secondary/50 to-primary/50">
<div className="absolute -top-1 left-0 w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary"></div>
<div className="absolute -top-3 left-1/2 -translate-x-1/2 cyber-glass px-3 py-1 rounded-full border-primary/20">
<span className="text-[10px] font-mono text-primary-fixed-dim">Routing...</span>
</div>
</div>
{/*  Node 2  */}
<div className="flex flex-col items-center gap-2">
<div className="w-16 h-16 rounded-2xl cyber-glass border-secondary/40 flex items-center justify-center transform rotate-45 shadow-2xl shadow-secondary/20">
<span className="material-symbols-outlined -rotate-45 text-secondary text-3xl">memory</span>
</div>
<span className="font-mono text-[10px] uppercase text-outline mt-4">Polygon Relay</span>
</div>
</div>
{/*  Path Details Card  */}
<div className="grid grid-cols-3 gap-4 w-full">
<div className="cyber-glass p-4 rounded-xl border-primary/10 flex flex-col items-center">
<span className="text-[10px] text-outline mb-1 uppercase">Slippage</span>
<span className="font-mono text-primary-fixed-dim">0.02%</span>
</div>
<div className="cyber-glass p-4 rounded-xl border-primary/10 flex flex-col items-center">
<span className="text-[10px] text-outline mb-1 uppercase">Nodes</span>
<span className="font-mono text-primary-fixed-dim">14 Active</span>
</div>
<div className="cyber-glass p-4 rounded-xl border-primary/10 flex flex-col items-center">
<span className="text-[10px] text-outline mb-1 uppercase">Reliability</span>
<span className="font-mono text-primary-fixed-dim">99.9%</span>
</div>
</div>
</div>
</section>
{/*  Gas & Speed Optimizer + Initiate Button  */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{/*  Gas Optimizer  */}
<section className="cyber-glass p-6 rounded-2xl">
<div className="flex justify-between items-center mb-6">
<label className="font-label text-xs uppercase tracking-widest text-outline">Speed Optimizer</label>
<span className="font-mono text-primary-fixed-dim text-sm">~4.5 mins</span>
</div>
<div className="relative py-4">
<div className="h-1 w-full bg-surface-container-highest rounded-full">
<div className="h-1 w-2/3 liquid-gradient rounded-full relative">
<div className="absolute -right-2 -top-1.5 w-4 h-4 rounded-full bg-white shadow-lg shadow-primary"></div>
</div>
</div>
<div className="flex justify-between mt-4">
<span className="text-[10px] text-outline">ECO</span>
<span className="text-[10px] text-primary-fixed-dim font-bold">BALANCED</span>
<span className="text-[10px] text-outline">INSTANT</span>
</div>
</div>
<div className="mt-6 flex justify-between items-end">
<div>
<span className="text-[10px] text-outline uppercase">Est. Gas Fee</span>
<div className="font-mono text-xl holographic-glow text-primary">$12.45</div>
</div>
<span className="material-symbols-outlined text-outline">info</span>
</div>
</section>
{/*  Initiate Action  */}
<section className="flex flex-col gap-4">
<button className="flex-grow liquid-gradient rounded-2xl flex flex-col items-center justify-center p-6 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-primary/20 group">
<span className="font-headline font-black text-on-primary-fixed tracking-tighter text-xl mb-1">XÁC NHẬN CHUYỂN TIỀN</span>
<span className="text-[10px] text-on-primary-fixed/70 uppercase tracking-widest font-bold">Được bảo mật bởi hệ thống AI</span>
<div className="mt-4 flex gap-2">
<span className="material-symbols-outlined text-on-primary-fixed animate-pulse">shield</span>
</div>
</button>
<div className="flex justify-between px-2">
<span className="text-[10px] text-outline">Max: 100.0 ETH</span>
<span className="text-[10px] text-outline">Min: 0.001 ETH</span>
</div>
</section>
</div>
</div>
</div>
</main>
{/*  Bottom Nav Bar  */}
<footer className="mt-auto cyber-glass border-t-0 py-3 px-6 pb-8 lg:pb-3">
<nav className="max-w-md mx-auto flex justify-between items-center">
<Link to="/" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">home</span>
<span className="font-label text-[10px] text-outline group-hover:text-primary">Trang Chủ</span>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">account_balance_wallet</span>
<span className="font-label text-[10px] text-outline group-hover:text-primary">Ví Tiền</span>
</Link>
<div className="flex flex-col items-center gap-1 relative">
<span className="material-symbols-outlined text-primary-fixed-dim" data-weight="fill">swap_calls</span>
<span className="font-label text-[10px] text-primary-fixed-dim">Liên Kết</span>
<div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,219,233,1)]"></div>
</div>
<Link to="/neural_rewards" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">stars</span>
<span className="font-label text-[10px] text-outline group-hover:text-primary">Ưu Đãi</span>
</Link>
</nav>
</footer>
{/*  FAB  */}
<button className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-surface-container-highest border border-primary/30 flex items-center justify-center shadow-2xl shadow-black group overflow-hidden">
<div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
<span className="material-symbols-outlined text-primary-fixed-dim text-2xl relative z-10">psychology</span>
</button>

    </>
  );
}
