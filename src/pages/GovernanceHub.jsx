import React from 'react';
import { Link } from 'react-router-dom';

export default function GovernanceHub() {
  return (
    <>
      
<div className="aurora-bg"></div>
{/*  Top Navigation Anchor  */}
<header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 glass-panel border-b border-outline-variant/10">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-primary/20">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>user_attributes</span>
</div>
<h1 className="font-headline text-xl font-bold tracking-tight text-on-surface">Trung Tâm Điều Hành</h1>
</div>
<div className="flex items-center gap-6">
<div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/10">
<span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-pulse"></span>
<span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">HỆ THỐNG TRỰC TUYẾN</span>
</div>
</div>
</header>
<main className="pt-28 pb-32 px-6 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
{/* Section 1: Neural Voting Power Centerpiece */}
<section className="lg:col-span-7 flex flex-col gap-8">
<div className="glass-panel p-10 rounded-xl relative overflow-hidden group">
<div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
<div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
<div className="relative w-48 h-48 flex items-center justify-center">
<div className="absolute inset-0 holographic-ring opacity-40 animate-[spin_10s_linear_infinite]"></div>
<div className="absolute inset-4 holographic-ring opacity-20 animate-[spin_15s_linear_infinite_reverse]"></div>
<div className="text-center">
<span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>hub</span>
</div>
</div>
<div className="flex-1 space-y-4">
<div className="space-y-1">
<span className="text-xs font-label uppercase tracking-[0.2em] text-surface-tint">Điểm Uy Tín Tài Chính</span>
<h2 className="text-6xl font-headline font-bold text-on-surface">Điểm <span className="text-primary-container">Tích Lũy</span></h2>
</div>
<div className="flex items-baseline gap-2">
<span className="text-4xl font-mono font-bold glowing-mono tracking-tighter text-primary">850</span>
<span className="text-xl font-headline font-light text-on-surface-variant">ĐIỂM</span>
</div>
<p className="text-sm text-on-surface-variant/80 max-w-sm leading-relaxed">
                            Điểm của bạn dựa trên thói quen tiết kiệm và mua sắm. Điểm càng cao, bạn càng nhận được nhiều ưu đãi từ đối tác.
                        </p>
</div>
</div>
</div>
{/*  Section 3: Protocol Treasury Hologram (Sub-module)  */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="glass-panel p-6 rounded-xl border-l-4 border-l-secondary-container">
<div className="flex justify-between items-start mb-4">
<span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Kho Giao Thức</span>
<span className="material-symbols-outlined text-secondary opacity-50">savings</span>
</div>
<div className="space-y-1">
<div className="text-3xl font-mono font-bold text-secondary-fixed">
                            $2.4B
                        </div>
<div className="text-[10px] font-label uppercase tracking-wider text-on-surface-variant/60">Tổng Giá Trị Khóa (DAO)</div>
</div>
<div className="mt-6 flex gap-2">
<div className="h-1 flex-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full w-[65%] bg-secondary-container"></div>
</div>
<div className="h-1 flex-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full w-[40%] bg-surface-tint"></div>
</div>
</div>
</div>
<div className="glass-panel p-6 rounded-xl border-l-4 border-l-primary-fixed-dim">
<div className="flex justify-between items-start mb-4">
<span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Sự Tham Gia Bầu Cử</span>
<span className="material-symbols-outlined text-primary opacity-50">analytics</span>
</div>
<div className="space-y-1">
<div className="text-3xl font-mono font-bold text-primary-fixed-dim">
                            68.4%
                        </div>
<div className="text-[10px] font-label uppercase tracking-wider text-on-surface-variant/60">Tiến Độ Qui Liệu</div>
</div>
<div className="mt-6 flex items-center justify-between">
<div className="flex -space-x-2">
<div className="w-6 h-6 rounded-full border border-background bg-surface-container-highest"></div>
<div className="w-6 h-6 rounded-full border border-background bg-surface-container-high"></div>
<div className="w-6 h-6 rounded-full border border-background bg-surface-container"></div>
</div>
<span className="text-[10px] text-primary/70">8.2k cử tri đang hoạt động</span>
</div>
</div>
</div>
</section>
{/*  Section 2: Active Proposals Matrix  */}
<section className="lg:col-span-5 flex flex-col gap-6">
<div className="flex items-center justify-between mb-2">
<h3 className="font-headline text-lg font-semibold text-on-surface">Kế Hoạch Chi Tiêu Lớn</h3>
<span className="text-xs font-label text-primary bg-primary/10 px-3 py-1 rounded-full">3 Đang Chạy</span>
</div>
{/*  Card 1  */}
<div className="glass-panel p-6 rounded-xl space-y-6 group hover:border-primary/30 transition-all duration-500">
<div className="flex justify-between items-start">
<div className="space-y-1">
<span className="text-[10px] font-label uppercase tracking-[0.2em] text-on-surface-variant">Mục Tiêu Tháng 04</span>
<h4 className="font-headline text-lg font-bold text-on-surface leading-snug">Mua Laptop Mới</h4>
</div>
<div className="bg-primary/10 px-2 py-1 rounded border border-primary/20">
<span className="text-[10px] font-mono font-bold text-primary">TẢC ĐỘNG CAO</span>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-xs font-mono">
<span className="text-primary-fixed">78.2% PASSED</span>
<span className="text-on-surface-variant">21.8% REJECTED</span>
</div>
<div className="h-1.5 w-full bg-surface-container-highest rounded-full flex overflow-hidden">
<div className="h-full w-[78.2%] bg-gradient-to-r from-primary-fixed-dim to-primary-container shadow-[0_0_8px_rgba(0,240,255,0.4)]"></div>
</div>
</div>
<div className="grid grid-cols-2 gap-4">
<button className="flex items-center justify-center gap-2 py-3 px-4 rounded bg-primary text-on-primary-fixed font-headline font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all">
                        Ủng Hộ
                    </button>
<button className="flex items-center justify-center gap-2 py-3 px-4 rounded border border-outline-variant/30 text-on-surface-variant font-headline font-bold text-xs uppercase tracking-widest hover:bg-surface-container-highest transition-all">
                        Phản Đối
                    </button>
</div>
</div>
{/*  Card 2  */}
<div className="glass-panel p-6 rounded-xl space-y-6 group hover:border-secondary/30 transition-all duration-500">
<div className="flex justify-between items-start">
<div className="space-y-1">
<span className="text-[10px] font-label uppercase tracking-[0.2em] text-on-surface-variant">Proposal OIP-43</span>
<h4 className="font-headline text-lg font-bold text-on-surface leading-snug">Tái Cân Bằng Kho</h4>
</div>
<div className="bg-secondary/10 px-2 py-1 rounded border border-secondary/20">
<span className="text-[10px] font-mono font-bold text-secondary">CORE ENGINE</span>
</div>
</div>
<div className="bg-surface-container-lowest/50 p-4 rounded-lg border border-outline-variant/5">
<p className="text-xs font-mono text-secondary-fixed-dim/80 leading-relaxed uppercase">
<span className="text-secondary font-bold">Tóm Tắt Neural:</span> Tối ưu hóa độ sâu thanh khoản trên giao thức Layer 2 để giảm trượt giá 14%.
                    </p>
</div>
<div className="flex justify-between items-center pt-2">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-sm text-on-surface-variant">schedule</span>
<span className="text-[10px] font-mono text-on-surface-variant">ENDS IN 14H 22M</span>
</div>
<button className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest border-b border-primary/30 hover:border-primary transition-all">
                        Chi Tiết
                    </button>
</div>
</div>
{/*  List Item (Compact)  */}
<div className="glass-panel p-4 rounded-xl flex items-center justify-between border-dashed border-outline-variant/30">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
<span className="material-symbols-outlined text-sm text-on-surface-variant">history</span>
</div>
<div>
<div className="text-xs font-headline font-semibold">OIP-41: Mở Rộng Đa Chữ Ký</div>
<div className="text-[10px] font-mono text-on-surface-variant/60 uppercase">Hoàn Tất • Thành Công</div>
</div>
</div>
<span className="material-symbols-outlined text-on-surface-variant text-sm">chevron_right</span>
</div>
</section>
</main>
{/*  Bottom Navigation Anchor  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-outline-variant/10 px-6 py-4">
<div className="max-w-md mx-auto flex items-center justify-between">
<Link to="/" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">home</span>
<span className="text-[10px] font-label font-medium text-on-surface-variant">Trang Chủ</span>
</Link>
<Link to="/neural_wealth_projection" className="flex flex-col items-center gap-1 group relative">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>description</span>
<span className="text-[10px] font-label font-medium text-primary">Kế Hoạch</span>
<div className="absolute -top-1 w-1 h-1 bg-primary rounded-full"></div>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">account_balance_wallet</span>
<span className="text-[10px] font-label font-medium text-on-surface-variant">Ví Tiền</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">receipt_long</span>
<span className="text-[10px] font-label font-medium text-on-surface-variant">Lịch Sử</span>
</Link>
</div>
</nav>

    </>
  );
}
