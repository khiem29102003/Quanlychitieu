import React from 'react';
import { Link } from 'react-router-dom';

export default function HyperCompoundingEngine() {
  return (
    <>
      
{/*  Background Elements  */}
<div className="fixed inset-0 -z-10 overflow-hidden">
<div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-container aurora-blur rounded-full"></div>
<div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary-container aurora-blur rounded-full opacity-20"></div>
</div>
{/*  Top App Bar  */}
<header className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between glass border-b-0">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/20 overflow-hidden">
<img className="w-full h-full object-cover" data-alt="User professional portrait avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWMkE7dEnIJwq0f0XwtqepVMrQj3jk_Mtrb0E3YI7M_1_qqHgRu5NZiFI81PYG0RLVGjHEKJDXfViQXExk1lK8ctGAPM36-qKBtO3_zn-eNY1Fqbdmbd9jCuVGe8_3gv_AX7oWD6RteHtiPmJEj24bkAKwo32tKDIsZsYka9cOWHB0XfoBMqShbTU8a_Um1WWppQ6RYnzgdN9lzMhEoJZv4ivwDnFDAV0uLHRP6o83h4HjA9uSUlP2s7IqdLttdMo30NpWrPdnPb_U"/>
</div>
<h1 className="font-headline font-bold text-xl tracking-tight text-on-surface">Bảng Điều Khiển</h1>
</div>
<div className="flex items-center gap-4">
<button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">notifications</span>
</button>
</div>
</header>
<main className="flex-1 px-6 py-8 max-w-7xl mx-auto w-full space-y-12">
{/*  Compounding Vortex Hero Section  */}
<section className="relative py-12 flex flex-col items-center justify-center text-center overflow-visible">
<div className="absolute inset-0 vortex-glow -z-10"></div>
{/*  The Vortex Core Visualization  */}
<div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
{/*  Outer Rings  */}
<div className="absolute inset-0 border-[1px] border-primary/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
<div className="absolute inset-8 border-[1px] border-secondary/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
<div className="absolute inset-16 border-[1px] border-surface-tint/20 rounded-full"></div>
{/*  Center Data  */}
<div className="z-10 flex flex-col items-center">
<span className="font-label text-xs uppercase tracking-[0.4em] text-primary-fixed-dim mb-2">Lãi Suất Tiết Kiệm Ước Tính</span>
<div className="font-mono text-5xl md:text-7xl font-bold tracking-tighter text-primary mono-glow">
                        8.5<span className="text-3xl opacity-60">%</span>
</div>
<span className="font-headline text-on-surface-variant mt-2 text-sm">LÃI SUẤT NĂM</span>
</div>
{/*  Abstract Gradient Swirl  */}
<div className="absolute inset-0 bg-gradient-to-tr from-primary-container/20 to-secondary-container/10 rounded-full blur-3xl"></div>
</div>
<div className="mt-8 glass px-6 py-3 rounded-full flex items-center gap-3 border-outline-variant/30">
<div className="w-2 h-2 rounded-full bg-primary-fixed-dim shadow-[0_0_8px_#00dbe9]"></div>
<span className="font-label text-sm tracking-widest uppercase">Máy Đệ Quy Đang Hoạt Động</span>
</div>
</section>
{/*  Bento Grid: Yield Loops & Parameters  */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6">
{/*  Active Yield Loops (Asymmetrical Panel)  */}
<div className="md:col-span-8 space-y-6">
<div className="flex items-center justify-between mb-2">
<h2 className="font-headline text-lg font-medium tracking-wide">Vòng Lợi Đang Hoạt Động</h2>
<span className="font-label text-xs text-on-surface-variant opacity-60">3 LUỒNG ĐANG CHẠY</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
{/*  Card 1  */}
<div className="glass p-6 rounded-xl hover:bg-surface-container-highest/40 transition-all border-l-4 border-l-primary-fixed-dim">
<div className="flex justify-between items-start mb-6">
<div>
<h3 className="font-headline text-base font-semibold">Gửi Tiết Kiệm Ngân Hàng</h3>
<p className="text-xs text-on-surface-variant mt-1">Lãi suất kỳ hạn 12 tháng</p>
</div>
<div className="relative inline-block w-10 h-5 align-middle select-none">
<input checked="" className="sr-only peer" id="toggle1" type="checkbox"/>
<label className="block overflow-hidden h-5 rounded-full bg-surface-container-high cursor-pointer border border-outline-variant/20 peer-checked:bg-primary-container transition-colors" htmlFor="toggle1"></label>
<span className="absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform duration-200 ease-in peer-checked:translate-x-5"></span>
</div>
</div>
<div className="flex items-end justify-between">
<div className="space-y-1">
<p className="text-[10px] font-label text-on-surface-variant uppercase tracking-wider">Lãi Hiện Tại</p>
<p className="font-mono text-xl text-primary">6.84%</p>
</div>
<div className="w-24 h-8 bg-surface-container-lowest rounded overflow-hidden">
<div className="w-full h-full bg-gradient-to-r from-primary-container/10 via-primary-container/40 to-primary-container/10" style={{ clipPath: 'polygon(0% 80%, 10% 40%, 20% 60%, 30% 20%, 40% 50%, 50% 30%, 60% 70%, 70% 40%, 80% 60%, 90% 10%, 100% 50%, 100% 100%, 0% 100%)' }}></div>
</div>
</div>
</div>
{/*  Card 2  */}
<div className="glass p-6 rounded-xl hover:bg-surface-container-highest/40 transition-all border-l-4 border-l-secondary">
<div className="flex justify-between items-start mb-6">
<div>
<h3 className="font-headline text-base font-semibold">Đầu Tư Chứng Khoán</h3>
<p className="text-xs text-on-surface-variant mt-1">Danh mục cổ phiếu VN30</p>
</div>
<div className="relative inline-block w-10 h-5 align-middle select-none">
<input checked="" className="sr-only peer" id="toggle2" type="checkbox"/>
<label className="block overflow-hidden h-5 rounded-full bg-surface-container-high cursor-pointer border border-outline-variant/20 peer-checked:bg-primary-container transition-colors" htmlFor="toggle2"></label>
<span className="absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform duration-200 ease-in peer-checked:translate-x-5"></span>
</div>
</div>
<div className="flex items-end justify-between">
<div className="space-y-1">
<p className="text-[10px] font-label text-on-surface-variant uppercase tracking-wider">Lãi Dự Kiến</p>
<p className="font-mono text-xl text-secondary">15.50%</p>
</div>
<div className="w-24 h-8 bg-surface-container-lowest rounded overflow-hidden">
<div className="w-full h-full bg-gradient-to-r from-secondary/10 via-secondary/40 to-secondary/10" style={{ clipPath: 'polygon(0% 50%, 15% 70%, 30% 40%, 45% 80%, 60% 20%, 75% 50%, 90% 30%, 100% 60%, 100% 100%, 0% 100%)' }}></div>
</div>
</div>
</div>
</div>
{/*  Velocity Parameters Slider Card  */}
<div className="glass p-8 rounded-xl space-y-8">
<h3 className="font-headline text-base font-semibold flex items-center gap-2">
<span className="material-symbols-outlined text-primary-fixed-dim text-lg">tune</span>
                        Tham Số Tốc Độ
                    </h3>
<div className="space-y-6">
{/*  Slider 1  */}
<div className="space-y-4">
<div className="flex justify-between text-sm">
<label className="text-on-surface-variant font-medium">Tần Suất Lãi Kép</label>
<span className="font-mono text-primary">Mỗi 12h</span>
</div>
<div className="relative w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div className="absolute left-0 top-0 h-full w-[60%] bg-primary-fixed-dim shadow-[0_0_12px_rgba(0,219,233,0.4)]"></div>
<div className="absolute left-[60%] top-[-4px] w-3 h-3 bg-white rounded-full shadow-lg border-2 border-primary-fixed-dim"></div>
</div>
<div className="flex justify-between text-[10px] text-on-surface-variant/50 font-label tracking-widest uppercase">
<span>Chậm</span>
<span>Thời Gian Thực</span>
</div>
</div>
{/*  Slider 2  */}
<div className="space-y-4">
<div className="flex justify-between text-sm">
<label className="text-on-surface-variant font-medium">Tỷ Lệ Tái Đầu Tư</label>
<span className="font-mono text-primary">85%</span>
</div>
<div className="relative w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
<div className="absolute left-0 top-0 h-full w-[85%] bg-primary-fixed-dim shadow-[0_0_12px_rgba(0,219,233,0.4)]"></div>
<div className="absolute left-[85%] top-[-4px] w-3 h-3 bg-white rounded-full shadow-lg border-2 border-primary-fixed-dim"></div>
</div>
<div className="flex justify-between text-[10px] text-on-surface-variant/50 font-label tracking-widest uppercase">
<span>Bảo Thủ</span>
<span>Alpha Tối Đa</span>
</div>
</div>
</div>
</div>
</div>
{/*  AI Oracle Sidebar  */}
<div className="md:col-span-4 space-y-6">
<div className="glass p-6 rounded-xl border-t-2 border-t-primary-container h-full flex flex-col">
<div className="flex items-center gap-3 mb-8">
<div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center border border-primary-container/30">
<span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
</div>
<h3 className="font-headline font-semibold text-primary-container">Thông Tin Oracle</h3>
</div>
<div className="flex-1 space-y-6">
<p className="text-sm leading-relaxed text-on-surface/80">
                            Thị trường ngân hàng đang ổn định. Việc chuyển sang <span className="text-primary-fixed-dim font-mono">Gửi Tiết Kiệm Dài Hạn</span> sẽ giúp bạn tăng thêm <span className="text-primary-fixed-dim font-mono">2.5% lợi nhuận</span> mỗi năm.
                        </p>
<div className="p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
<div className="flex items-center gap-3 mb-3">
<span className="material-symbols-outlined text-secondary text-sm">trending_up</span>
<span className="text-[10px] font-label uppercase tracking-widest text-secondary">Dự Kiến Tài Sản 1 Năm</span>
</div>
<p className="font-mono text-2xl text-on-surface">125,450,000đ</p>
<p className="text-xs text-on-surface-variant mt-1">+12.4% so với hiện tại</p>
</div>
</div>
<button className="mt-8 w-full py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-headline font-bold rounded-xl transition-all hover:opacity-90 active:scale-95 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                        Áp Dụng Chiến Lược AI
                    </button>
</div>
</div>
</div>
</main>
{/*  Floating Action Button (JSON definition: medium_h-56px, icon: smart_toy)  */}
<div className="fixed bottom-24 right-6 z-40">
<button className="w-14 h-14 bg-primary-container text-on-primary-container rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform border border-white/20">
<span className="material-symbols-outlined text-3xl">smart_toy</span>
</button>
</div>
{/*  Bottom Navigation Bar (JSON definition)  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-outline-variant/10 px-6 py-2">
<div className="max-w-md mx-auto flex justify-between items-center">
{/*  Portfolio  */}
<Link to="/" className="flex flex-col items-center gap-1 py-1 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">home</span>
<span className="font-label text-[10px] tracking-tighter">Trang Chủ</span>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 py-1 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">account_balance_wallet</span>
<span className="font-label text-[10px] tracking-tighter">Ví Tiền</span>
</Link>
<Link to="/neural_forecast" className="flex flex-col items-center gap-1 py-1 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">insights</span>
<span className="font-label text-[10px] tracking-tighter">Dự Báo</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 py-1 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">receipt_long</span>
<span className="font-label text-[10px] tracking-tighter">Lịch Sử</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 py-1 text-primary-fixed-dim transition-colors relative">
<div className="absolute -top-1 w-1 h-1 bg-primary rounded-full"></div>
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>settings</span>
<span className="font-label text-[10px] tracking-tighter">Cài Đặt</span>
</Link>
</div>
</nav>

    </>
  );
}
