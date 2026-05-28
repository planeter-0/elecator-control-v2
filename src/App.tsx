import { ConfigProvider, App as AntApp } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { CompaniesPage } from './pages/CompaniesPage';
import { DashboardPage } from './pages/DashboardPage';
import { DevelopersPage } from './pages/DevelopersPage';
import { DeviceDetailPage } from './pages/DeviceDetailPage';
import { ElevatorsPage } from './pages/ElevatorsPage';
import { IotDevicesPage } from './pages/IotDevicesPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RobotsPage } from './pages/RobotsPage';
import { SystemPage } from './pages/SystemPage';
import './styles.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#176b87',
          borderRadius: 6,
          colorBgLayout: '#f3f5f7',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        },
        components: {
          Layout: {
            headerBg: '#ffffff',
            siderBg: '#10212b',
          },
        },
      }}
    >
      <AntApp>
        <QueryClientProvider client={queryClient}>
          <Router>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route element={<AppShell />}>
                <Route index element={<DashboardPage />} />
                <Route path="companies" element={<CompaniesPage />} />
                <Route path="elevators" element={<ElevatorsPage />} />
                <Route path="iot">
                  <Route index element={<Navigate to="/iot/devices" replace />} />
                  <Route path="devices" element={<IotDevicesPage />} />
                  <Route path="devices/:id" element={<DeviceDetailPage />} />
                </Route>
                <Route path="developers" element={<DevelopersPage />} />
                <Route path="robots" element={<RobotsPage />} />
                <Route path="system" element={<SystemPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Router>
        </QueryClientProvider>
      </AntApp>
    </ConfigProvider>
  );
}

export default App;
