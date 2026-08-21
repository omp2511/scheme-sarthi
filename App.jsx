import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import {
  Search, Bell, MapPin, Grid, Info, Home, Phone, ChevronRight, Menu, X,
  LogIn, User as UserIcon, LogOut, ShieldCheck, Layout
} from "lucide-react";
import { AuthProvider, useAuth } from './context/AuthContext';
import { SchemesProvider } from './context/SchemesContext';
import { ProtectedRoute, AdminRoute } from './components/RouteGuards';
import Schemes from './Pages/Schemes';
import SchemeDetails from './Pages/SchemeDetails';
import Login from './Pages/Login';
import Register from './Pages/Register';
import AdminDashboard from './Pages/AdminDashboard';
import Categories from './Pages/Categories';
import States from './Pages/States';
import About from './Pages/About';
import Contact from './Pages/Contact';
import ForgotPassword from './Pages/ForgotPassword';
import UserDashboard from './Pages/UserDashboard';
import AppliedTab from './components/User/AppliedTab';
import SavedTab from './components/User/SavedTab';

// Admin Tab Components
import SchemesTab from './components/Admin/SchemesTab';
import UsersTab from './components/Admin/UsersTab';
import FeedbackTab from './components/Admin/FeedbackTab';
import MessagesTab from './components/Admin/MessagesTab';
import ScraperTab from './components/Admin/ScraperTab';
import FetchSchemesTab from './components/Admin/FetchSchemesTab';
import SettingsTab from './components/Admin/SettingsTab';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="gov-header">
      <div className="gov-top-bar">
        <div className="max-w-[1280px] mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-4">
            <a href="#">Government of India</a>
            <a href="#">Ministry Welfare</a>
          </div>
          <div className="flex gap-4">
            <a href="#">Sitemap</a>
            <a href="#">Accessibility</a>
            <span className="text-gray-400">|</span>
            <button className="text-[10px] bg-white text-navy px-1 rounded">A+</button>
            <button className="text-[10px] bg-white text-navy px-1 rounded">A-</button>
          </div>
        </div>
      </div>

      <div className="gov-header-inner">
        <div className="gov-emblem flex items-center justify-center p-2 bg-gray-50 rounded">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="h-full" />
        </div>
        <div className="gov-title-block flex-1">
          <div className="hindi-title">डिजिटल सरकारी योजनाएं</div>
          <h1 className="uppercase">Scheme Sarthi</h1>
          <p>National Portal for Government Schemes and Welfare Information</p>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <div className="text-right">
            <div className="text-[10px] text-gray-500 font-bold uppercase">Helpline Number</div>
            <div className="text-gov-navy font-bold flex items-center gap-1">
              <Phone size={14} className="text-gov-saffron" /> 1800-11-2026
            </div>
          </div>

          <div className="flex items-center gap-4 border-l pl-6">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold">WELCOME</p>
                  <p className="text-sm font-bold text-gov-navy">{user.name.split(' ')[0]}</p>
                </div>
                <div className="group relative z-[999]">
                  <button className="p-2 bg-gray-100 rounded-full text-gov-navy hover:bg-gov-navy hover:text-white transition-all">
                    <UserIcon size={20} />
                  </button>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[999]">                    {user.role === 'admin' && (
                    <Link to="/admin" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <ShieldCheck size={16} /> Admin Dashboard
                    </Link>
                  )}
                    <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      <Layout size={16} className="text-gov-saffron" /> My Dashboard
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full z-50 flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 bg-blue-900 text-white px-4 py-2 rounded text-sm font-bold hover:bg-blue-900 transition-all">
                <LogIn size={16} /> LOGIN
              </Link>
            )}
          </div>
        </div>
        <button className="md:hidden p-2 text-gov-navy" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Slide-out Menu */}
      <div className={`md:hidden fixed inset-y-0 left-0 bg-gov-navy text-white w-3/4 max-w-sm z-50 transform transition-transform duration-300 ease-in-out shadow-2xl ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 border-b border-white/20 flex justify-between items-center">
          <span className="font-bold text-lg">Menu</span>
          <button onClick={() => setMobileMenuOpen(false)} className="text-white">
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col p-4 space-y-4 font-bold text-sm">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3"><Home size={18} /> Home</Link>
          <Link to="/categories" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3"><Grid size={18} /> All Categories</Link>
          <Link to="/states" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3"><MapPin size={18} /> State Schemes</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3"><Info size={18} /> About Portal</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3"><Phone size={18} /> Contact Us</Link>
          <div className="pt-4 mt-4 border-t border-white/20">
            {user ? (
              <div className="space-y-4">
                <div className="mb-2 text-gov-saffron">Welcome, {user.name.split(' ')[0]}</div>
                {user.role === 'admin' && (
                  <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3"><ShieldCheck size={18} /> Admin Dashboard</Link>
                )}
                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3"><Layout size={18} /> My Dashboard</Link>
                <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="flex items-center gap-3 text-red-400"><LogOut size={18} /> Logout</button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 bg-gov-saffron text-white px-4 py-2 rounded justify-center">
                <LogIn size={18} /> LOGIN
              </Link>
            )}
          </div>
        </nav>
      </div>

      {/* Overlay to close mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Desktop Navbar */}
      <nav className="gov-navbar hidden md:block">
        <div className="gov-navbar-inner">
          <Link to="/" className="nav-item flex items-center gap-2 transition-all hover:bg-white/10"><Home size={16} /> Home</Link>
          <Link to="/categories" className="nav-item flex items-center gap-2 transition-all hover:bg-white/10"><Grid size={16} /> All Categories</Link>
          <Link to="/states" className="nav-item flex items-center gap-2 transition-all hover:bg-white/10"><MapPin size={16} /> State Schemes</Link>
          <Link to="/about" className="nav-item flex items-center gap-2 transition-all hover:bg-white/10"><Info size={16} /> About Portal</Link>
          <Link to="/contact" className="nav-item flex items-center gap-2 transition-all hover:bg-white/10"><Phone size={16} /> Contact Us</Link>
        </div>
      </nav>

      <div className="news-ticker">
        <div className="max-w-[1280px] mx-auto px-4 flex items-center">
          <span className="ticker-label">LATEST UPDATES</span>
          <div className="ticker-inner">
            <div className="ticker-text">
              • New Education Scholarship for Minorities launched for 2024-25 • PM-KISAN 16th Installment released for all eligible farmers • Registration open for Tamil Nadu Breakfast Scheme extension • Apply now for PM SVANidhi micro-credit loans • National Health Mission updates infrastructure in 12 states •
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="gov-footer">
      <div className="gov-footer-inner max-w-[1280px] mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        <div className="footer-col flex flex-col space-y-2">
          <h4 className="font-bold mb-2">SCHEME CATEGORIES</h4>
          <Link to="/categories" className="hover:underline">Agriculture Schemes</Link>
          <Link to="/categories" className="hover:underline">Education Scholarships</Link>
          <Link to="/categories" className="hover:underline">Health & Family Welfare</Link>
          <Link to="/categories" className="hover:underline">Housing for All</Link>
          <Link to="/categories" className="hover:underline">Employment & Training</Link>
        </div>
        <div className="footer-col flex flex-col space-y-2">
          <h4 className="font-bold mb-2">QUICK LINKS</h4>
          <a href="#" className="hover:underline">National Portal of India</a>
          <a href="#" className="hover:underline">MyScheme.gov.in</a>
          <a href="#" className="hover:underline">Direct Benefit Transfer (DBT)</a>
          <a href="#" className="hover:underline">Public Financial Management</a>
          <a href="#" className="hover:underline">Grievance Redressal</a>
        </div>
        <div className="footer-col flex flex-col space-y-2">
          <h4 className="font-bold mb-2">POLICY & SUPPORT</h4>
          <Link to="/about" className="hover:underline">Terms & Conditions</Link>
          <Link to="/about" className="hover:underline">Privacy Policy</Link>
          <Link to="/about" className="hover:underline">Hyperlinking Policy</Link>
          <Link to="/about" className="hover:underline">Copyright Policy</Link>
          <Link to="/contact" className="hover:underline">Help & Support</Link>
        </div>
        <div className="footer-col flex flex-col">
          <h4 className="font-bold mb-2">CONTACT US</h4>
          <p>Ministry of Electronics & IT</p>
          <p>Electronics Niketan, 6, CGO Complex</p>
          <p>Lodhi Road, New Delhi - 110003</p>
          <p className="mt-4">Email: support-schemes@gov.in</p>
          <p>Phone: +91-11-24301700</p>
        </div>
      </div>
      <div className="footer-bottom bg-[#0f0f3a] p-4 text-xs text-center border-t border-white/10 flex flex-col md:flex-row justify-between items-center max-w-[1280px] mx-auto">
        <p className="mb-2 md:mb-0">© 2024 National Portal. All Rights Reserved.</p>
        <div className="flex gap-4">
          <p>Last Updated: Feb 28, 2024</p>
          <p>Visitors: 1,24,56,789</p>
        </div>
      </div>
    </footer>
  );
};

const AppContent = () => {
  const { user } = useAuth();

  // Hide header and footer if user is admin
  const showGovLayout = !user || user.role !== 'admin';

  return (
    <div className="min-h-screen flex flex-col">
      {showGovLayout && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Schemes />} />
          <Route path="/scheme/:id" element={<SchemeDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/states" element={<States />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<UserDashboard />}>
              <Route index element={<Navigate to="applied" replace />} />
              <Route path="applied" element={<AppliedTab />} />
              <Route path="saved" element={<SavedTab />} />
            </Route>
          </Route>

          {/* Admin Routes */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />}>
              <Route index element={<Navigate to="schemes" replace />} />
              <Route path="schemes" element={<SchemesTab />} />
              <Route path="users" element={<UsersTab />} />
              <Route path="feedbacks" element={<FeedbackTab />} />
              <Route path="messages" element={<MessagesTab />} />
              <Route path="scraper" element={<ScraperTab />} />
              <Route path="fetch-schemes" element={<FetchSchemesTab />} />
              <Route path="settings" element={<SettingsTab />} />
            </Route>
          </Route>
        </Routes>
      </main>
      {showGovLayout && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <SchemesProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </SchemesProvider>
    </AuthProvider>
  );
}

export default App;
