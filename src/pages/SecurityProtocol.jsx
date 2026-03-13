import React from 'react';
import { Link } from 'react-router-dom';

export default function SecurityProtocol() {
  return (
    <>
      
<div className="aurora-bg"></div>
{/*  TopAppBar  */}
<header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between cyber-glass border-b border-outline-variant/10">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-surface-tint" data-icon="shield_lock">shield_lock</span>
<h1 className="font-headline font-bold tracking-widest text-on-surface text-sm">GIAO THỨC BẢO MẬT</h1>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer" data-icon="account_circle">account_circle</span>
</div>
</header>
<main className="pt-24 pb-32 px-6 max-w-7xl mx-auto space-y-8">
{/*  Hero Section: Neural Threat Map  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
<div className="lg:col-span-8 relative rounded-full cyber-glass p-8 min-h-[400px] flex flex-col justify-between overflow-hidden">
<div className="absolute inset-0 hologram-grid opacity-30"></div>
{/*  Abstract Globe Visualization  */}
<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
<div className="w-64 h-64 rounded-full border border-surface-tint/20 animate-pulse flex items-center justify-center">
<div className="w-48 h-48 rounded-full border border-surface-tint/40 flex items-center justify-center">
<div className="w-32 h-32 rounded-full bg-surface-tint/5 flex items-center justify-center">
<span className="material-symbols-outlined text-surface-tint text-5xl" data-icon="psychology" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
</div>
</div>
</div>
</div>
<div className="relative z-10 flex justify-between items-start">
<div>
<h2 className="font-headline text-2xl font-light tracking-tighter text-primary">Bản Đồ Mối Đe Dọa</h2>
<div className="mt-2 flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-primary-container animate-ping"></span>
<span className="font-mono text-[10px] text-primary-container tracking-widest">ĐANG QUÉT HỆ THỐNG: HOẠT ĐỘNG</span>
</div>
</div>
<div className="text-right">
<div className="font-mono text-xs text-on-surface-variant opacity-60">MỨC ĐỘ RỦI RO</div>
<div className="font-headline text-lg text-primary glow-cyan">CỰC THẤP</div>
</div>
</div>
<div className="relative z-10 grid grid-cols-3 gap-4 mt-auto">
<div className="p-4 cyber-glass rounded-xl border-l-2 border-surface-tint">
<div className="font-mono text-[10px] text-surface-tint mb-1">PHÂN ĐOẠN A</div>
<div className="text-on-surface text-sm">ĐÃ MÃ HÓA</div>
</div>
<div className="p-4 cyber-glass rounded-xl border-l-2 border-secondary">
<div className="font-mono text-[10px] text-secondary mb-1">PHÂN ĐOẠN B</div>
<div className="text-on-surface text-sm">ĐÃ ĐỒNG BỘ</div>
</div>
<div className="p-4 cyber-glass rounded-xl border-l-2 border-surface-tint">
<div className="font-mono text-[10px] text-surface-tint mb-1">PHÂN ĐOẠN C</div>
<div className="text-on-surface text-sm">ĐANG CÔ LẬP</div>
</div>
</div>
</div>
{/*  Biometric Encryption Matrix  */}
<div className="lg:col-span-4 flex flex-col gap-6">
<div className="cyber-glass rounded-full p-6 flex-1 flex flex-col justify-between">
<h3 className="font-headline text-sm tracking-widest text-on-surface-variant mb-4">ENCRYPTION MATRIX</h3>
<div className="space-y-6">
<div className="flex items-center justify-between p-4 bg-surface-container-lowest/50 rounded-xl border border-outline-variant/10">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-surface-tint" data-icon="fingerprint" style={{ fontVariationSettings: '"FILL" 1' }}>fingerprint</span>
<span className="text-sm">Biometric Key</span>
</div>
<span className="font-mono text-xs text-primary-container">VERIFIED</span>
</div>
<div className="flex items-center justify-between p-4 bg-surface-container-lowest/50 rounded-xl border border-outline-variant/10">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary" data-icon="group_work" style={{ fontVariationSettings: '"FILL" 1' }}>group_work</span>
<span className="text-sm">Multi-Sig</span>
</div>
<span className="font-mono text-xs text-on-surface">2/3 ACTIVE</span>
</div>
<div className="flex items-center justify-between p-4 bg-surface-container-lowest/50 rounded-xl border border-outline-variant/10">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-surface-tint" data-icon="router" style={{ fontVariationSettings: '"FILL" 1' }}>router</span>
<span className="text-sm">Hardware Node</span>
</div>
<span className="font-mono text-xs text-primary-container">SECURE</span>
</div>
</div>
<div className="mt-6 pt-4 border-t border-outline-variant/10">
<div className="flex justify-between items-center text-[10px] font-mono text-on-surface-variant">
<span>LAST SYNC</span>
<span>04:15:22 UTC</span>
</div>
</div>
</div>
</div>
</section>
{/*  Bottom Grid: Audit Logs & Kill Switch  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/*  Security Audit Logs  */}
<div className="lg:col-span-7 cyber-glass rounded-xl p-8">
<div className="flex justify-between items-center mb-6">
<h3 className="font-headline text-lg tracking-tight text-primary">Nhật Ký Bảo Mật</h3>
<span className="material-symbols-outlined text-on-surface-variant text-sm" data-icon="refresh">refresh</span>
</div>
<div className="space-y-4 font-mono text-xs">
<div className="flex items-center gap-4 py-2 border-b border-outline-variant/5">
<span className="text-surface-tint opacity-60">04:12 UTC</span>
<span className="text-on-surface">—</span>
<span className="text-on-surface">Neural Sync Authorized</span>
<span className="ml-auto text-primary-container">✓</span>
</div>
<div className="flex items-center gap-4 py-2 border-b border-outline-variant/5">
<span className="text-surface-tint opacity-60">02:45 UTC</span>
<span className="text-on-surface">—</span>
<span className="text-on-surface">IP Handshake Validated</span>
<span className="ml-auto text-primary-container">✓</span>
</div>
<div className="flex items-center gap-4 py-2 border-b border-outline-variant/5">
<span className="text-surface-tint opacity-60">01:12 UTC</span>
<span className="text-on-surface">—</span>
<span className="text-on-surface">Quantum Firewall Self-Test</span>
<span className="ml-auto text-primary-container">✓</span>
</div>
<div className="flex items-center gap-4 py-2 border-b border-outline-variant/5">
<span className="text-surface-tint opacity-60">23:58 UTC</span>
<span className="text-on-surface">—</span>
<span className="text-on-surface">Encrypted Tunnel Re-established</span>
<span className="ml-auto text-primary-container">✓</span>
</div>
<div className="flex items-center gap-4 py-2">
<span className="text-surface-tint opacity-60">22:15 UTC</span>
<span className="text-on-surface">—</span>
<span className="text-on-surface">Hardware Token Ping Success</span>
<span className="ml-auto text-primary-container">✓</span>
</div>
</div>
</div>
{/*  Kill Switch Control  */}
<div className="lg:col-span-5 flex items-center justify-center cyber-glass rounded-xl p-8 relative overflow-hidden group">
<div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-secondary/5 opacity-50"></div>
<div className="relative z-10 text-center space-y-8 w-full">
<div className="inline-flex items-center justify-center p-6 rounded-full bg-surface-container-lowest border-4 border-outline-variant/20 group-hover:border-primary-container/40 transition-all">
<span className="material-symbols-outlined text-error text-6xl" data-icon="emergency_home" style={{ fontVariationSettings: '"FILL" 1' }}>emergency_home</span>
</div>
<div className="space-y-2">
<p className="text-xs font-mono text-on-surface-variant uppercase tracking-[0.2em]">Ngắt Kết Nối Khẩn Cấp</p>
<button className="w-full py-4 bg-gradient-to-r from-primary-container to-secondary text-on-primary-fixed font-headline font-bold rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_50px_rgba(208,91,255,0.4)] transition-all uppercase tracking-widest text-sm">
                            KÍCH HOẠT CHẾ ĐỘ PHONG TỎA
                        </button>
</div>
<p className="text-[10px] text-on-surface-variant opacity-60 leading-relaxed max-w-[200px] mx-auto italic">
                        Confirming this action will immediately freeze all assets and revoke all neural handshakes.
                    </p>
</div>
</div>
</section>
</main>
{/*  FAB: Oracle Assistant  */}
<button className="fixed bottom-24 right-8 w-16 h-16 rounded-full bg-gradient-to-tr from-surface-tint to-primary-container flex items-center justify-center shadow-[0_0_20px_rgba(0,219,233,0.5)] z-50">
<span className="material-symbols-outlined text-on-primary text-3xl animate-pulse" data-icon="psychology" style={{ fontVariationSettings: '"FILL" 1' }}>psychology</span>
</button>
{/*  BottomNavBar  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 px-6 py-2 cyber-glass border-t border-outline-variant/10 flex justify-around items-center">
<Link to="/" className="flex flex-col items-center gap-1 opacity-60 cursor-pointer">
<span className="material-symbols-outlined text-2xl" data-icon="home">home</span>
<span className="font-label text-[10px]">Trang Chủ</span>
</Link>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 opacity-60 cursor-pointer">
<span className="material-symbols-outlined text-2xl" data-icon="account_balance_wallet">account_balance_wallet</span>
<span className="font-label text-[10px]">Ví Tiền</span>
</Link>
<Link to="/security_protocol" className="flex flex-col items-center gap-1 text-surface-tint cursor-pointer">
<span className="material-symbols-outlined text-2xl" data-icon="verified_user" style={{ fontVariationSettings: '"FILL" 1' }}>verified_user</span>
<span className="font-label text-[10px]">Bảo Mật</span>
</Link>
<Link to="/neural_rewards" className="flex flex-col items-center gap-1 opacity-60 cursor-pointer">
<span className="material-symbols-outlined text-2xl" data-icon="stars">stars</span>
<span className="font-label text-[10px]">Ưu Đãi</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 opacity-60 cursor-pointer">
<span className="material-symbols-outlined text-2xl" data-icon="settings">settings</span>
<span className="font-label text-[10px]">Cài Đặt</span>
</Link>
</nav>
{/*  Background Decoration Images  */}
<img className="fixed -bottom-64 -left-64 w-[800px] opacity-10 mix-blend-screen pointer-events-none" data-alt="Abstract cybernetic neural network visualization with cyan highlights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQwPfu1f4GINmA-r7VLEaBstFnDoLZgE7Yh3sLmo-ZpCiwW1k-0Lla65_wl27OgyHfQLllo2MQ7XURQc4LkNzkoq-o8j5bAqHNcYbRjUF4ZZLFdxBL5gHM-Y1EnV7jdMgfw4W80ITYI1grpUjnPkUSRPwGHUf-nk7EVnhZLWBqLbFKwEl-d9sIpgMYBlmTYk7iUZqbNGrFOXP0bZOjPWA-FJ5eRc4S0m-H8eJWGgt9KLjCTvR-MALL2U4Pz3iW1UroxpvBKuuzuCG7"/>
<img className="fixed -top-64 -right-64 w-[800px] opacity-10 mix-blend-screen pointer-events-none" data-alt="Flowing ethereal purple and blue liquid silk texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWm5wqGoSjeiQGvQjFlZHm6DfJ8uA04kDPlK79DyiQVOE_gnJ2Z4B_1KyP-TwBvbbexjnTgdLYJ82WDNVdlSmI1CkQzbSq8WOzOKHd6GpOu7mdDtsNhRiwbFvFYauJsP2BZUTwODAd3Sx7X5ejGLzpxeqCMwWsXBlt0WoNMpVUEq4DDj0PwQLU4n80dkOd7cS3z88tal0QPmB_kWTNp7lRLtwiSsMnMNxqwyOqHsEquFplv8DGwDKJDRxhiAhdOrikyMaWuQhJop4Q"/>

    </>
  );
}
