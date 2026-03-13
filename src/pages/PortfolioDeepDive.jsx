import React from 'react';
import { Link } from 'react-router-dom';

export default function PortfolioDeepDive() {
  return (
    <>
      
{/*  Top Navigation  */}
<header className="sticky top-0 z-50 glass-panel px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-4">
<Link to="/"><span className="material-symbols-outlined text-primary" data-icon="arrow_back">arrow_back</span></Link>
<h1 className="font-headline font-bold text-xl tracking-tight">Phân Tích Chuyên Sâu</h1>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary" data-icon="share">share</span>
</div>
</header>
<main className="container mx-auto px-6 pt-12">
{/*  Aurora Background elements (Absolute)  */}
<div className="absolute top-40 left-[-10%] w-96 h-96 bg-surface-tint opacity-20 aurora-blur rounded-full -z-10"></div>
<div className="absolute bottom-40 right-[-10%] w-96 h-96 bg-secondary opacity-10 aurora-blur rounded-full -z-10"></div>
{/*  Hero Section: Asymmetrical Layout  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
<div className="lg:col-span-8 flex flex-col justify-center">
<p className="font-label text-outline-variant tracking-[0.2em] mb-4">TỔNG GIÁ TRỊ TÀI SẢN</p>
<div className="flex items-baseline gap-4 mb-2">
<span className="font-mono text-6xl md:text-8xl font-bold holographic-glow text-primary">1,284,092,000<span className="text-3xl opacity-50">đ</span></span>
</div>
<div className="flex items-center gap-3">
<div className="flex items-center bg-surface-container-highest/40 px-3 py-1 rounded-full border border-primary/20">
<span className="material-symbols-outlined text-primary text-sm mr-1" data-icon="trending_up">trending_up</span>
<span className="font-mono text-primary font-bold">Tăng trưởng AI +12.4%</span>
</div>
<span className="text-on-surface-variant text-sm font-body">Ước tính hiệu quả bởi Trợ Lý AI</span>
</div>
</div>
{/*  Allocation Radar (Visualized as Bento Sub-element)  */}
<div className="lg:col-span-4 glass-panel p-8 rounded-full aspect-square flex items-center justify-center relative overflow-hidden group">
<div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
<img className="w-full h-full object-cover" data-alt="Abstract geometric data nodes and connections" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBX1C1RRLrsXlt4u7HGSjo2K0V1PH17MNNA82rSKLdETO4wvX1hu6UF8_6BSXE2QRRnLfy2CLAwI0ZgHpCafay2rIUEaiuD5g02-Q3t31cDLBc2TuG1jDgNmRk26_W2skvzOMt05E2SOX4OPjRW4j1ITXWv1XUP2jRoFbA0U8gPURpJQTGcE_vQqB0KK1bhOhJXHMf1W7Jo4KocJJpHKtEvnsgAXf5TnpQcjAXVNAklw8Txko2sGs5fPnrVRQNxQho15CFGhRH7TvWs"/>
</div>
<div className="relative z-10 w-full h-full flex items-center justify-center">
{/*  Fake Geometric Radar Chart  */}
<div className="w-full h-full border-2 border-dashed border-outline-variant/30 rounded-full flex items-center justify-center">
<div className="w-3/4 h-3/4 border-2 border-dashed border-outline-variant/40 rounded-full flex items-center justify-center">
<div className="w-1/2 h-1/2 border-2 border-primary/30 rounded-full"></div>
</div>
{/*  Radar Points  */}
<div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 bg-primary w-2 h-2 rounded-full shadow-[0_0_10px_#dbfcff]"></div>
<div className="absolute bottom-1/4 right-0 bg-secondary w-2 h-2 rounded-full shadow-[0_0_10px_#ecb1ff]"></div>
<div className="absolute bottom-1/4 left-0 bg-surface-tint w-2 h-2 rounded-full shadow-[0_0_10px_#00dbe9]"></div>
{/*  Axis Labels  */}
<span className="absolute top-4 font-label text-[10px] tracking-widest text-primary">AN TOÀN</span>
<span className="absolute bottom-12 right-4 font-label text-[10px] tracking-widest text-secondary rotate-45">MẠO HIỂM</span>
<span className="absolute bottom-12 left-4 font-label text-[10px] tracking-widest text-surface-tint -rotate-45">TẤN CÔNG</span>
</div>
</div>
</div>
</section>
{/*  Performance Matrix: Grid Layout  */}
<section className="mb-16">
<div className="flex items-center justify-between mb-8">
<h2 className="font-headline text-2xl font-bold tracking-tight">Ma Trận Hiệu Quả</h2>
<div className="flex gap-2">
<span className="bg-surface-container-highest px-4 py-1 rounded-lg text-sm text-on-surface">24H</span>
<span className="bg-surface-container-low px-4 py-1 rounded-lg text-sm text-on-surface-variant">7D</span>
<span className="bg-surface-container-low px-4 py-1 rounded-lg text-sm text-on-surface-variant">1M</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{/*  Asset Card 1  */}
<div className="glass-panel p-6 rounded-xl hover:bg-surface-container-high/60 transition-all cursor-pointer">
<div className="flex justify-between items-start mb-6">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="neurology">neurology</span>
</div>
<div>
<h3 className="font-headline font-bold text-lg">Neural Crypto</h3>
<p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">NET-4096</p>
</div>
</div>
<div className="text-right">
<p className="font-mono text-primary font-bold">$42.01k</p>
<p className="text-[10px] text-primary/60">+4.2%</p>
</div>
</div>
<div className="h-16 w-full flex items-end gap-1 mb-4">
<div className="flex-1 bg-primary/10 h-1/2 rounded-t-sm"></div>
<div className="flex-1 bg-primary/20 h-2/3 rounded-t-sm"></div>
<div className="flex-1 bg-primary/10 h-1/3 rounded-t-sm"></div>
<div className="flex-1 bg-primary/30 h-3/4 rounded-t-sm"></div>
<div className="flex-1 bg-primary h-full rounded-t-sm shadow-[0_0_10px_#dbfcff]"></div>
</div>
<div className="flex justify-between text-[10px] font-label text-outline uppercase">
<span>Risk: Low</span>
<span>Vol: 0.22</span>
</div>
</div>
{/*  Asset Card 2  */}
<div className="glass-panel p-6 rounded-xl hover:bg-surface-container-high/60 transition-all cursor-pointer">
<div className="flex justify-between items-start mb-6">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
<span className="material-symbols-outlined" data-icon="memory">memory</span>
</div>
<div>
<h3 className="font-headline font-bold text-lg">Quantum Tech</h3>
<p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">Q-BITS</p>
</div>
</div>
<div className="text-right">
<p className="font-mono text-secondary font-bold">$218.4k</p>
<p className="text-[10px] text-secondary/60">-1.8%</p>
</div>
</div>
<div className="h-16 w-full flex items-end gap-1 mb-4">
<div className="flex-1 bg-secondary/10 h-4/5 rounded-t-sm"></div>
<div className="flex-1 bg-secondary/20 h-3/5 rounded-t-sm"></div>
<div className="flex-1 bg-secondary/10 h-1/2 rounded-t-sm"></div>
<div className="flex-1 bg-secondary/30 h-2/5 rounded-t-sm"></div>
<div className="flex-1 bg-surface-container-highest h-1/5 rounded-t-sm"></div>
</div>
<div className="flex justify-between text-[10px] font-label text-outline uppercase">
<span>Risk: High</span>
<span>Vol: 0.89</span>
</div>
</div>
{/*  Asset Card 3  */}
<div className="glass-panel p-6 rounded-xl border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all cursor-pointer">
<div className="flex justify-between items-start mb-6">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface-tint/10 flex items-center justify-center text-surface-tint">
<span className="material-symbols-outlined" data-icon="rocket_launch">rocket_launch</span>
</div>
<div>
<h3 className="font-headline font-bold text-lg">Orbital Index</h3>
<p className="text-xs text-on-surface-variant font-mono uppercase tracking-wider">SPACE-X</p>
</div>
</div>
<div className="text-right">
<p className="font-mono text-surface-tint font-bold">$92.1k</p>
<p className="text-[10px] text-surface-tint/60">+18.2%</p>
</div>
</div>
<div className="h-16 w-full flex items-end gap-1 mb-4">
<div className="flex-1 bg-surface-tint/10 h-1/5 rounded-t-sm"></div>
<div className="flex-1 bg-surface-tint/20 h-2/5 rounded-t-sm"></div>
<div className="flex-1 bg-surface-tint/10 h-3/5 rounded-t-sm"></div>
<div className="flex-1 bg-surface-tint/30 h-4/5 rounded-t-sm"></div>
<div className="flex-1 bg-surface-tint h-full rounded-t-sm shadow-[0_0_10px_#00dbe9]"></div>
</div>
<div className="flex justify-between text-[10px] font-label text-outline uppercase">
<span>Risk: Spec</span>
<span>Vol: 1.45</span>
</div>
</div>
</div>
</section>
{/*  Risk Assessment & AI Insight  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
{/*  Volatility Gauge  */}
<div className="lg:col-span-5 glass-panel p-8 rounded-xl flex flex-col items-center">
<h3 className="font-label text-sm tracking-widest text-outline-variant mb-8 uppercase">Volatility Index</h3>
<div className="relative w-48 h-24 overflow-hidden">
<div className="absolute inset-0 border-[12px] border-surface-container-highest rounded-t-full"></div>
<div className="absolute inset-0 border-[12px] border-primary rounded-t-full" style={{ clipPath: 'polygon(0 0, 65% 0, 65% 100%, 0% 100%)' }}></div>
<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full z-10"></div>
</div>
<div className="text-center mt-4">
<p className="font-mono text-4xl font-bold text-primary">6.4</p>
<p className="text-xs text-on-surface-variant font-body">Stable-Growth Phase</p>
</div>
<div className="grid grid-cols-3 gap-8 w-full mt-8 border-t border-outline-variant/10 pt-6">
<div className="text-center">
<p className="text-[10px] text-outline-variant uppercase">Beta</p>
<p className="font-mono text-sm">1.12</p>
</div>
<div className="text-center">
<p className="text-[10px] text-outline-variant uppercase">Sharp</p>
<p className="font-mono text-sm">2.4</p>
</div>
<div className="text-center">
<p className="text-[10px] text-outline-variant uppercase">Value</p>
<p className="font-mono text-sm">94%</p>
</div>
</div>
</div>
{/*  AI Summary Card  */}
<div className="lg:col-span-7 glass-panel p-8 rounded-xl flex flex-col">
<div className="flex items-center gap-3 mb-6">
<span className="material-symbols-outlined text-primary text-3xl" data-icon="psychology" data-weight="fill">psychology</span>
<div>
<h3 className="font-headline font-bold text-xl">Phân Tích Trợ Lý AI</h3>
<p className="text-xs text-on-surface-variant">Thông tin tài chính thời gian thực</p>
</div>
</div>
<div className="bg-surface-container-lowest/50 p-6 rounded-lg border-l-2 border-primary/40 flex-1">
<p className="font-body text-on-surface/90 leading-relaxed mb-4">
                        Danh mục của bạn đang cho thấy sự <span className="text-primary font-bold">phối hợp hoàn hảo</span> với xu hướng thị trường Quý 3. Các tài sản tiết kiệm đã đạt chu kỳ hiệu quả cao nhất.
                    </p>
<p className="font-body text-on-surface/70 leading-relaxed">
                        Gợi ý: Tái cơ cấu 4% lợi nhuận từ các khoản đầu tư mạo hiểm sang các quỹ an toàn để bảo vệ thành quả trước dự báo biến động trong 48 giờ tới.
                    </p>
</div>
<div className="mt-6 flex gap-4">
<button className="flex-1 bg-gradient-to-r from-primary to-primary-fixed-dim text-on-primary-fixed py-3 rounded-md font-label font-bold text-sm tracking-widest uppercase hover:opacity-90 transition-opacity">Thực Hiện Tái Cấu Trúc</button>
<button className="px-6 py-3 border border-outline-variant/30 rounded-md font-label text-xs uppercase tracking-widest hover:bg-surface-container-highest/40 transition-all">Chi Tiết</button>
</div>
</div>
</section>
</main>
{/*  FAB  */}
<button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-tr from-primary to-surface-tint rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,219,233,0.4)] z-50">
<span className="material-symbols-outlined text-on-primary-fixed text-3xl" data-icon="psychology">psychology</span>
</button>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-0 left-0 right-0 glass-panel border-t border-outline-variant/10 px-4 py-2 z-50">
<div className="flex justify-around items-center">
<Link to="/neural_portfolio_audit" className="flex flex-col items-center gap-1 group cursor-pointer text-primary">
<span className="material-symbols-outlined text-2xl" data-icon="account_balance_wallet" data-weight="fill">account_balance_wallet</span>
<span className="font-label text-[10px] tracking-wider uppercase">Ví Tiền</span>
</Link>
<Link to="/oracle_finance_dashboard" className="flex flex-col items-center gap-1 group cursor-pointer text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="analytics">analytics</span>
<span className="font-label text-[10px] tracking-wider uppercase">Trang Chủ</span>
</Link>
<div className="flex flex-col items-center gap-1 group cursor-pointer text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="monitoring">monitoring</span>
<span className="font-label text-[10px] tracking-wider uppercase">Lịch Sử</span>
</div>
<div className="flex flex-col items-center gap-1 group cursor-pointer text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="swap_horiz">swap_horiz</span>
<span className="font-label text-[10px] tracking-wider uppercase">Dự Báo</span>
</div>
<div className="flex flex-col items-center gap-1 group cursor-pointer text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined text-2xl" data-icon="psychology">psychology</span>
<span className="font-label text-[10px] tracking-wider uppercase">Cài Đặt</span>
</div>
</div>
</nav>

    </>
  );
}
