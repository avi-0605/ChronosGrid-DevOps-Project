import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ChronosGridProvider, useChronosGrid } from './hooks/useRealtime';
import Layout from './components/Layout/Layout';
import Spinner from './components/UI/Spinner';
import ToastContainer from './components/UI/ToastContainer';
import SearchModal from './components/UI/SearchModal';

// Lazy load all pages
const Landing = React.lazy(() => import('./pages/Landing'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Transactions = React.lazy(() => import('./pages/Transactions'));
const SystemHealth = React.lazy(() => import('./pages/SystemHealth'));
const Alerts = React.lazy(() => import('./pages/Alerts'));
const Liquidity = React.lazy(() => import('./pages/Liquidity'));
const Analytics = React.lazy(() => import('./pages/Analytics'));
const Settings = React.lazy(() => import('./pages/Settings'));

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div 
          className="card flex flex-column align-center justify-center gap-4 animate-fade-in" 
          style={{ padding: '48px', margin: '24px', textAlign: 'center', backgroundColor: 'white' }}
        >
          <h2 style={{ color: 'var(--danger)', fontSize: '18px', fontWeight: 600 }}>Operational Viewport Fault</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px' }}>
            We encountered a layout exception while rendering this corridor.
          </p>
          <button 
            className="btn btn-primary" 
            onClick={() => window.location.reload()}
            style={{ backgroundColor: 'var(--accent2)', borderColor: 'var(--accent2)', height: '36px', padding: '0 16px' }}
          >
            Refresh System Core
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Router and Document title watcher
const NavigationWatcher = () => {
  const location = useLocation();
  const { addToast } = useChronosGrid();
  const isInitialMount = React.useRef(true);

  useEffect(() => {
    const path = location.pathname.substring(1);
    const pageName = path
      ? path.split('/').map(segment => segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' ')).join(' / ')
      : 'Dashboard';
      
    document.title = `${pageName} | ChronosGrid`;

    // Avoid throwing a navigation toast on initial mounting redirect
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    addToast(`Navigated to ${pageName} center.`, 'info');
  }, [location, addToast]);

  return null;
};

const AppContent = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Keyboard shortcut listener (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Router>
      <NavigationWatcher />
      <Layout onSearchClick={() => setIsSearchOpen(true)}>
        <ErrorBoundary>
          <React.Suspense 
            fallback={
              <div className="flex align-center justify-center flex-grow" style={{ height: '60vh' }}>
                <Spinner size="lg" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/health" element={<SystemHealth />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/liquidity" element={<Liquidity />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </React.Suspense>
        </ErrorBoundary>
      </Layout>

      {/* Global search overlay and Toasts notifications stack */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <ToastContainer />
    </Router>
  );
};

function App() {
  return (
    <ChronosGridProvider>
      <AppContent />
    </ChronosGridProvider>
  );
}

export default App;
