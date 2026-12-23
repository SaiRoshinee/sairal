import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SairalProvider } from './context/SairalContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Platforms } from './pages/Platforms';
import { ContentLibrary } from './pages/ContentLibrary';
import { Analytics } from './pages/Analytics';
import { AiInsights } from './pages/AiInsights';
import { ContentComparison } from './pages/ContentComparison';
import { GrowthTracker } from './pages/GrowthTracker';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

export function App() {
  return (
    <SairalProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/platforms" element={<Platforms />} />
            <Route path="/content" element={<ContentLibrary />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/insights" element={<AiInsights />} />
            <Route path="/compare" element={<ContentComparison />} />
            <Route path="/growth" element={<GrowthTracker />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </SairalProvider>
  );
}

export default App;
