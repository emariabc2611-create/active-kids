/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './contexts/AppContext';

// Screens (I'll create these next)
import Onboarding from './screens/Onboarding';
import Auth from './screens/Auth';
import CrearAvatar from './screens/CrearAvatar';
import Narrative from './screens/Narrative';
import Dashboard from './screens/Dashboard';
import Mascot from './screens/Mascot';
import Capture from './screens/Capture';
import Collection from './screens/Collection';
import Ranking from './screens/Ranking';
import Challenges from './screens/Challenges';
import Reports from './screens/Reports';
import Settings from './screens/Settings';
import Notifications from './screens/Notifications';
import Privacy from './screens/Privacy';
import Devices from './screens/Devices';
import SchoolConnection from './screens/SchoolConnection';
import Layout from './components/Layout';

const AppRoutes = () => {
  const { user, loading } = useAppContext();

  if (loading) return <div className="h-screen w-screen flex items-center justify-center bg-sky-100 font-bold text-sky-600">Cargando Active Kids...</div>;

  return (
    <Routes>
      {!user ? (
        <>
          <Route path="/" element={<Onboarding />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<Navigate to="/" />} />
        </>
      ) : (
        <>
          <Route path="/crear-avatar" element={<CrearAvatar />} />
          <Route path="/narrative" element={<Narrative />} />
          <Route path="/mascot" element={<Mascot />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/capture" element={<Capture />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/ranking" element={<Ranking />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/devices" element={<Devices />} />
            <Route path="/school-connection" element={<SchoolConnection />} />
          </Route>
          {/* Default redirect for authenticated users */}
          <Route path="*" element={<Navigate to={user.avatarConfig ? "/dashboard" : "/crear-avatar"} />} />
        </>
      )}
    </Routes>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}
