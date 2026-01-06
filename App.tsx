
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TradeList from './components/TradeList';
import Reports from './components/Reports';
import SettingsView from './components/SettingsView';
import { Trade, DailySummary, AppSettings } from './types';
import { INITIAL_SETTINGS } from './constants';
import { processDailySummaries } from './utils/calculations';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [trades, setTrades] = useState<Trade[]>([]);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [summaries, setSummaries] = useState<DailySummary[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedTrades = localStorage.getItem('trader_journal_trades');
    if (savedTrades) {
      setTrades(JSON.parse(savedTrades));
    }
    const savedSettings = localStorage.getItem('trader_journal_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Process summaries whenever trades or settings change
  useEffect(() => {
    const dailySummaries = processDailySummaries(trades, settings);
    setSummaries(dailySummaries);
    
    // Save to localStorage
    localStorage.setItem('trader_journal_trades', JSON.stringify(trades));
    localStorage.setItem('trader_journal_settings', JSON.stringify(settings));
  }, [trades, settings]);

  const handleAddTrade = (trade: Trade) => {
    setTrades(prev => [...prev, trade]);
  };

  const handleDeleteTrade = (id: string) => {
    setTrades(prev => prev.filter(t => t.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard summaries={summaries} trades={trades} settings={settings} onUpdateSettings={setSettings} />;
      case 'trades':
        return <TradeList trades={trades} onAddTrade={handleAddTrade} onDeleteTrade={handleDeleteTrade} settings={settings} summaries={summaries} />;
      case 'reports':
        return <Reports summaries={summaries} trades={trades} />;
      case 'settings':
        return <SettingsView settings={settings} onUpdateSettings={setSettings} />;
      default:
        return <Dashboard summaries={summaries} trades={trades} settings={settings} onUpdateSettings={setSettings} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
