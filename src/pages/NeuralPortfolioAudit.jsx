import React from 'react';
import { Link } from 'react-router-dom';

export default function NeuralPortfolioAudit() {
  return (
    <>
      
{/*  TopAppBar  */}
<nav className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between glass border-b-0">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center overflow-hidden">
<img alt="User avatar" className="w-full h-full object-cover" data-alt="User profile avatar placeholder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApEFWtqYh5scdgTuKtr0J9wxty3Aerm-gTVD5VdhZQIc_5HBxOQax0xLtZiNYNQvtzGHvYigDkZUgrtixmOPzCsRBSSgEz5m5amMD917Qn8-1-Ey4vsaOWahwE2ylWCE_fdqjY8sywhutuCDWbOlhg7vfGDfRYimMa8im1vkOYKiJZtw3Ci_ia4Odt2C6pkKiGLeiAuNxkihthpIRuPZtWlBR9Ij1MbvO39bg35ejbhLzKX42nAQM7fbX_LyKw1J-LI8_gfvBWfDZb"/>
</div>
<h1 className="font-headline text-xl font-bold tracking-tight text-on-surface">Kiểm Toán Tài Chính</h1>
</div>
<div className="flex items-center gap-4">
<button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">notifications</span>
</button>
</div>
</nav>
<main className="max-w-7xl mx-auto px-6 pt-8 space-y-12">
{/*  Neural Health Score Centerpiece  */}
<section className="relative flex flex-col items-center justify-center py-12">
{/*  Aurora Background Bleed  */}
<div className="absolute -z-10 w-[500px] h-[500px] bg-primary-fixed-dim/10 blur-[120px] rounded-full"></div>
<div className="relative w-72 h-72 flex items-center justify-center">
{/*  Radial Gauge Simulation  */}
<svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
<circle className="text-surface-container-highest" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeWidth="2"></circle>
<circle cx="50" cy="50" fill="none" r="45" stroke="url(#gradient)" strokeDasharray="283" stroke-dashoffset="51" strokeLinecap="round" strokeWidth="3"></circle>
<defs>
<linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" stopColor="#00f0ff"></stop>
<stop offset="100%" stopColor="#d05bff"></stop>
</linearGradient>
</defs>
</svg>
<div className="text-center z-10">
<div className="font-mono text-6xl font-bold text-primary text-glow">82<span className="text-2xl text-on-surface-variant">/100</span></div>
<div className="mt-2 font-label text-xs tracking-[0.2em] text-primary-fixed-dim opacity-80 uppercase">SỨC KHỎE TÀI CHÍNH: TỐT</div>
</div>
{/*  Abstract Data Nodes around the center  */}
<div className="absolute top-0 right-0 p-2 glass rounded-xl border border-primary/20 -translate-y-4 translate-x-12">
<div className="text-[10px] font-mono text-primary">+4.2% Volatility Edge</div>
</div>
<div className="absolute bottom-12 left-0 p-2 glass rounded-xl border border-secondary/20 -translate-x-16">
<div className="text-[10px] font-mono text-secondary">99.2% Sync Rate</div>
</div>
</div>
</section>
{/*  Bento Grid Layout for Matrix and Liquidity  */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/*  Diversification Matrix  */}
<div className="lg:col-span-7 glass rounded-3xl p-8 cyber-border overflow-hidden relative">
<div className="flex justify-between items-start mb-8">
<div>
<h2 className="font-headline text-2xl font-semibold text-on-surface">Ma Trận Phân Bổ</h2>
<p className="text-on-surface-variant text-sm mt-1">Tương quan tài sản thực tế</p>
</div>
<div className="glass px-3 py-1 rounded-full border border-outline-variant">
<span className="text-[10px] font-mono text-primary-fixed-dim">LIVE_DATA_STREAM</span>
</div>
</div>
<div className="h-64 w-full relative flex items-center justify-center">
{/*  Abstract geometric shapes for correlation  */}
<div className="absolute w-48 h-48 border border-primary/10 rounded-full animate-pulse"></div>
<div className="absolute w-32 h-32 border border-secondary/20 rotate-45"></div>
<div className="grid grid-cols-3 gap-12 w-full max-w-lg z-10">
<div className="text-center">
<div className="w-16 h-16 mx-auto rounded-full bg-surface-container-low border border-primary/30 flex items-center justify-center mb-3">
<span className="material-symbols-outlined text-primary">savings</span>
</div>
<span className="font-label text-xs text-on-surface-variant">TIẾT KIỆM</span>
<div className="font-mono text-primary text-sm">ỔN ĐỊNH</div>
</div>
<div className="text-center">
<div className="w-16 h-16 mx-auto rounded-full bg-surface-container-low border border-secondary/30 flex items-center justify-center mb-3">
<span className="material-symbols-outlined text-secondary">trending_up</span>
</div>
<span className="font-label text-xs text-on-surface-variant">ĐẦU TƯ</span>
<div className="font-mono text-secondary text-sm">TĂNG TRƯỞNG</div>
</div>
<div className="text-center">
<div className="w-16 h-16 mx-auto rounded-full bg-surface-container-low border border-on-surface-variant/30 flex items-center justify-center mb-3">
<span className="material-symbols-outlined text-on-surface-variant">home</span>
</div>
<span className="font-label text-xs text-on-surface-variant">NHÀ ĐẤT</span>
<div className="font-mono text-on-surface-variant text-sm">CỐ ĐỊNH</div>
</div>
</div>
{/*  SVG Lines connecting nodes  */}
<svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" preserveAspectRatio="none">
<path d="M 25% 50% Q 50% 10% 75% 50%" fill="none" stroke="url(#lineGrad)" strokeWidth="1"></path>
<path d="M 15% 50% Q 50% 90% 85% 50%" fill="none" stroke="url(#lineGrad)" strokeWidth="1"></path>
<defs>
<linearGradient id="lineGrad" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" stopColor="#00f0ff"></stop>
<stop offset="100%" stopColor="#d05bff"></stop>
</linearGradient>
</defs>
</svg>
</div>
</div>
{/*  Abyssal Liquidity  */}
<div className="lg:col-span-5 glass rounded-3xl p-8 cyber-border flex flex-col justify-between">
<div>
<h2 className="font-headline text-2xl font-semibold text-on-surface">Thanh Khoản Tổng</h2>
<p className="text-on-surface-variant text-sm mt-1">Khả năng rút tiền mặt dự phòng</p>
</div>
<div className="space-y-10 mt-8">
<div className="space-y-3">
<div className="flex justify-between items-end">
<span className="font-label text-sm text-primary">Sẵn sàng sử dụng</span>
<span className="font-mono text-lg text-primary">30,000,000đ</span>
</div>
<div className="h-3 w-full bg-surface-container-lowest rounded-full overflow-hidden p-[1px]">
<div className="h-full w-[65%] bg-gradient-to-r from-primary to-primary-container rounded-full shadow-[0_0_10px_rgba(0,240,255,0.4)]"></div>
</div>
</div>
<div className="space-y-3">
<div className="flex justify-between items-end">
<span className="font-label text-sm text-on-surface-variant">Tiền gửi kỳ hạn</span>
<span className="font-mono text-lg text-on-surface-variant">120,000,000đ</span>
</div>
<div className="h-3 w-full bg-surface-container-lowest rounded-full overflow-hidden p-[1px]">
<div className="h-full w-[35%] bg-surface-container-highest rounded-full border-r border-outline-variant"></div>
</div>
</div>
</div>
<div className="mt-12 p-4 bg-primary/5 rounded-xl border border-primary/10">
<p className="text-xs text-primary-fixed-dim/80 leading-relaxed italic">
                        "Dự phòng thanh khoản cao hơn 14% so với mức an toàn. Bạn hoàn toàn yên tâm trước các biến động chi tiêu bất ngờ."
                    </p>
</div>
</div>
</div>
{/*  Diagnostic Insights Section  */}
<section className="space-y-6">
<h2 className="font-headline text-2xl font-semibold text-on-surface">Chẩn Đoán Tài Chính</h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{/*  Insight Card 1  */}
<div className="glass p-6 rounded-2xl cyber-border group hover:bg-surface-container-high transition-all flex gap-6">
<div className="w-12 h-12 shrink-0 rounded-xl bg-error/10 border border-error/30 flex items-center justify-center">
<span className="material-symbols-outlined text-error">warning</span>
</div>
<div className="space-y-2">
<h3 className="font-headline text-lg font-medium text-on-surface">Correlation Alert</h3>
<p className="text-sm text-on-surface-variant leading-relaxed">High concentration in Tech nodes identified. Exposure exceeds recommended safety variance by <span className="font-mono text-error">12.4%</span>.</p>
<div className="pt-2 flex items-center gap-2 text-xs font-mono text-primary-fixed-dim">
<span className="material-symbols-outlined text-sm">bolt</span>
                            AUTO-FIX AVAILABLE
                        </div>
</div>
</div>
{/*  Insight Card 2  */}
<div className="glass p-6 rounded-2xl cyber-border group hover:bg-surface-container-high transition-all flex gap-6">
<div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
<span className="material-symbols-outlined text-primary">auto_awesome</span>
</div>
<div className="space-y-2">
<h3 className="font-headline text-lg font-medium text-on-surface">Optimization Path</h3>
<p className="text-sm text-on-surface-variant leading-relaxed">Diversify into <span className="text-primary">Liquid Abyssal Bonds</span> to capture a projected <span className="font-mono text-primary">+2.1%</span> yield increase.</p>
<div className="pt-2 flex items-center gap-2 text-xs font-mono text-primary-fixed-dim">
<span className="material-symbols-outlined text-sm">trending_up</span>
                            HIGH CONFIDENCE
                        </div>
</div>
</div>
</div>
</section>
{/*  Interactive Controls  */}
<div className="flex flex-wrap items-center justify-center gap-6 py-8">
<button className="px-8 py-4 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-headline font-bold text-sm tracking-wider uppercase flex items-center gap-3 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all">
                Execute Neural Rebalance
                <span className="material-symbols-outlined">psychology</span>
</button>
<button className="px-8 py-4 rounded-xl glass border border-outline-variant text-on-surface font-headline font-bold text-sm tracking-wider uppercase flex items-center gap-3 hover:border-primary/50 transition-all">
                Export Audit Log
                <span className="material-symbols-outlined">download</span>
</button>
</div>
</main>
{/*  FAB  */}
<button className="fixed bottom-24 right-8 w-14 h-14 rounded-full bg-gradient-to-tr from-secondary to-secondary-container text-on-secondary-container flex items-center justify-center shadow-lg shadow-secondary/20 z-50">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
</button>
{/*  BottomNavBar  */}
<nav className="fixed bottom-0 inset-x-0 glass border-t-0 py-3 px-6 flex justify-around items-center z-50 rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
<Link to="/" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined">home</span>
<span className="text-[10px] font-label font-medium">Trang Chủ</span>
</Link>
<Link to="/neural_portfolio_audit" className="flex flex-col items-center gap-1 text-primary">
<span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>analytics</span>
<span className="text-[10px] font-label font-medium">Kiểm Toán</span>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined">account_balance_wallet</span>
<span className="text-[10px] font-label font-medium">Ví Tiền</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined">receipt_long</span>
<span className="text-[10px] font-label font-medium">Lịch Sử</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined">settings</span>
<span className="text-[10px] font-label font-medium">Cài Đặt</span>
</Link>
</nav>
{/*  Background Decoration  */}
<div className="fixed top-1/4 -left-64 w-96 h-96 bg-primary/10 blur-[150px] pointer-events-none"></div>
<div className="fixed bottom-1/4 -right-64 w-96 h-96 bg-secondary/10 blur-[150px] pointer-events-none"></div>

    </>
  );
}
