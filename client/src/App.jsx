
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import BrowseItems from './components/BrowseItems'
import ReportItem from './components/ReportItem'
import Login from './components/Login'
import SignUp from './components/SignUp'
import Dashboard from './components/Dashboard'
import ItemDetails from './components/ItemDetails'
import MyClaims from './components/MyClaims'
import NearbyMap from './components/NearbyMap'
import ForgotPassword from './components/ForgotPassword'
import AboutDevelopers from './components/AboutDevelopers'
import EditItem from './components/EditItem'
import StaffDashboard from './components/StaffDashboard'
import AdminDashboard from './components/AdminDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">

        <Header />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<BrowseItems />} />
            <Route path="/report" element={<ReportItem />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/edit-item/:itemId" element={<EditItem />} />
            <Route path="/staff-dashboard" element={<StaffDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/item-details" element={<ItemDetails />} />
            <Route path="/my-claims" element={<MyClaims />} />
            <Route path="/nearby-map" element={<NearbyMap />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            <Route
              path="/about-developers"
              element={<AboutDevelopers />}
            />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  )
}
