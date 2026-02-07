import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { AlumniDirectoryPage } from './pages/AlumniDirectoryPage';
import { JobsPage } from './pages/JobsPage';
import { EventsPage } from './pages/EventsPage';
import { DonatePage } from './pages/DonatePage';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="dashboard" element={<DashboardPage />} />
                    <Route path="directory" element={<AlumniDirectoryPage />} />
                    <Route path="jobs" element={<JobsPage />} />
                    <Route path="events" element={<EventsPage />} />
                    <Route path="donate" element={<DonatePage />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default App;
