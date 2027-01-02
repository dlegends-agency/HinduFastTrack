import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import VratCalendarPage from './pages/VratCalendarPage'
import FastingGuidePage from './pages/FastingGuidePage'
import ParanaCalculatorPage from './pages/ParanaCalculatorPage'
import BlogListingPage from './pages/BlogListingPage'
import BlogPostPage from './pages/BlogPostPage'
import ContactPage from './pages/ContactPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsConditionsPage from './pages/TermsConditionsPage'
import ReportAuditPage from './pages/ReportAuditPage'
import NotFoundPage from './pages/NotFoundPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/vrat-calendar" element={<VratCalendarPage />} />
      <Route path="/fasting-guide" element={<FastingGuidePage />} />
      <Route path="/tools/parana-calculator" element={<ParanaCalculatorPage />} />
      <Route path="/blog" element={<BlogListingPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
      <Route path="/report-audit" element={<ReportAuditPage />} />
      <Route path="/report-audit/" element={<ReportAuditPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
