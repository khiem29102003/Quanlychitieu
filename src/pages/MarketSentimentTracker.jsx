import React from 'react';
import { Link } from 'react-router-dom';

export default function MarketSentimentTracker() {
  return (
    <>
      
{/*  Header Navigation  */}
<header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 cyber-glass border-b border-outline-variant/10">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary-fixed-dim" data-icon="menu">menu</span>
<h1 className="font-headline text-xl font-bold tracking-tight text-primary">Thói Quen Chi Tiêu</h1>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary-fixed-dim" data-icon="account_circle">account_circle</span>
</div>
</header>
<main className="pt-24 pb-32 px-6 max-w-7xl mx-auto space-y-8">
{/*  Hero Section: The Pulse Gauge  */}
<section className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
<div className="lg:col-span-7 cyber-glass p-8 rounded-full ghost-border relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
{/*  Background Glow  */}
<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none"></div>
{/*  3D Style Gauge Visual  */}
<div className="relative w-80 h-40 flex items-end justify-center">
{/*  Gauge Arc  */}
<div className="absolute bottom-0 w-80 h-80 rounded-full border-[12px] border-surface-container-highest" style={{ clipPath: 'inset(0 0 50% 0)' }}></div>
<div className="absolute bottom-0 w-80 h-80 rounded-full border-[12px] border-primary-container/30" style={{ clipPath: 'inset(0 0 50% 0)', filter: 'blur(4px)' }}></div>
{/*  Needle Light Beam  */}
<div className="absolute bottom-0 left-1/2 w-1 h-40 bg-gradient-to-t from-primary-container to-transparent origin-bottom rotate-[65deg] shadow-[0_0_20px_#00f0ff]"></div>
{/*  Center Display  */}
<div className="text-center z-10 mb-[-10px]">
<p className="font-mono text-7xl font-bold text-primary tracking-tighter">72</p>
<p className="font-headline text-sm uppercase tracking-widest text-primary-container mt-2">Mức Độ Hợp Lý</p>
</div>
</div>
<div className="mt-12 flex justify-between w-full max-w-sm px-4">
<span className="font-mono text-xs text-on-surface-variant">HOANG PHÍ</span>
<div className="flex gap-1">
<div className="h-1 w-8 bg-error/20 rounded-full"></div>
<div className="h-1 w-8 bg-surface-container-highest rounded-full"></div>
<div className="h-1 w-8 bg-surface-container-highest rounded-full"></div>
<div className="h-1 w-8 bg-primary-container rounded-full shadow-[0_0_8px_#00f0ff]"></div>
</div>
<span className="font-mono text-xs text-primary-fixed-dim">TIẾT KIỆM</span>
</div>
</div>
{/*  Side Commentary (Asymmetrical)  */}
<div className="lg:col-span-5 space-y-6">
<div className="cyber-glass p-6 rounded-xl ghost-border border-l-4 border-l-primary-container">
<h2 className="font-headline text-lg font-semibold mb-2">Lời Khuyên AI</h2>
<p className="text-on-surface-variant leading-relaxed"><span className="text-primary-fixed">Trợ Lý AI</span> nhận thấy bạn đang có xu hướng chi tiêu nhiều vào cuối tuần. Hãy thử nấu ăn tại nhà để tăng điểm <span className="text-primary-fixed">Tiết Kiệm</span> lên mức 85.</p>
</div>
<div className="grid grid-cols-2 gap-4">
<div className="surface-container-lowest p-4 rounded-xl ghost-border">
<span className="text-xs text-on-surface-variant block mb-1">Điểm Tài Chính</span>
<span className="font-mono text-lg text-primary">7.5/10</span>
</div>
<div className="surface-container-lowest p-4 rounded-xl ghost-border">
<span className="text-xs text-on-surface-variant block mb-1">Tỷ Lệ Tiết Kiệm</span>
<span className="font-mono text-lg text-secondary">22.5%</span>
</div>
</div>
</div>
</section>
{/*  Neural Sentiment Analysis Grid  */}
<section className="space-y-6">
<h3 className="font-headline text-2xl font-light tracking-tight flex items-center gap-2">
<span className="material-symbols-outlined text-primary" data-icon="psychology">psychology</span>
                Phân Tích Hành Vi AI
            </h3>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/*  Card 1  */}
<div className="cyber-glass p-6 rounded-xl ghost-border group hover:bg-surface-container-high transition-all duration-500">
<div className="flex justify-between items-start mb-4">
<h4 className="font-headline font-medium">Nhóm Cơ Bản</h4>
<span className="font-mono text-primary-fixed-dim text-sm">Ổn Định 85%</span>
</div>
<div className="h-16 w-full relative mb-4">
<img className="w-full h-full object-cover opacity-50 rounded-lg filter hue-rotate-180" data-alt="Neon blue abstract glowing line graph" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwJeMo36kA9kl2ztYK35NCvXx4tki8OsqoybfBAMsGEHMcZF98LSurSZrpW5Xvhl7rIPUSOI34OVCSR1z65e4Tz4BFSlWTveqogF2NYKq1ADNY5x4n5Vwm5c7E1_0Kehz29PmpUGmoM_DxEWijnPtL2XiWYtIRXz73BGEwxVujFn_Tle177rfYSr553Mtz6hLsyQCNs8usVayQOmTUd88AMIpFkJIIMP9DhP6ZIjLY20VJrsvGdSKFaGLt-MK6WTsxwsYEHN_cLYCh"/>
</div>
<p className="text-sm text-on-surface-variant leading-relaxed">Chi tiêu cho ăn uống và đi lại vẫn nằm trong tầm kiểm soát tháng này.</p>
</div>
{/*  Card 2  */}
<div className="cyber-glass p-6 rounded-xl ghost-border group hover:bg-surface-container-high transition-all duration-500">
<div className="flex justify-between items-start mb-4">
<h4 className="font-headline font-medium">Cổ Phầu Toàn Cầu</h4>
<span className="font-mono text-secondary text-sm">Trung Lập 52%</span>
</div>
<div className="h-16 w-full relative mb-4">
<img className="w-full h-full object-cover opacity-50 rounded-lg filter saturate-50" data-alt="Soft purple abstract wavy digital lines" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGooEZldrzHf77gBRpmGZpbR1ES08810w8ar3BbcBFtdZbwvOfXNxXvPoze2-OZn2x6-C7aL8KftchLWxB1LHTHZ9P8rYxz0UPwgzQzVxxcxE2-QEJ-OCYeR7OqJx_KlyJnY5xSlGyJ1_mNpnLIsgMhDLhfOQypAToWkWksh9Woe_9145L6KN-BJGASD0A8h5e6ELf_K25KbEQ7oOQqek8jzF6bObR-uzORtnpi31P1oSNWTq4xfK7JjvYLvvC6xKzUy-OiqiMMK4J"/>
</div>
<p className="text-sm text-on-surface-variant leading-relaxed">Tâm lý vĩ mô vẫn thận trọng trong bối cảnh thắt chặt chu kỳ thanh khoản.</p>
</div>
{/*  Card 3  */}
<div className="cyber-glass p-6 rounded-xl ghost-border group hover:bg-surface-container-high transition-all duration-500">
<div className="flex justify-between items-start mb-4">
<h4 className="font-headline font-medium">Ngành Công Nghệ</h4>
<span className="font-mono text-primary text-sm">Tăng Giá 91%</span>
</div>
<div className="h-16 w-full relative mb-4">
<img className="w-full h-full object-cover opacity-50 rounded-lg" data-alt="Vibrant cyan holographic circuit patterns" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgb9kfkIGNtd5JnGolcFKe0HDykWEn0NdV6XUOcvHGzbs5NOJP9SK4dYKVgwYnQ10HheJTy-yoYZvNJop-eO6HmBSraZ0wYVp46uKB33LE8ujpq4v5dppf7sNdtOia2uFiZUr-QNU_kuKh7L142wAqNiYqgZqjykZBYA0JRJOjOI1SofYIcuTnPuwDIjoY-tBzvniNY-eua8n1EDtQtfdusuyps5AktrOg4n7vf55n5QdY834iGeoc61FubgvyeXljNJm4wWjydqmB"/>
</div>
<p className="text-sm text-on-surface-variant leading-relaxed">Nhu cầu AI tăng vọt thúc đẩy các nhận xét xã hội tích cực bùng phát.</p>
</div>
</div>
</section>
{/*  Sentiment Matrix  */}
<section className="cyber-glass rounded-xl ghost-border overflow-hidden">
<div className="p-6 border-b border-outline-variant/10">
<h3 className="font-headline text-xl">Ma Trận Tâm Lý</h3>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead>
<tr className="surface-container-low">
<th className="px-6 py-4 font-label text-xs uppercase tracking-widest text-on-surface-variant">Nguồn</th>
<th className="px-6 py-4 font-label text-xs uppercase tracking-widest text-on-surface-variant">Tâm Lý</th>
<th className="px-6 py-4 font-label text-xs uppercase tracking-widest text-on-surface-variant">Cường Độ</th>
<th className="px-6 py-4 font-label text-xs uppercase tracking-widest text-on-surface-variant">Thời Gian</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/5">
<tr className="hover:bg-surface-container-low transition-colors">
<td className="px-6 py-5 flex items-center gap-3">
<span className="material-symbols-outlined text-primary-fixed-dim" data-icon="groups">groups</span>
<span className="font-medium">Mạng Xã Hội</span>
</td>
<td className="px-6 py-5">
<span className="inline-flex items-center gap-2 text-primary-container">
<span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_8px_#00f0ff]"></span>
                                    Bullish
                                </span>
</td>
<td className="px-6 py-5 font-mono">High</td>
<td className="px-6 py-5 text-on-surface-variant text-sm">2m ago</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors">
<td className="px-6 py-5 flex items-center gap-3">
<span className="material-symbols-outlined text-primary-fixed-dim" data-icon="news">news</span>
<span className="font-medium">Global News</span>
</td>
<td className="px-6 py-5">
<span className="inline-flex items-center gap-2 text-on-surface-variant">
<span className="w-2 h-2 rounded-full bg-on-surface-variant/30"></span>
                                    Neutral
                                </span>
</td>
<td className="px-6 py-5 font-mono">Medium</td>
<td className="px-6 py-5 text-on-surface-variant text-sm">14m ago</td>
</tr>
<tr className="hover:bg-surface-container-low transition-colors">
<td className="px-6 py-5 flex items-center gap-3">
<span className="material-symbols-outlined text-primary-fixed-dim" data-icon="water_drop">water_drop</span>
<span className="font-medium">Whale Activity</span>
</td>
<td className="px-6 py-5">
<span className="inline-flex items-center gap-2 text-primary-container">
<span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_8px_#00f0ff]"></span>
                                    Bullish
                                </span>
</td>
<td className="px-6 py-5 font-mono">Extreme</td>
<td className="px-6 py-5 text-on-surface-variant text-sm">1h ago</td>
</tr>
</tbody>
</table>
</div>
</section>
</main>
{/*  Floating Action Button  */}
<button className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.4)] z-50 hover:scale-110 transition-transform">
<span className="material-symbols-outlined text-on-primary-fixed text-3xl" data-icon="psychology">psychology</span>
</button>
{/*  Bottom Navigation Bar  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 cyber-glass border-t border-outline-variant/10 px-4 py-3">
<div className="flex justify-around items-center max-w-lg mx-auto">
<Link to="/" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined" data-icon="account_balance_wallet">home</span>
<span className="font-label text-[10px] uppercase">Trang Chủ</span>
</Link>
<div className="flex flex-col items-center gap-1 text-primary">
<span className="material-symbols-outlined fill-1" data-icon="analytics" style={{ fontVariationSettings: '"FILL" 1' }}>analytics</span>
<span className="font-label text-[10px] uppercase">Phân Tich</span>
</div>
<Link to="/asset_vault" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined" data-icon="trending_up">payments</span>
<span className="font-label text-[10px] uppercase">Ví Tiền</span>
</Link>
<Link to="/transaction_matrix" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined" data-icon="swap_horiz">receipt_long</span>
<span className="font-label text-[10px] uppercase">Lịch Sử</span>
</Link>
<Link to="/neural_optimization_settings" className="flex flex-col items-center gap-1 text-on-surface-variant">
<span className="material-symbols-outlined" data-icon="auto_awesome">settings</span>
<span className="font-label text-[10px] uppercase">Cài Đặt</span>
</Link>
</div>
</nav>
{/*  Background Decoration  */}
<div className="fixed top-1/4 -left-20 w-96 h-96 aurora-glow bg-primary-container rounded-full pointer-events-none"></div>
<div className="fixed bottom-1/4 -right-20 w-96 h-96 aurora-glow bg-secondary-container rounded-full pointer-events-none"></div>

    </>
  );
}
