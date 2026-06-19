import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  initialMetrics,
  initialTransactions,
  initialSystemHealth,
  initialAlerts,
  initialLiquidity,
  initialAnalyticsHistory,
  initialSettings
} from '../data/mockData';

const ChronosGridContext = createContext(null);

export const ChronosGridProvider = ({ children }) => {
  const [settings, setSettings] = useState(initialSettings);
  const [metrics, setMetrics] = useState(initialMetrics);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [systemHealth, setSystemHealth] = useState(initialSystemHealth);
  const [alerts, setAlerts] = useState(initialAlerts);
  const [liquidity] = useState(initialLiquidity);
  const [analytics, setAnalytics] = useState(initialAnalyticsHistory);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Toast notifications queue
  const [toasts, setToasts] = useState([]);
  
  // Pulse trigger that changes state on every tick to flash values
  const [pulseToggle, setPulseToggle] = useState(false);

  // Trigger toast notifications helper
  const addToast = useCallback((message, type = 'info') => {
    const id = `toast-${Math.random().toString(36).substring(2, 9)}`;
    setToasts(prev => [...prev, { id, message, type }]);
    
    // auto dismiss after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Manual transaction creator
  const createTransaction = useCallback((newTx) => {
    const txId = `TXN-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const tx = {
      id: txId,
      amount: parseFloat(newTx.amount),
      currency: newTx.currency || 'INR',
      status: 'Settled', // Auto settled for manual entries
      sourceBank: newTx.sourceBank || 'Internal Reserve',
      destinationBank: newTx.destinationBank || 'Beneficiary Bank',
      region: newTx.region || 'North America',
      timestamp: new Date().toISOString()
    };

    setTransactions(prev => [tx, ...prev].slice(0, 49)); // Keep last 50
    setMetrics(prev => ({
      ...prev,
      volumeProcessed: prev.volumeProcessed + tx.amount
    }));
    addToast(`Transaction ${txId} initiated successfully.`, 'success');
  }, [addToast]);

  // Dismiss/Acknowledge Alert
  const acknowledgeAlert = useCallback((id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    setMetrics(prev => ({
      ...prev,
      activeAlerts: Math.max(0, prev.activeAlerts - 1)
    }));
    addToast(`Alert ${id} acknowledged.`, 'success');
  }, [addToast]);

  // Clear all alerts
  const clearAllAlerts = useCallback(() => {
    const count = alerts.length;
    setAlerts([]);
    setMetrics(prev => ({ ...prev, activeAlerts: 0 }));
    if (count > 0) {
      addToast('All active alerts silenced.', 'info');
    }
  }, [alerts.length, addToast]);

  // Update Settings
  const updateSettings = useCallback((newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    addToast('Dashboard configurations saved.', 'success');
  }, [addToast]);

  // 30-Second Warning Toast Loop
  useEffect(() => {
    const warningInterval = setInterval(() => {
      addToast('Clearing House latency elevated.', 'warning');
    }, 30000);
    return () => clearInterval(warningInterval);
  }, [addToast]);

  // Simulation Loops (runs only in live-simulation mode)

  // 1. Every 2 seconds: update transactions/sec dynamically between 78,000 and 92,000, and increment volume processed.
  useEffect(() => {
    if (settings.dataMode !== 'live-simulation') return;

    const intervalId = setInterval(() => {
      setPulseToggle(prev => !prev);
      
      setMetrics(prev => {
        // TPS range: 78,000 to 92,000
        const newTps = Math.floor(Math.random() * (92000 - 78000) + 78000);
        // Average transaction amount = $15,000 to $45,000
        const processedThisTick = newTps * 2 * (Math.random() * 30000 + 15000);
        
        return {
          ...prev,
          transactionsPerSec: newTps,
          volumeProcessed: prev.volumeProcessed + processedThisTick
        };
      });

      // Slide analytics history
      setAnalytics(prev => {
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const newTpsPoint = {
          time: timeStr,
          tps: Math.floor(78000 + Math.random() * 14000),
          volume: parseFloat((Math.random() * 5 + 20).toFixed(2))
        };
        return {
          ...prev,
          tpsOverTime: [...prev.tpsOverTime.slice(1), newTpsPoint]
        };
      });

    }, 2000);

    return () => clearInterval(intervalId);
  }, [settings.dataMode]);

  // 2. Every 5 seconds: randomly change one "Pending" transaction in state to "Settled".
  useEffect(() => {
    if (settings.dataMode !== 'live-simulation') return;

    const intervalId = setInterval(() => {
      setTransactions(prev => {
        const updated = [...prev];
        const pendingIndexes = [];
        updated.forEach((tx, idx) => {
          if (tx.status === 'Pending') pendingIndexes.push(idx);
        });

        if (pendingIndexes.length > 0) {
          const randomIndex = pendingIndexes[Math.floor(Math.random() * pendingIndexes.length)];
          const targetTx = updated[randomIndex];
          
          updated[randomIndex] = {
            ...targetTx,
            status: 'Settled'
          };
          addToast(`Transaction ${targetTx.id} settled successfully.`, 'success');
        }
        return updated;
      });
    }, 5000);

    return () => clearInterval(intervalId);
  }, [settings.dataMode, addToast]);

  // 3. Every 10 seconds: update system response times slightly.
  useEffect(() => {
    if (settings.dataMode !== 'live-simulation') return;

    const intervalId = setInterval(() => {
      setSystemHealth(prev => prev.map(node => {
        if (node.status === 'DOWN') return node;
        // Fluctuate response times slightly
        const shift = Math.floor((Math.random() - 0.5) * 6); // ±3ms
        // Base targets: sys-1:38, sys-2:44, sys-3:287, sys-4:52, sys-5:31, sys-6:68
        let baseLatency = 38;
        if (node.id === 'sys-2') baseLatency = 44;
        else if (node.id === 'sys-3') baseLatency = 287;
        else if (node.id === 'sys-4') baseLatency = 52;
        else if (node.id === 'sys-5') baseLatency = 31;
        else if (node.id === 'sys-6') baseLatency = 68;

        const newLatency = Math.max(5, node.latencyMs + shift);
        const boundedLatency = Math.abs(newLatency - baseLatency) > 20 ? (baseLatency + shift) : newLatency;
        
        return { ...node, latencyMs: boundedLatency };
      }));
    }, 10000);

    return () => clearInterval(intervalId);
  }, [settings.dataMode]);

  // 4. Every 30 seconds: randomly generate and add a new alerts entry.
  useEffect(() => {
    if (settings.dataMode !== 'live-simulation') return;

    const intervalId = setInterval(() => {
      const targetSystemList = [
        { name: 'Payment Network', sysId: 'sys-1' },
        { name: 'Stock Exchange API', sysId: 'sys-2' },
        { name: 'Clearing House', sysId: 'sys-3' },
        { name: 'Settlement Engine', sysId: 'sys-4' },
        { name: 'Central Banking API', sysId: 'sys-5' },
        { name: 'Insurance Network', sysId: 'sys-6' }
      ];
      
      const target = targetSystemList[Math.floor(Math.random() * targetSystemList.length)];
      
      const alertsTemplates = [
        { name: 'Volume Spike Detect', message: 'Unusual transaction volume spike detected in APAC region — 340% above baseline', severity: 'HIGH' },
        { name: 'Clearing Delay SLA', message: 'Clearing House settlement delay exceeding SLA threshold of 200ms — current: 287ms', severity: 'CRITICAL' },
        { name: 'Failed Nodes Link', message: '3 consecutive failed transactions from Node EU-WEST-2 — possible connectivity issue', severity: 'HIGH' },
        { name: 'Database Lag Anomaly', message: 'RDS replica lag exceeded 30 seconds — potential data sync issue', severity: 'HIGH' },
        { name: 'Deployment Pipeline Blocked', message: 'Jenkins pipeline failed — deployment to production blocked', severity: 'CRITICAL' },
        { name: 'Core Connection Drop', message: 'Intermittent handshake timeouts detected on downstream SWIFT API gateway.', severity: 'MEDIUM' },
        { name: 'Buffer Ratio Alert', message: 'Reserve pool assets approaching critical floor bounds.', severity: 'MEDIUM' }
      ];

      const template = alertsTemplates[Math.floor(Math.random() * alertsTemplates.length)];
      
      const newAlert = {
        id: `ALT-${Math.floor(Math.random() * 900 + 121)}`,
        severity: template.severity,
        name: template.name,
        affectedSystem: target.name,
        message: template.message,
        triggered: 'Just now',
        duration: '1m',
        timestamp: new Date().toISOString()
      };

      setAlerts(prev => [newAlert, ...prev]);
      setMetrics(prev => ({
        ...prev,
        activeAlerts: prev.activeAlerts + 1
      }));

      addToast(`New Alert: ${template.message}`, template.severity === 'CRITICAL' ? 'error' : template.severity === 'HIGH' ? 'warning' : 'info');

    }, 30000);

    return () => clearInterval(intervalId);
  }, [settings.dataMode, addToast]);

  // Derived overall status
  const overallSystemStatus = systemHealth.some(s => s.status === 'DOWN')
    ? 'Critical'
    : systemHealth.some(s => s.status === 'Degraded')
      ? 'Degraded'
      : 'Healthy';

  return (
    <ChronosGridContext.Provider
      value={{
        settings,
        metrics,
        transactions,
        systemHealth,
        alerts,
        liquidity,
        analytics,
        searchQuery,
        setSearchQuery,
        createTransaction,
        acknowledgeAlert,
        clearAllAlerts,
        updateSettings,
        overallSystemStatus,
        toasts,
        addToast,
        removeToast,
        pulseToggle
      }}
    >
      {children}
    </ChronosGridContext.Provider>
  );
};

export const useChronosGrid = () => {
  const context = useContext(ChronosGridContext);
  if (!context) {
    throw new Error('useChronosGrid must be used within a ChronosGridProvider');
  }
  return context;
};
