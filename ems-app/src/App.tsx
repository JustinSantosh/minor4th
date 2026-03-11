import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import { MainLayout } from './components/layout/MainLayout';
import { SignInPage } from './features/auth/SignInPage';
import { FacultyDashboard } from './features/dashboard/FacultyDashboard';
import { LeadDashboard } from './features/dashboard/LeadDashboard';
import { MarketingLeadBoard } from './features/silos/MarketingLeadBoard';
import { SponsorPipeline } from './features/silos/SponsorPipeline';
import { VenueOccupancy } from './features/silos/VenueOccupancy';
import { ParticipantCatalog } from './features/silos/ParticipantCatalog';
import { DataProvider } from './data/DataContext';

function App() {
  return (
    <DataProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<SignInPage />} />
            
            <Route element={<MainLayout />}>
              {/* Faculty & Lead Routes */}
              <Route element={<ProtectedRoute allowedRoles={['faculty', 'lead']} />}>
                <Route path="/" element={<HomeRouter />} />
                <Route path="/budget" element={<div>Budgets (Coming Soon)</div>} />
              </Route>
              
              <Route element={<ProtectedRoute allowedRoles={['faculty']} />}>
                <Route path="/approvals" element={<div>Approvals (Faculty)</div>} />
              </Route>
              
              {/* OC Silo Routes */}
              <Route element={<ProtectedRoute allowedRoles={['marketing', 'lead', 'faculty']} />}>
                <Route path="/oc/marketing" element={<MarketingLeadBoard />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['sponsorship', 'lead', 'faculty']} />}>
                <Route path="/oc/sponsorship" element={<SponsorPipeline />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={['hospitality', 'lead', 'faculty']} />}>
                <Route path="/oc/hospitality" element={<VenueOccupancy />} />
              </Route>

              {/* Participant Routes */}
              <Route element={<ProtectedRoute allowedRoles={['participant']} />}>
                <Route path="/catalog" element={<ParticipantCatalog />} />
                <Route path="/wallet" element={<div>My Wallet (Coming Soon)</div>} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </DataProvider>
  );
}

// Simple router to split the root path based on role
import { useAuth } from './features/auth/AuthContext';
function HomeRouter() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (user.role === 'faculty') return <FacultyDashboard />;
  if (user.role === 'lead') return <LeadDashboard />;
  return <Navigate to="/unauthorized" replace />;
}

export default App;

