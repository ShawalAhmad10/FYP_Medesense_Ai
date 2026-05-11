import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

// Landing
import LandingPage from './landing/LandingPage'

// Pharmacist Auth
import AuthLayout from './layouts/AuthLayout'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPassword from './pages/auth/ForgotPassword'
import PendingApproval from './pages/auth/PendingApproval'
import RoleSelect from './pages/auth/RoleSelect'

// User Auth
import UserLogin from './user/pages/UserLogin'
import UserRegister from './user/pages/UserRegister'

// User Portal
import UserLayout from './user/UserLayout'
import UserDashboard from './user/pages/UserDashboard'
import BrowseMedicines from './user/pages/BrowseMedicines'
import CartPage from './user/pages/CartPage'
import UploadPrescription from './user/pages/UploadPrescription'
import RefillAlerts from './user/pages/RefillAlerts'
import MedicationGuidance from './user/pages/MedicationGuidance'
import ConsultPharmacist from './user/pages/ConsultPharmacist'
import OrderHistory from './user/pages/OrderHistory'
import UserSettings from './user/pages/UserSettings'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Role Selection */}
        <Route path="/select-role" element={<RoleSelect />} />

        {/* Pharmacist Auth */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/pending-approval" element={<PendingApproval />} />
        </Route>

        {/* User Auth (standalone pages, no layout wrapper) */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/register" element={<UserRegister />} />

        {/* User Portal (dashboard layout) */}
        <Route path="/user" element={<UserLayout />}>
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="medicines" element={<BrowseMedicines />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="prescription" element={<UploadPrescription />} />
          <Route path="refills" element={<RefillAlerts />} />
          <Route path="guidance" element={<MedicationGuidance />} />
          <Route path="consult" element={<ConsultPharmacist />} />
          <Route path="orders" element={<OrderHistory />} />
          <Route path="settings" element={<UserSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
