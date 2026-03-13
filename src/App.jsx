import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Layout from './components/Layout';

// Import all prototype pages
import AssetVault from './pages/AssetVault';
import GovernanceHub from './pages/GovernanceHub';
import HyperCompoundingEngine from './pages/HyperCompoundingEngine';
import MarketAlerts from './pages/MarketAlerts';
import MarketSentimentTracker from './pages/MarketSentimentTracker';
import NeuralBridge from './pages/NeuralBridge';
import NeuralForecast from './pages/NeuralForecast';
import NeuralOptimizationSettings from './pages/NeuralOptimizationSettings';
import NeuralPortfolioAudit from './pages/NeuralPortfolioAudit';
import NeuralRewards from './pages/NeuralRewards';
import NeuralTaxStrategy from './pages/NeuralTaxStrategy';
import NeuralWealthProjection from './pages/NeuralWealthProjection';
import OracleFinanceAiOracleSidebar from './pages/OracleFinanceAiOracleSidebar';
import OracleFinanceDashboard from './pages/OracleFinanceDashboard';
import PortfolioDeepDive from './pages/PortfolioDeepDive';
import RefinedNeuralTaxStrategy from './pages/RefinedNeuralTaxStrategy';
import SecurityProtocol from './pages/SecurityProtocol';
import SystemStatusNodeMap from './pages/SystemStatusNodeMap';
import TransactionMatrix from './pages/TransactionMatrix';
import WealthVelocityForecast from './pages/WealthVelocityForecast';

// Layout wrapper route — every child gets the sidebar + nav
function LayoutRoute() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutRoute />}>
          <Route path="/" element={<OracleFinanceDashboard />} />
          <Route path="/asset_vault" element={<AssetVault />} />
          <Route path="/governance_hub" element={<GovernanceHub />} />
          <Route path="/hyper_compounding_engine" element={<HyperCompoundingEngine />} />
          <Route path="/market_alerts" element={<MarketAlerts />} />
          <Route path="/market_sentiment_tracker" element={<MarketSentimentTracker />} />
          <Route path="/neural_bridge" element={<NeuralBridge />} />
          <Route path="/neural_forecast" element={<NeuralForecast />} />
          <Route path="/neural_optimization_settings" element={<NeuralOptimizationSettings />} />
          <Route path="/neural_portfolio_audit" element={<NeuralPortfolioAudit />} />
          <Route path="/neural_rewards" element={<NeuralRewards />} />
          <Route path="/neural_tax_strategy" element={<NeuralTaxStrategy />} />
          <Route path="/neural_wealth_projection" element={<NeuralWealthProjection />} />
          <Route path="/oracle_finance_ai_oracle_sidebar" element={<OracleFinanceAiOracleSidebar />} />
          <Route path="/oracle_finance_dashboard" element={<OracleFinanceDashboard />} />
          <Route path="/portfolio_deep_dive" element={<PortfolioDeepDive />} />
          <Route path="/refined_neural_tax_strategy" element={<RefinedNeuralTaxStrategy />} />
          <Route path="/security_protocol" element={<SecurityProtocol />} />
          <Route path="/system_status_node_map" element={<SystemStatusNodeMap />} />
          <Route path="/transaction_matrix" element={<TransactionMatrix />} />
          <Route path="/wealth_velocity_forecast" element={<WealthVelocityForecast />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
