import React from 'react';
import { Link } from 'react-router-dom';

export default function SystemStatusNodeMap() {
  return (
    <>
      
{/*  Background Elements  */}
<div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
<div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] aurora-cyan"></div>
<div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] aurora-purple"></div>
<div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none"></div>
</div>
{/*  Top Navigation  */}
<header className="sticky top-0 z-50 glass-panel px-6 h-16 flex items-center justify-between border-b border-outline-variant/10">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary-fixed-dim cursor-pointer">menu</span>
<h1 className="font-headline text-xl font-medium tracking-tight">Trạng Thái Hệ Thống</h1>
</div>
<div className="flex items-center gap-6">
<div className="hidden md:flex items-center gap-2 px-3 py-1 glass-panel rounded-full border border-primary-fixed/20">
<div className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-pulse node-pulse"></div>
<span className="text-[10px] font-mono tracking-widest text-primary-fixed-dim">HỆ THỐNG AI: HOẠT ĐỘNG</span>
</div>
<span className="material-symbols-outlined text-primary-fixed-dim cursor-pointer">account_circle</span>
</div>
</header>
<main className="max-w-7xl mx-auto p-6 space-y-8 pb-32">
{/*  Global Node Topology (Holographic Centerpiece)  */}
<section className="relative w-full aspect-[21/9] md:aspect-[21/7] glass-panel rounded-xl overflow-hidden flex items-center justify-center">
<div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
{/*  Map Visualization  */}
<div className="relative w-full h-full flex items-center justify-center p-8">
<img alt="Abstract digital world map with neon glowing data lines" className="w-full h-full object-contain opacity-60 mix-blend-screen grayscale contrast-125" data-alt="Digital holographic world map with glowing cyan data nodes and connections" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwrVrKp6FV9z-vbdJvvYzNKIzwl7YBwh4gRrDscfNczaYWoSmUrqzcPFKQa3RJ35yYR2trjAupVX5ZU2KEojM6YaXcyDFrcvMRAwe3QD3PjBI749OjRFLUwPOcKBL13ZhQCLIpMbZwmOBHClcFmTQYYjo7_z77X3i10Axc2dZTEV5eH5CGQoaRYY15OXnCKp7vQ0Gf76SUkW15K_YYbFeIH2MBP3Is_WyQKPSt2Vxxb_qHX2swhW7TV9vuCU55saofgxGN_nUR1EUN"/>
{/*  Overlay Glowing Elements (Abstract Markers)  */}
<div className="absolute top-1/4 left-1/3 w-3 h-3 bg-primary-fixed-dim rounded-full node-pulse"></div>
<div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-secondary rounded-full shadow-[0_0_15px_rgba(208,91,255,0.6)]"></div>
<div className="absolute top-1/2 right-1/2 w-2 h-2 bg-primary-fixed-dim rounded-full node-pulse"></div>
</div>
{/*  Dashboard Overlay Labels  */}
<div className="absolute top-6 left-6 font-headline">
<p className="text-[10px] text-outline uppercase tracking-[0.3em]">Khu Vực Hoạt Động</p>
<h2 className="text-3xl font-light text-primary tracking-tighter">Cấu Trúc Tổng Thể</h2>
</div>
<div className="absolute bottom-6 right-6 flex items-center gap-8 font-mono text-[11px] text-on-surface-variant">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 bg-primary-fixed-dim rounded-full"></span>
<span>CHÍNH: 1.429 PHÂN ĐOẠN</span>
</div>
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
<span>DỰ PHÒNG: 84 PHÂN ĐOẠN</span>
</div>
</div>
</section>
{/*  Stats & Node Performance Bento Grid  */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
{/*  Protocol Health Vitals  */}
<div className="md:col-span-4 glass-panel rounded-xl p-6 flex flex-col justify-between space-y-8">
<div>
<h3 className="font-headline text-sm font-semibold text-outline uppercase tracking-widest mb-6">Sức Khỏe Hệ Thống</h3>
<div className="space-y-6">
<div className="flex justify-between items-end border-b border-outline-variant/20 pb-2">
<span className="text-on-surface-variant text-sm font-body">Throughput</span>
<span className="font-mono text-xl text-primary text-glow">14.2k TPS</span>
</div>
<div className="flex justify-between items-end border-b border-outline-variant/20 pb-2">
<span className="text-on-surface-variant text-sm font-body">Block Height</span>
<span className="font-mono text-xl text-primary text-glow">8,421,092</span>
</div>
<div className="flex justify-between items-end border-b border-outline-variant/20 pb-2">
<span className="text-on-surface-variant text-sm font-body">Network Consensus</span>
<span className="font-mono text-xl text-primary text-glow">99.8%</span>
</div>
</div>
</div>
<div className="pt-4">
<button className="w-full py-3 rounded-xl bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-label font-semibold text-sm transition-transform active:scale-95 shadow-lg shadow-primary-container/20">
                        Quét Mối Đe Dọa
                    </button>
</div>
</div>
{/*  Latency Matrix  */}
<div className="md:col-span-8 space-y-6">
<div className="flex justify-between items-center">
<h3 className="font-headline text-sm font-semibold text-outline uppercase tracking-widest">Ma Trận Trễ</h3>
<div className="flex gap-2">
<span className="px-3 py-1 rounded-full bg-surface-container-high text-[10px] font-mono text-primary-fixed-dim border border-primary-fixed/20">DỮ LIỆU TRỰC TIẾP</span>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
{/*  Node Card  */}
<div className="glass-panel p-5 rounded-xl border-l-2 border-l-primary-fixed-dim relative group hover:bg-surface-container-high/40 transition-colors">
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="font-headline font-bold text-lg leading-tight">Node Alpha</h4>
<p className="text-[10px] font-mono text-outline">REGION: US-EAST-1</p>
</div>
<span className="material-symbols-outlined text-primary-fixed-dim text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>sensors</span>
</div>
<div className="flex items-center gap-3">
<span className="font-mono text-2xl text-primary-fixed-dim">12ms</span>
<div className="h-1 flex-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-primary-fixed-dim w-4/5 rounded-full"></div>
</div>
</div>
</div>
{/*  Node Card  */}
<div className="glass-panel p-5 rounded-xl border-l-2 border-l-secondary relative group hover:bg-surface-container-high/40 transition-colors">
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="font-headline font-bold text-lg leading-tight">Node Beta</h4>
<p className="text-[10px] font-mono text-outline">REGION: EU-WEST-2</p>
</div>
<span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>sensors</span>
</div>
<div className="flex items-center gap-3">
<span className="font-mono text-2xl text-secondary">48ms</span>
<div className="h-1 flex-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary w-2/5 rounded-full"></div>
</div>
</div>
</div>
{/*  Node Card  */}
<div className="glass-panel p-5 rounded-xl border-l-2 border-l-primary-fixed-dim relative group hover:bg-surface-container-high/40 transition-colors">
<div className="flex justify-between items-start mb-4">
<div>
<h4 className="font-headline font-bold text-lg leading-tight">Node Gamma</h4>
<p className="text-[10px] font-mono text-outline">REGION: AP-SOUTH-1</p>
</div>
<span className="material-symbols-outlined text-primary-fixed-dim text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>sensors</span>
</div>
<div className="flex items-center gap-3">
<span className="font-mono text-2xl text-primary-fixed-dim">21ms</span>
<div className="h-1 flex-1 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-primary-fixed-dim w-3/5 rounded-full"></div>
</div>
</div>
</div>
</div>
{/*  Interactive Controls Bottom Bar  */}
<div className="glass-panel rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary-fixed-dim">settings_input_component</span>
<div className="text-sm font-label text-on-surface">Auto-scaling Infrastructure</div>
</div>
<div className="flex items-center gap-2">
<span className="text-[10px] font-mono text-outline uppercase tracking-widest px-3">Status: Optimized</span>
<button className="px-6 py-2 rounded-lg border border-outline-variant hover:bg-surface-container-high transition-colors text-xs font-semibold uppercase tracking-wider text-primary">
                            Optimize Connectivity
                        </button>
</div>
</div>
</div>
</div>
</main>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-outline-variant/10 h-20 px-4 md:px-12 flex items-center justify-between">
<Link to="/" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">home</span>
<span className="text-[10px] font-label text-outline group-hover:text-primary tracking-wider">Trang Chủ</span>
</Link>
<Link to="/neural_portfolio_audit" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">analytics</span>
<span className="text-[10px] font-label text-outline group-hover:text-primary tracking-wider">Kiểm Toán</span>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">account_balance_wallet</span>
<span className="text-[10px] font-label text-outline group-hover:text-primary tracking-wider">Ví Tiền</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 group">
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">receipt_long</span>
<span className="text-[10px] font-label text-outline group-hover:text-primary tracking-wider">Lịch Sử</span>
</Link>
<Link to="/system_status_node_map" className="flex flex-col items-center gap-1 group text-primary-fixed-dim">
<span className="material-symbols-outlined text-primary-fixed-dim" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
<span className="text-[10px] font-label tracking-wider font-semibold">Hệ Thống</span>
<div className="w-1 h-1 bg-primary-fixed-dim rounded-full mt-0.5"></div>
</Link>
</nav>
{/*  Floating Action Button  */}
<button className="fixed right-6 bottom-24 z-50 w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-primary-container text-on-primary-fixed shadow-[0_0_20px_rgba(0,219,233,0.3)] flex items-center justify-center transition-transform hover:rotate-180 active:scale-90 duration-500">
<span className="material-symbols-outlined text-2xl font-bold">refresh</span>
</button>

    </>
  );
}
