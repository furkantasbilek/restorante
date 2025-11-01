import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Pages
import LandingPage from './pages/LandingPage'
import RestaurantLogin from './pages/RestaurantLogin'
import BranchSelection from './pages/BranchSelection'
import StaffLogin from './pages/StaffLogin'
import ManagerLogin from './pages/ManagerLogin'
import ManagerPanel from './pages/ManagerPanel'
import RoleSelection from './pages/RoleSelection'
import GarsonDashboard from './pages/GarsonDashboard'
import MutfakDashboard from './pages/MutfakDashboard'
import IsletmeDashboard from './pages/IsletmeDashboard'
import MuhasebeDashboard from './pages/MuhasebeDashboard'
import StokDashboard from './pages/StokDashboard'
import CostControl from './pages/CostControl'

function App() {
    return (
        <Router>
            <Routes>
                {/* Landing Page */}
                <Route path="/" element={<LandingPage />} />

                {/* Authentication */}
                <Route path="/restaurant-login" element={<RestaurantLogin />} />
                <Route path="/branch-selection" element={<BranchSelection />} />
                <Route path="/staff-login" element={<StaffLogin />} />



                {/* Manager Authentication & Panel */}
                <Route path="/manager-login" element={<ManagerLogin />} />
                <Route path="/manager-panel" element={<ManagerPanel />} />

                {/* Role Selection */}
                <Route path="/role-selection" element={<RoleSelection />} />

                {/* Dashboard Routes */}
                <Route path="/garson" element={<GarsonDashboard />} />
                <Route path="/mutfak" element={<MutfakDashboard />} />
                <Route path="/muhasebe" element={<MuhasebeDashboard />} />
                <Route path="/stok" element={<StokDashboard />} />
                <Route path="/denetim" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">Denetim Dashboard</h1><p>Yakında...</p></div>} />
                <Route path="/ik" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">İK Dashboard</h1><p>Yakında...</p></div>} />

                {/* Cost Control Module */}
                <Route path="/cost-control" element={<CostControl />} />

                {/* 404 - Redirect to home */}
                <Route path="*" element={<LandingPage />} />
            </Routes>
        </Router>
    )
}

export default App