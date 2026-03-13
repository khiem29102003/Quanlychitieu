import React from 'react';
import { Link } from 'react-router-dom';

export default function AssetVault() {
  return (
    <>














{/*  Background Auroras  */}
<div className="fixed inset-0 pointer-events-none z-0">
<div className="aurora-cyan absolute -top-1/4 -left-1/4 w-[80vw] h-[80vw] opacity-40"></div>
<div className="aurora-purple absolute top-1/2 -right-1/4 w-[70vw] h-[70vw] opacity-30"></div>
<div className="aurora-cyan absolute bottom-0 left-1/4 w-[60vw] h-[60vw] opacity-20"></div>
</div>
{/*  Layout Shell  */}
<div className="relative z-10 flex flex-col min-h-screen pb-24">
{/*  TopAppBar  */}
<header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-background/50 backdrop-blur-xl z-50">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full border border-primary-fixed-dim/20 overflow-hidden flex items-center justify-center bg-surface-container-highest">
<img alt="User Profile" className="w-full h-full object-cover" data-alt="User profile avatar with futuristic lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOAetJ1qjLkJqp8if94BI8qJ3WFupUV5_yziS_anSUvdu9h8upvz34AmG8tlZcHGJ68-9TtAmD-Waus2EFocZe9EkI2OQzl74HLdSH5ME4bEoYEuqfevOhmM7cJXASkTcNtI6ipxjKyY1OITafx9zUwEP2DCzL6qx-WnZHC6nGMjDtkktYR2HVmr0YkIWQnuViMbwSSx6dOtq6d11dn3nVPDpKtSfziOjJgJsx58rHCKgueyiQX0AkgNxVcaSFSxA8c_Dfrq2zT801"/>
</div>
<Link to="/" className="hover:opacity-80 transition-opacity"><h1 className="font-headline text-xl font-semibold tracking-tight text-on-surface">Sổ Thu Chi AI</h1></Link>
</div>
<div className="p-2 rounded-full hover:bg-surface-container-high transition-colors cursor-pointer text-on-surface-variant">
<span className="material-symbols-outlined">notifications</span>
</div>
</header>
{/*  Main Canvas  */}
<main className="flex-grow px-6 pt-4 space-y-12">
{/*  Hero: Total Portfolio Value  */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-6">
<div>
<p className="font-label text-on-surface-variant text-sm tracking-widest uppercase opacity-70">Tổng Tài Sản Hiện Có</p>
<h2 className="font-mono text-5xl md:text-7xl font-bold text-primary tracking-tighter text-glow-cyan">58,150,000đ</h2>
</div>
<button className="cyber-blur bg-primary/10 text-primary px-6 py-3 rounded-xl font-label text-sm border border-primary/30 hover:bg-primary/20 transition-all flex items-center gap-2">
<span className="material-symbols-outlined text-xl">add_card</span>
        Thêm Ví Mới
    </button>
</div>
{/*  Asset Cards Grid (Asymmetric)  */}
<section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
{/*  ATM / Bank Account  */}
<div className="glass-card hologram-border-cyan p-6 rounded-xl flex flex-col justify-between h-64 group hover:scale-[1.02] transition-transform duration-500 relative">
<button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:text-primary">
<span className="material-symbols-outlined text-sm">settings</span>
</button>
<div className="flex justify-between items-start">
<div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
<span className="material-symbols-outlined text-primary-fixed-dim" style={{ fontVariationSettings: '"FILL" 1' }}>account_balance</span>
</div>
<div className="text-right">
<p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Tài Khoản Ngân Hàng</p>
<p className="font-mono text-lg text-primary">Vietcombank</p>
</div>
</div>
<div>
<p className="font-mono text-2xl font-bold text-on-surface">42,500,000đ</p>
<p className="text-xs text-primary-fixed-dim mt-1">Lương Tháng 03</p>
</div>
</div>
{/*  Cash Wallet  */}
<div className="glass-card hologram-border-purple p-6 rounded-xl flex flex-col justify-between h-64 group hover:scale-[1.02] transition-transform duration-500 md:mt-8 relative">
<button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:text-secondary">
<span className="material-symbols-outlined text-sm">settings</span>
</button>
<div className="flex justify-between items-start">
<div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: '"FILL" 1' }}>wallet</span>
</div>
<div className="text-right">
<p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Ví Tiền Mặt</p>
<p className="font-mono text-lg text-secondary">Trong túi</p>
</div>
</div>
<div>
<p className="font-mono text-2xl font-bold text-on-surface">1,250,000đ</p>
<p className="text-xs text-secondary mt-1">Chi tiêu nhỏ lẻ</p>
</div>
</div>
{/*  Savings Piggy Bank  */}
<div className="glass-card hologram-border-amber p-6 rounded-xl flex flex-col justify-between h-64 group hover:scale-[1.02] transition-transform duration-500 relative">
<button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:text-[#ffbf00]">
<span className="material-symbols-outlined text-sm">settings</span>
</button>
<div className="flex justify-between items-start">
<div className="w-12 h-12 rounded-xl bg-[#ffbf00]/10 flex items-center justify-center">
<span className="material-symbols-outlined text-[#ffbf00]" style={{ fontVariationSettings: '"FILL" 1' }}>savings</span>
</div>
<div className="text-right">
<p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Heo Đất Tiết Kiệm</p>
<p className="font-mono text-lg text-[#ffbf00]">Quỹ Dự Phòng</p>
</div>
</div>
<div>
<p className="font-mono text-2xl font-bold text-on-surface">11,000,000đ</p>
<p className="text-xs text-[#ffbf00] mt-1">Dành cho việc gấp</p>
</div>
</div>
{/*  Other Assets  */}
<div className="glass-card hologram-border-white p-6 rounded-xl flex flex-col justify-between h-64 group hover:scale-[1.02] transition-transform duration-500 md:mt-8 relative">
<button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:text-white">
<span className="material-symbols-outlined text-sm">settings</span>
</button>
<div className="flex justify-between items-start">
<div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
<span className="material-symbols-outlined text-white" style={{ fontVariationSettings: '"FILL" 1' }}>payments</span>
</div>
<div className="text-right">
<p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Tiền Đang Cho Vay</p>
<p className="font-mono text-lg text-white">3 Người Mượn</p>
</div>
</div>
<div>
<p className="font-mono text-2xl font-bold text-on-surface">3,400,000đ</p>
<p className="text-xs text-on-surface-variant mt-1">Đang chờ thu hồi</p>
</div>
</div>
</section>
{/*  Allocation Chart & Analysis (Asymmetric Section)  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12">
<div className="lg:col-span-5 relative flex justify-center items-center">
{/*  Abstract Geometric Ring Chart  */}
<div className="w-64 h-64 rounded-full border-[12px] border-primary/20 flex items-center justify-center relative">
<div className="absolute inset-0 rounded-full border-[12px] border-secondary/40 border-l-transparent border-b-transparent rotate-45"></div>
<div className="absolute inset-0 rounded-full border-[12px] border-[#ffbf00]/40 border-r-transparent border-t-transparent -rotate-12"></div>
<div className="flex flex-col items-center">
<span className="font-label text-xs uppercase text-on-surface-variant">Sức Khỏe Tài Chính</span>
<span className="font-mono text-3xl font-bold">Tốt</span>
</div>
{/*  Decorative Orbs around chart  */}
<div className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_rgba(0,219,233,0.8)]"></div>
<div className="absolute top-1/4 -right-2 w-2 h-2 bg-secondary rounded-full shadow-[0_0_10px_rgba(208,91,255,0.8)]"></div>
</div>
</div>
<div className="lg:col-span-7 space-y-6">
<h3 className="font-headline text-3xl font-light">Phân Bổ <span className="font-bold">Dòng Tiền</span></h3>
<div className="space-y-4">
<div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low/50 border-l-4 border-primary">
<div>
<p className="text-on-surface font-medium">Ngân Hàng (ATM)</p>
<p className="text-xs text-on-surface-variant">Thanh toán hóa đơn & lương</p>
</div>
<span className="font-mono text-xl">73%</span>
</div>
<div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low/50 border-l-4 border-secondary">
<div>
<p className="text-on-surface font-medium">Tiết Kiệm / Đầu Tư</p>
<p className="text-xs text-on-surface-variant">Tích lũy dài hạn</p>
</div>
<span className="font-mono text-xl">19%</span>
</div>
<div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low/50 border-l-4 border-[#ffbf00]">
<div>
<p className="text-on-surface font-medium">Tiền Mặt & Khác</p>
<p className="text-xs text-on-surface-variant">Sử dụng hàng ngày</p>
</div>
<span className="font-mono text-xl">8%</span>
</div>
</div>
</div>
</section>
</main>
{/*  AI Oracle FAB  */}
<div className="fixed bottom-24 right-6 z-[60]">
<button className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary-fixed shadow-[0_0_30px_rgba(0,240,255,0.4)] group relative overflow-hidden">
<span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>smart_toy</span>
{/*  Glow Overlay  */}
<div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
</button>
</div>
{/*  BottomNavBar  */}
<nav className="fixed bottom-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-2xl border-t border-outline-variant/10 z-50 flex items-center justify-around px-4">
<Link to="/asset_vault" className="flex flex-col items-center justify-center gap-1 group text-primary">
<span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>account_balance_wallet</span>
<span className="font-label text-[10px]">Ví Của Tôi</span>
</Link>
<Link to="/neural_wealth_projection" className="flex flex-col items-center justify-center gap-1 group text-on-surface-variant hover:text-on-surface transition-colors">
<span className="material-symbols-outlined text-2xl">event_upcoming</span>
<span className="font-label text-[10px]">Kế Hoạch</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center justify-center gap-1 group text-on-surface-variant hover:text-on-surface transition-colors">
<span className="material-symbols-outlined text-2xl">receipt_long</span>
<span className="font-label text-[10px]">Lịch Sử</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center justify-center gap-1 group text-on-surface-variant hover:text-on-surface transition-colors">
<span className="material-symbols-outlined text-2xl">settings</span>
<span className="font-label text-[10px]">Cài Đặt</span>
</Link>
</nav>
</div>

    </>
  );
}
