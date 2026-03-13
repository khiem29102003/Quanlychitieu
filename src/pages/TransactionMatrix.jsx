import React from 'react';
import { Link } from 'react-router-dom';

export default function TransactionMatrix() {
  return (
    <>
      
{/*  TOP APP BAR  */}
<header className="fixed top-0 left-0 right-0 z-50 cyber-blur surface-container-lowest/60 border-b border-outline-variant/10 px-4 h-16 flex items-center justify-between">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary cursor-pointer">menu</span>
<h1 className="font-headline text-xl font-bold tracking-tight uppercase">Sổ Tay Giao Dịch</h1>
</div>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-on-surface-variant">account_circle</span>
</div>
</header>
<main className="pt-24 pb-32 px-6 max-w-5xl mx-auto relative">
{/*  BACKGROUND DECORATION  */}
<div className="absolute top-40 -left-20 w-96 h-96 bg-surface-tint/5 rounded-full blur-[120px] pointer-events-none"></div>
<div className="absolute bottom-40 -right-20 w-96 h-96 bg-secondary-container/5 rounded-full blur-[120px] pointer-events-none"></div>
{/*  TOTAL ACTIVITY HEADER (Asymmetric)  */}
<section className="mb-12 relative">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div>
<p className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-2">Tổng Biến Động Dòng Tiền</p>
<div className="flex items-baseline gap-2">
<span className="font-mono text-5xl md:text-7xl font-bold text-primary tracking-tighter text-glow">12,450,000đ</span>
<span className="font-mono text-sm text-primary/60 mb-2">VNĐ</span>
</div>
</div>
<div className="cyber-blur surface-container-high/40 p-4 rounded-xl glow-border flex items-center gap-4">
<div className="h-10 w-1 bg-primary-container rounded-full shadow-[0_0_10px_rgba(0,240,255,0.6)]"></div>
<div>
<p className="text-[10px] uppercase font-label tracking-widest text-on-surface-variant">Tình Trạng Sổ Ghi</p>
<p className="font-mono text-sm">ĐÃ ĐỒNG BỘ [100%]</p>
</div>
</div>
</div>
</section>
{/*  FILTER MATRIX  */}
<section className="mb-10 overflow-x-auto no-scrollbar">
<div className="flex items-center gap-3 py-2">
<button className="cyber-blur surface-container-highest/60 text-primary px-5 py-2 rounded-full font-label text-sm border border-primary/20 flex items-center gap-2 active-glow transition-all">
<span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                    Thời Gian
                </button>
<button className="cyber-blur surface-container-low/40 text-on-surface-variant px-5 py-2 rounded-full font-label text-sm border border-outline-variant/10 hover:border-outline-variant/30 transition-all">
                    Loại Chi Tiêu
                </button>
<button className="cyber-blur surface-container-low/40 text-on-surface-variant px-5 py-2 rounded-full font-label text-sm border border-outline-variant/10 hover:border-outline-variant/30 transition-all">
                    Nguồn Tiền
                </button>
<div className="ml-auto flex items-center gap-2">
<button className="cyber-blur bg-primary/20 text-primary px-4 py-2 rounded-xl font-label text-sm border border-primary/40 hover:bg-primary/30 transition-all flex items-center gap-2">
<span className="material-symbols-outlined text-sm">add_circle</span>
        Ghi Chép Mới
    </button>
<div className="flex items-center gap-2 px-4 py-2 surface-container-lowest/40 rounded-xl border border-outline-variant/10">
<span className="material-symbols-outlined text-sm text-on-surface-variant">search</span>
<input className="bg-transparent border-none text-xs font-mono focus:ring-0 placeholder:text-outline-variant/50 w-32" placeholder="Tìm giao dịch..." type="text"/>
</div>
</div>
</div>
</section>
{/*  TRANSACTION STREAM  */}
<section className="space-y-6">
<h2 className="font-label text-xs uppercase tracking-[0.3em] text-on-surface-variant/60 ml-2">Dòng Thời Gian Chi Tiêu</h2>
<div className="grid gap-4">
{/*  Item 1  */}
<div className="group relative cyber-blur surface-container-low/30 p-6 rounded-2xl glow-border hover:bg-surface-container-high/40 transition-all duration-500 overflow-hidden">
<div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
<div className="flex items-center justify-between relative z-10">
<div className="flex items-center gap-5">
<div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:border-primary/30 transition-colors">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>payments</span>
</div>
<div>
<h3 className="font-headline text-lg font-medium leading-tight">Nhận Lương Tháng 03</h3>
<p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">24 THÁNG 03 // TỪ: CÔNG TY XYZ</p>
</div>
</div>
<div className="text-right flex items-center gap-4">
<div>
<p className="font-mono text-xl font-bold text-primary-fixed-dim text-glow">+15,000,000đ</p>
<span className="text-[10px] font-bold font-label tracking-widest text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">THU NHẬP</span>
</div>
<div className="flex flex-col gap-1">
<button className="p-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
<button className="p-1 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm">delete</span></button>
</div>
</div>
</div>
</div>
{/*  Item 2  */}
<div className="group relative cyber-blur surface-container-low/30 p-6 rounded-2xl glow-border hover:bg-surface-container-high/40 transition-all duration-500 overflow-hidden">
<div className="flex items-center justify-between relative z-10">
<div className="flex items-center gap-5">
<div className="w-12 h-12 rounded-xl bg-secondary/5 flex items-center justify-center border border-secondary/10 group-hover:border-secondary/30 transition-colors">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: '"FILL" 1' }}>shopping_cart</span>
</div>
<div>
<h3 className="font-headline text-lg font-medium leading-tight">Đi Siêu Thị (Winmart)</h3>
<p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">23 THÁNG 03 // LOẠI: ĂN UỐNG</p>
</div>
</div>
<div className="text-right flex items-center gap-4">
<div>
<p className="font-mono text-xl font-bold text-on-surface-variant">-1,250,000đ</p>
<span className="text-[10px] font-bold font-label tracking-widest text-on-surface-variant bg-surface-variant px-2 py-0.5 rounded-full border border-outline-variant/20">CHI TIÊU</span>
</div>
<div className="flex flex-col gap-1">
<button className="p-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
<button className="p-1 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm">delete</span></button>
</div>
</div>
</div>
</div>
{/*  Item 3  */}
<div className="group relative cyber-blur surface-container-low/30 p-6 rounded-2xl glow-border hover:bg-surface-container-high/40 transition-all duration-500 overflow-hidden">
<div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10"></div>
<div className="flex items-center justify-between relative z-10">
<div className="flex items-center gap-5">
<div className="w-12 h-12 rounded-xl bg-tertiary/5 flex items-center justify-center border border-tertiary/10 group-hover:border-tertiary/30 transition-colors">
<span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: '"FILL" 1' }}>savings</span>
</div>
<div>
<h3 className="font-headline text-lg font-medium leading-tight">Lãi Sổ Tiết Kiệm</h3>
<p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">22 THÁNG 03 // TỪ: NGÂN HÀNG</p>
</div>
</div>
<div className="text-right flex items-center gap-4">
<div>
<p className="font-mono text-xl font-bold text-primary-fixed-dim text-glow">+142,500đ</p>
<span className="text-[10px] font-bold font-label tracking-widest text-primary/80 bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">NHẬN LÃI</span>
</div>
<div className="flex flex-col gap-1">
<button className="p-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
<button className="p-1 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm">delete</span></button>
</div>
</div>
</div>
</div>
{/*  Item 4  */}
<div className="group relative cyber-blur surface-container-low/30 p-6 rounded-2xl glow-border hover:bg-surface-container-high/40 transition-all duration-500 overflow-hidden">
<div className="flex items-center justify-between relative z-10">
<div className="flex items-center gap-5">
<div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:border-primary/30 transition-colors">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>home</span>
</div>
<div>
<h3 className="font-headline text-lg font-medium leading-tight truncate max-w-[180px] md:max-w-none">Trả Tiền Thuê Nhà Tháng 03</h3>
<p className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">20 THÁNG 03 // LOẠI: DINH DƯỠNG</p>
</div>
</div>
<div className="text-right flex items-center gap-4">
<div>
<p className="font-mono text-xl font-bold text-on-surface-variant">-5,000,000đ</p>
<span className="text-[10px] font-bold font-label tracking-widest text-on-surface-variant bg-surface-variant px-2 py-0.5 rounded-full border border-outline-variant/20">CỐ ĐỊNH</span>
</div>
<div className="flex flex-col gap-1">
<button className="p-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
<button className="p-1 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm">delete</span></button>
</div>
</div>
</div>
</div>
</div>
</section>
</main>
{/*  FAB  */}
<button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-full shadow-[0_0_20px_rgba(0,219,233,0.4)] flex items-center justify-center z-50 hover:scale-110 transition-transform">
<span className="material-symbols-outlined text-on-primary-fixed text-2xl" style={{ fontVariationSettings: '"FILL" 1' }}>smart_toy</span>
</button>
{/*  BOTTOM NAV BAR  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 cyber-blur surface-container-lowest/80 border-t border-outline-variant/10 px-2 h-20">
<div className="grid grid-cols-5 h-full items-center">
<Link className="flex flex-col items-center justify-center gap-1 group" to="/">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">dashboard</span>
<span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Trang Chủ</span>
</Link>
<Link className="flex flex-col items-center justify-center gap-1 group" to="/asset_vault">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">account_balance_wallet</span>
<span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Ví Tiền</span>
</Link>
<Link className="flex flex-col items-center justify-center gap-1 group" to="/transaction_matrix">
<div className="relative">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>receipt_long</span>
<div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_5px_rgba(0,219,233,0.8)]"></div>
</div>
<span className="font-label text-[10px] text-primary uppercase tracking-widest">Lịch Sử</span>
</Link>
<Link className="flex flex-col items-center justify-center gap-1 group" to="/neural_wealth_projection">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">event_upcoming</span>
<span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Kế Hoạch</span>
</Link>
<Link className="flex flex-col items-center justify-center gap-1 group" to="/oracle_finance_ai_oracle_sidebar">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">psychology</span>
<span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Trợ Lý</span>
</Link>
</div>
</nav>

    </>
  );
}
