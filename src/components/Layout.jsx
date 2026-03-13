import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: 'dashboard', label: 'Sổ Thu Chi', path: '/' },
  { icon: 'account_balance_wallet', label: 'Ví Của Tôi', path: '/asset_vault' },
  { icon: 'history', label: 'Lịch Sử', path: '/transaction_matrix' },
  { icon: 'insights', label: 'Trợ Lý AI', path: '/oracle_finance_ai_oracle_sidebar' },
];

const sidebarItems = [
  { icon: 'dashboard', label: 'Sổ Thu Chi Tổng Quan', path: '/' },
  { icon: 'account_balance_wallet', label: 'Ví & Tài Khoản Ngân Hàng', path: '/asset_vault' },
  { icon: 'receipt_long', label: 'Sổ Giao Dịch Hàng Ngày', path: '/transaction_matrix' },
  { icon: 'trending_up', label: 'Dự Báo & Kế Hoạch Tài Chính', path: '/neural_wealth_projection' },
  { icon: 'analytics', label: 'Phân Tích Chi Tiêu', path: '/wealth_velocity_forecast' },
  { icon: 'savings', label: 'Mục Tiêu Tiết Kiệm', path: '/governance_hub' },
  { icon: 'psychology', label: 'Trợ Lý Tài Chính AI', path: '/oracle_finance_ai_oracle_sidebar' },
  { icon: 'swap_horiz', label: 'Chuyển Tiền Giữa Các Ví', path: '/neural_bridge' },
  { icon: 'shield_lock', label: 'Bảo Mật & Quản Lý Mã Pin', path: '/security_protocol' },
  { icon: 'settings', label: 'Cài Đặt Ngân Sách', path: '/neural_optimization_settings' },
  { icon: 'person_search', label: 'Kiểm Tra Chi Tiêu', path: '/neural_portfolio_audit' },
];

export default function Layout({ children }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background text-on-surface relative">
      {/* Aurora background */}
      <div className="aurora-blur bg-primary-container top-[-10%] left-[-10%]" />
      <div className="aurora-blur bg-secondary-container bottom-[-10%] right-[-10%]" />

      {/* Sidebar (Desktop) */}
      <aside className="fixed left-0 top-0 h-full w-72 cyber-glass border-r border-outline-variant/10 z-50 hidden lg:flex flex-col p-6">
        <div className="mb-8">
          <Link to="/" className="block">
            <h2 className="font-headline text-2xl font-bold tracking-tight text-primary">Sổ Thu Chi AI</h2>
            <p className="text-xs text-on-surface-variant mt-1 tracking-widest uppercase">Quản Lý Chi Tiêu Thông Minh</p>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto space-y-1 pr-2" style={{ scrollbarWidth: 'none' }}>
          {sidebarItems.map((item) => (
            <Link
              key={item.path + item.label}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive(item.path)
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
              }`}
            >
              <span
                className="material-symbols-outlined text-xl"
                style={{ fontVariationSettings: isActive(item.path) ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-label text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-4 cyber-glass rounded-2xl p-4 relative overflow-hidden border border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse orb-glow" />
            <p className="font-label text-xs tracking-widest text-primary-fixed-dim uppercase">Trợ Lý AI Đang Hoạt Động</p>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 cyber-glass border-r border-outline-variant/10 flex flex-col p-6">
            <div className="flex justify-between items-center mb-8">
              <Link to="/" onClick={() => setSidebarOpen(false)}>
                <h2 className="font-headline text-2xl font-bold tracking-tight text-primary">AI Oracle</h2>
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto space-y-1" style={{ scrollbarWidth: 'none' }}>
              {sidebarItems.map((item) => (
                <Link
                  key={item.path + item.label}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive(item.path)
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{item.icon}</span>
                  <span className="font-label text-sm">{item.label}</span>
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="lg:ml-72 pb-24 lg:pb-8 relative z-10 min-h-screen">
        {/* Top bar for mobile */}
        <div className="lg:hidden sticky top-0 z-40 cyber-glass border-b border-outline-variant/10 px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <Link to="/" className="font-headline text-xl font-bold text-primary">AI Oracle</Link>
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-sm text-primary">person</span>
          </div>
        </div>

        {/* Page Content */}
        {children}
      </div>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 lg:hidden cyber-glass border-t border-outline-variant/10 z-50 flex items-center justify-around px-4 py-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${
              isActive(item.path) ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-2xl"
              style={{ fontVariationSettings: isActive(item.path) ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span className="font-label text-[10px]">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Floating Back Button */}
      {location.pathname !== '/' && (
        <Link
          to="/"
          className="fixed bottom-20 lg:bottom-8 right-6 z-40 w-12 h-12 rounded-full cyber-glass border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-all shadow-[0_0_20px_rgba(0,219,233,0.15)]"
          title="Quay Về Bảng Điều Khiển"
        >
          <span className="material-symbols-outlined">home</span>
        </Link>
      )}
    </div>
  );
}
