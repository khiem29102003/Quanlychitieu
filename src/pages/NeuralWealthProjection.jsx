import React from 'react';
import { Link } from 'react-router-dom';

export default function NeuralWealthProjection() {
  return (
    <>
      
{/*  Top Navigation  */}
<header className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between glass-panel">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/20 overflow-hidden">
<img alt="User Profile" className="w-full h-full object-cover" data-alt="Portrait of a professional user profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPTklf2dRYzRPZsZQafRTiHKKSy5cNgspMsN9tIpFCXqFi9X3oUvTD5HLy5o6MfKxNqSOWe85p1GN1YhKXvzPImRos19LNp1t32Xnok-t3RcYXmhARXFcblNtvenqiENNh5UUbpsjijLB0AimsL1yJaIeyEcAjF4fIElSM6rpKDZAyS-FAmnifZ3uPW06dv9x9nY79Xns61VmXU0pJQh2X-aVF3BUMNNbxfTwppaTqa6x7VZndfCLRL_QSkAIb3IvsaP78wSe5Bqy4"/>
</div>
<h1 className="font-headline text-xl font-bold tracking-tight text-primary">Kế Hoạch Tương Lai</h1>
</div>
<div className="flex items-center gap-3">
<button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant">
<span className="material-symbols-outlined">notifications</span>
</button>
</div>
</header>
<main className="max-w-7xl mx-auto px-6 pt-8 space-y-12">
{/*  Hero: Holographic Wealth Path  */}
<section className="relative">
<div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
<div>
<span className="text-xs font-label uppercase tracking-widest text-primary-fixed-dim">Mục Tiêu Tài Chính 2030</span>
<h2 className="font-headline text-4xl lg:text-6xl font-light mt-2 tracking-tighter">
<span className="font-mono text-primary">500,000,000</span><span className="text-on-surface/60">đ</span>
</h2>
<p className="text-on-surface-variant mt-2 max-w-md">Mô hình AI dự đoán khả năng tích lũy dựa trên thu nhập và thói quen chi tiêu hiện tại của bạn.</p>
</div>
<div className="flex gap-4">
<div className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/10">
<span className="block text-[10px] text-on-surface-variant font-label uppercase">Độ Khả Thi</span>
<span className="font-mono text-primary">82.5%</span>
</div>
<div className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/10">
<span className="block text-[10px] text-on-surface-variant font-label uppercase">Kịch Bản</span>
<span className="font-label text-secondary">Tiết Kiệm Kỷ Luật</span>
</div>
</div>
</div>
{/*  Chart Simulation  */}
<div className="relative h-[400px] w-full glass-panel rounded-full overflow-hidden p-8 flex items-end">
<div className="absolute inset-0 opacity-10 pointer-events-none">
<div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
</div>
{/*  SVG Chart Paths  */}
<svg className="absolute inset-0 w-full h-full px-8 pb-8" preserveAspectRatio="none" viewBox="0 0 1000 400">
{/*  Grid Lines  */}
<line stroke="rgba(132, 148, 149, 0.05)" strokeWidth="1" x1="0" x2="1000" y1="100" y2="100"></line>
<line stroke="rgba(132, 148, 149, 0.05)" strokeWidth="1" x1="0" x2="1000" y1="200" y2="200"></line>
<line stroke="rgba(132, 148, 149, 0.05)" strokeWidth="1" x1="0" x2="1000" y1="300" y2="300"></line>
{/*  Path: Conservative  */}
<path d="M0,380 Q250,350 500,320 T1000,280" fill="none" stroke="rgba(132, 148, 149, 0.2)" strokeDasharray="8 4" strokeWidth="2"></path>
{/*  Path: Aggressive (Primary)  */}
<path className="holographic-line" d="M0,380 Q250,340 500,220 T1000,40" fill="none" stroke="url(#cyan-grad)" strokeWidth="4"></path>
<defs>
<linearGradient id="cyan-grad" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" style={{ stopColor: '#00dbe9', stopOpacity: '0.2' }}></stop>
<stop offset="100%" style={{ stopColor: '#00f0ff', stopOpacity: '1' }}></stop>
</linearGradient>
</defs>
{/*  Data Points  */}
<circle cx="500" cy="220" fill="#00dbe9" r="4"></circle>
<text fill="#00dbe9" font-family="JetBrains Mono" font-size="12" x="510" y="210">2027: Mua Xe Máy</text>
</svg>
{/*  X-Axis Labels  */}
<div className="w-full flex justify-between text-[10px] font-mono text-on-surface-variant/50 relative z-10">
<span>2024</span>
<span>2025</span>
<span>2026</span>
<span>2027</span>
<span>2028</span>
<span>2030</span>
</div>
</div>
</section>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/*  Predictive Milestones  */}
<div className="lg:col-span-8 space-y-6">
<h3 className="font-headline text-xl tracking-tight flex items-center gap-2">
<span className="material-symbols-outlined text-primary-fixed-dim" style={{ fontVariationSettings: '"FILL" 1' }}>flag</span>
                    Các Cột Mốc Quan Trọng
                </h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="glass-panel p-6 rounded-xl hover:bg-surface-container-high transition-all group">
<div className="flex items-start justify-between mb-4">
<div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all">
<span className="material-symbols-outlined">payments</span>
</div>
<span className="font-mono text-xs text-on-surface-variant">T8 2025</span>
</div>
<h4 className="font-headline text-lg font-bold">Quỹ Dự Phòng 6 Tháng</h4>
<p className="text-sm text-on-surface-variant mt-1 leading-relaxed">Tích lũy đủ số tiền tương đương 6 tháng chi tiêu cơ bản để đối phó rủi ro. Rất khả quan.</p>
<div className="mt-4 pt-4 border-t border-outline-variant/10 flex items-center justify-between">
<span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant/60">Trạng Thái</span>
<span className="text-[10px] font-mono text-primary">ĐANG THỰC HIỆN</span>
</div>
</div>
<div className="glass-panel p-6 rounded-xl hover:bg-surface-container-high transition-all group border-l-2 border-l-secondary/30">
<div className="flex items-start justify-between mb-4">
<div className="w-12 h-12 rounded-full bg-secondary-container/10 flex items-center justify-center text-secondary group-hover:shadow-[0_0_20px_rgba(208,91,255,0.3)] transition-all">
<span className="material-symbols-outlined">school</span>
</div>
<span className="font-mono text-xs text-on-surface-variant">T1 2026</span>
</div>
<h4 className="font-headline text-lg font-bold">Hoàn Thành Khóa Học</h4>
<p className="text-sm text-on-surface-variant mt-1 leading-relaxed">Đủ ngân sách cho khóa đào tạo chuyên sâu để nâng cao thu nhập trong tương lai.</p>
<div className="mt-4 pt-4 border-t border-outline-variant/10 flex items-center justify-between">
<span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant/60">Mục Tiêu</span>
<span className="text-[10px] font-mono text-secondary">ĐẦU TƯ BẢN THÂN</span>
</div>
</div>
</div>
</div>
{/*  Neural Scenarios (Sliders)  */}
<div className="lg:col-span-4 glass-panel p-8 rounded-full flex flex-col gap-8">
<div>
<h3 className="font-headline text-xl tracking-tight mb-2">Giả Lập Kế Hoạch</h3>
<p className="text-xs text-on-surface-variant">Thay đổi các thông số để xem sự thay đổi của tương lai.</p>
</div>
<div className="space-y-10">
<div className="space-y-4">
<div className="flex justify-between items-center">
<label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Mức Độ Tiết Kiệm</label>
<span className="font-mono text-primary text-sm">Cố Gắng 25%</span>
</div>
<input className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer custom-slider" type="range"/>
<div className="flex justify-between text-[10px] text-on-surface-variant/40">
<span>TỐI THIỂU</span>
<span>TỐI ĐA</span>
</div>
</div>
<div className="space-y-4">
<div className="flex justify-between items-center">
<label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Lương Dự Kiến Tăng</label>
<span className="font-mono text-primary text-sm">10% / Năm</span>
</div>
<input className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer custom-slider" type="range"/>
<div className="flex justify-between text-[10px] text-on-surface-variant/40">
<span>ỔN ĐỊNH</span>
<span>TĂNG TRƯỞNG</span>
</div>
</div>
<div className="space-y-4">
<div className="flex justify-between items-center">
<label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Gợi Ý Từ Trợ Lý</label>
<span className="font-mono text-secondary text-sm">Kỷ Luật</span>
</div>
<div className="flex gap-2">
<button className="flex-1 py-3 text-xs font-label bg-surface-container-highest border border-outline-variant/20 rounded hover:bg-surface-container-high transition-colors">TỰ TAY</button>
<button className="flex-1 py-3 text-xs font-label bg-primary/10 border border-primary/40 text-primary rounded">TỰ ĐỘNG</button>
</div>
</div>
</div>
<div className="mt-auto">
<button className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-headline font-bold rounded-lg shadow-[0_0_30px_rgba(0,219,233,0.3)] hover:shadow-[0_0_50px_rgba(0,219,233,0.5)] transition-all flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-xl">refresh</span>
                        Cập Nhật Dự Tính Tương Lai
                    </button>
</div>
</div>
</div>
</main>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel px-6 py-3 flex items-center justify-around border-t border-outline-variant/10 lg:hidden">
<Link className="flex flex-col items-center gap-1 text-on-surface-variant opacity-60" to="/">
<span className="material-symbols-outlined">dashboard</span>
<span className="font-label text-[10px] uppercase">Trang Chủ</span>
</Link>
<Link className="flex flex-col items-center gap-1 text-primary" to="/neural_wealth_projection">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>event_upcoming</span>
<span className="font-label text-[10px] uppercase">Kế Hoạch</span>
</Link>
<Link className="flex flex-col items-center gap-1 text-on-surface-variant opacity-60" to="/transaction_matrix">
<span className="material-symbols-outlined">receipt_long</span>
<span className="font-label text-[10px] uppercase">Lịch Sử</span>
</Link>
<Link className="flex flex-col items-center gap-1 text-on-surface-variant opacity-60" to="/oracle_finance_ai_oracle_sidebar">
<span className="material-symbols-outlined">psychology</span>
<span className="font-label text-[10px] uppercase">Trợ Lý</span>
</Link>
</nav>
{/*  FAB: AI Oracle Orb  */}
<button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-tr from-primary to-secondary rounded-full shadow-[0_0_30px_rgba(0,219,233,0.4)] flex items-center justify-center text-on-primary-fixed group transition-all hover:scale-110">
<span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
{/*  Aura Ring  */}
<div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping opacity-30"></div>
</button>

    </>
  );
}
