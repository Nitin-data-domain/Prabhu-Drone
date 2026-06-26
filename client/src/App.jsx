import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Public pages
import HomePage from './pages/HomePage';
import DroneLabsPage from './pages/DroneLabsPage';
import DronesPage from './pages/DronesPage';
import TrainingPage from './pages/TrainingPage';
import SchoolTrainingPage from './pages/SchoolTrainingPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import PlacementsPage from './pages/PlacementsPage';
import FAQPage from './pages/FAQPage';

// Phase 2 — E-commerce pages
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import WishlistPage from './pages/WishlistPage';
import TermsPage from './pages/TermsPage';
import ReturnPolicyPage from './pages/ReturnPolicyPage';
import RequestDemoPage from './pages/RequestDemoPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

// Phase 4 — Education Admin
import EduDashboard from './pages/edu-admin/EduDashboard';
import EduEnquiries from './pages/edu-admin/EduEnquiries';
import EduStudents from './pages/edu-admin/EduStudents';
import EduPrograms from './pages/edu-admin/EduPrograms';
import EduCertificates from './pages/edu-admin/EduCertificates';
import EduPartners from './pages/edu-admin/EduPartners';
import EduReports from './pages/edu-admin/EduReports';

// Phase 4 — Seller Admin
import SellerDashboard from './pages/seller-admin/SellerDashboard';
import SellerProducts from './pages/seller-admin/SellerProducts';
import SellerOrders from './pages/seller-admin/SellerOrders';
import SellerCustomers from './pages/seller-admin/SellerCustomers';
import SellerInventory from './pages/seller-admin/SellerInventory';
import SellerCoupons from './pages/seller-admin/SellerCoupons';
import SellerReports from './pages/seller-admin/SellerReports';
import SellerUsers from './pages/seller-admin/SellerUsers';

// Legacy Admin
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLeads from './pages/admin/AdminLeads';
import AdminPrograms from './pages/admin/AdminPrograms';
import AdminProducts from './pages/admin/AdminProducts';
import AdminLabs from './pages/admin/AdminLabs';
import AdminPlacements from './pages/admin/AdminPlacements';
import AdminBlogs from './pages/admin/AdminBlogs';
import AdminSettings from './pages/admin/AdminSettings';
import AdminHeroSlides from './pages/admin/AdminHeroSlides';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

function ProtectedRoute({ children }) {
  const auth = localStorage.getItem('adminAuth');
  return auth ? children : <Navigate to="/admin/login" replace />;
}

function PublicLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <PublicLayout>
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 116 }}>
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <p style={{ fontSize: '6rem', fontWeight: 800, color: 'var(--ink-100)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>404</p>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '0.75rem' }}>Page not found</h1>
          <p style={{ color: 'var(--ink-400)', marginBottom: '2rem' }}>The page you're looking for doesn't exist.</p>
          <a href="/"><button className="btn btn-primary">Return Home</button></a>
        </div>
      </div>
    </PublicLayout>
  );
}

// Stub page for UAV Testing
function UAVTestingPage() {
  return (
    <PublicLayout>
      <div style={{ paddingTop: 116, minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 className="display-xl" style={{ marginBottom: '1rem' }}>UAV Testing Solutions</h1>
          <p className="body-lg" style={{ marginBottom: '2rem' }}>Precision-engineered testing equipment for UAV validation. Coming soon!</p>
          <a href="/contact"><button className="btn btn-primary">Enquire Now</button></a>
        </div>
      </div>
    </PublicLayout>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    // A slight delay to ensure React finishes rendering and mounting DOM elements
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      const elements = document.querySelectorAll('[class*="reveal-"]');
      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }, 120);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* ─── Public Routes ─── */}
        <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
        <Route path="/drone-labs" element={<PublicLayout><DroneLabsPage /></PublicLayout>} />
        <Route path="/drones" element={<PublicLayout><DronesPage /></PublicLayout>} />
        <Route path="/uav-testing" element={<UAVTestingPage />} />
        <Route path="/training" element={<PublicLayout><TrainingPage /></PublicLayout>} />
        <Route path="/school-training" element={<PublicLayout><SchoolTrainingPage /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
        <Route path="/placements" element={<PublicLayout><PlacementsPage /></PublicLayout>} />
        <Route path="/faq" element={<PublicLayout><FAQPage /></PublicLayout>} />
        <Route path="/careers" element={<PublicLayout><ContactPage /></PublicLayout>} />

        {/* ─── Phase 2: E-commerce Public Routes ─── */}
        <Route path="/shop" element={<PublicLayout><ShopPage /></PublicLayout>} />
        <Route path="/shop/:slug" element={<PublicLayout><ProductDetailPage /></PublicLayout>} />
        <Route path="/cart" element={<PublicLayout><CartPage /></PublicLayout>} />
        <Route path="/checkout" element={<PublicLayout><CheckoutPage /></PublicLayout>} />
        <Route path="/login" element={<PublicLayout><LoginPage /></PublicLayout>} />
        <Route path="/register" element={<PublicLayout><RegisterPage /></PublicLayout>} />
        <Route path="/account" element={<PublicLayout><AccountPage /></PublicLayout>} />
        <Route path="/account/*" element={<PublicLayout><AccountPage /></PublicLayout>} />
        <Route path="/orders/:id/track" element={<PublicLayout><OrderTrackingPage /></PublicLayout>} />
        <Route path="/blog" element={<PublicLayout><BlogPage /></PublicLayout>} />
        <Route path="/blog/:slug" element={<PublicLayout><BlogPostPage /></PublicLayout>} />
        <Route path="/wishlist" element={<PublicLayout><WishlistPage /></PublicLayout>} />
        <Route path="/terms" element={<PublicLayout><TermsPage /></PublicLayout>} />
        <Route path="/return-policy" element={<PublicLayout><ReturnPolicyPage /></PublicLayout>} />
        <Route path="/privacy-policy" element={<PublicLayout><PrivacyPolicyPage /></PublicLayout>} />
        <Route path="/request-demo" element={<PublicLayout><RequestDemoPage /></PublicLayout>} />

        {/* Legacy redirects */}
        <Route path="/programs" element={<Navigate to="/training" replace />} />
        <Route path="/programs/:id" element={<Navigate to="/training" replace />} />
        <Route path="/admissions" element={<Navigate to="/contact" replace />} />
        <Route path="/blogs" element={<Navigate to="/blog" replace />} />
        <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="/returns" element={<Navigate to="/return-policy" replace />} />

        {/* ─── Legacy Admin Routes ─── */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/hero-slides" element={<ProtectedRoute><AdminHeroSlides /></ProtectedRoute>} />
        <Route path="/admin/leads" element={<ProtectedRoute><AdminLeads /></ProtectedRoute>} />
        <Route path="/admin/programs" element={<ProtectedRoute><AdminPrograms /></ProtectedRoute>} />
        <Route path="/admin/products" element={<ProtectedRoute><AdminProducts /></ProtectedRoute>} />
        <Route path="/admin/labs" element={<ProtectedRoute><AdminLabs /></ProtectedRoute>} />
        <Route path="/admin/placements" element={<ProtectedRoute><AdminPlacements /></ProtectedRoute>} />
        <Route path="/admin/blogs" element={<ProtectedRoute><AdminBlogs /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
        <Route path="/admin/*" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />

        {/* ─── Phase 4: Education Admin ─── */}
        <Route path="/edu-admin" element={<ProtectedRoute><EduDashboard /></ProtectedRoute>} />
        <Route path="/edu-admin/enquiries" element={<ProtectedRoute><EduEnquiries /></ProtectedRoute>} />
        <Route path="/edu-admin/students" element={<ProtectedRoute><EduStudents /></ProtectedRoute>} />
        <Route path="/edu-admin/programs" element={<ProtectedRoute><EduPrograms /></ProtectedRoute>} />
        <Route path="/edu-admin/certificates" element={<ProtectedRoute><EduCertificates /></ProtectedRoute>} />
        <Route path="/edu-admin/partners" element={<ProtectedRoute><EduPartners /></ProtectedRoute>} />
        <Route path="/edu-admin/reports" element={<ProtectedRoute><EduReports /></ProtectedRoute>} />

        {/* ─── Phase 4: Seller Admin ─── */}
        <Route path="/seller-admin" element={<ProtectedRoute><SellerDashboard /></ProtectedRoute>} />
        <Route path="/seller-admin/products" element={<ProtectedRoute><SellerProducts /></ProtectedRoute>} />
        <Route path="/seller-admin/orders" element={<ProtectedRoute><SellerOrders /></ProtectedRoute>} />
        <Route path="/seller-admin/customers" element={<ProtectedRoute><SellerCustomers /></ProtectedRoute>} />
        <Route path="/seller-admin/inventory" element={<ProtectedRoute><SellerInventory /></ProtectedRoute>} />
        <Route path="/seller-admin/coupons" element={<ProtectedRoute><SellerCoupons /></ProtectedRoute>} />
        <Route path="/seller-admin/reports" element={<ProtectedRoute><SellerReports /></ProtectedRoute>} />
        <Route path="/seller-admin/users" element={<ProtectedRoute><SellerUsers /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
