import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import VratCalendarPage from './pages/VratCalendarPage'
import FastingGuidePage from './pages/FastingGuidePage'
import BlogListingPage from './pages/BlogListingPage'
import BlogPostPage from './pages/BlogPostPage'
import ContactPage from './pages/ContactPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsConditionsPage from './pages/TermsConditionsPage'
import ReportAuditPage from './pages/ReportAuditPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/vrat-calendar" element={<VratCalendarPage />} />
        <Route path="/fasting-guide" element={<FastingGuidePage />} />
        <Route path="/blog" element={<BlogListingPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
        <Route path="/report-audit" element={<ReportAuditPage />} />
        <Route path="/report-audit/" element={<ReportAuditPage />} />
        {/* Unknown URLs used to render a blank page; send them home instead. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
