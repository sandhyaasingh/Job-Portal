import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import JobSearch from './pages/JobSearch';
import JobDetails from './pages/JobDetails';
import JobSeekerDashboard from './pages/JobSeeker/Dashboard';
import JobSeekerProfile from './pages/JobSeeker/Profile';
import MyApplications from './pages/JobSeeker/MyApplications';
import ResumeUpload from './pages/JobSeeker/Resume';
import Notifications from './pages/JobSeeker/Notifications';
import EmployerDashboard from './pages/Employer/Dashboard';
import PostJob from './pages/Employer/PostJob';
import ManageJobs from './pages/Employer/ManageJobs';
import EmployerApplications from './pages/Employer/EmployerApplications';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/search" element={<JobSearch />} />
              <Route path="/jobs/:jobId" element={<JobDetails />} />


              {/* Job Seeker Routes */}
              <Route
                path="/jobseeker/dashboard"
                element={
                  <ProtectedRoute requiredRole="JOB_SEEKER">
                    <JobSeekerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobseeker/profile"
                element={
                  <ProtectedRoute requiredRole="JOB_SEEKER">
                    <JobSeekerProfile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobseeker/applications"
                element={
                  <ProtectedRoute requiredRole="JOB_SEEKER">
                    <MyApplications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobseeker/resume"
                element={
                  <ProtectedRoute requiredRole="JOB_SEEKER">
                    <ResumeUpload />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/jobseeker/notifications"
                element={
                  <ProtectedRoute requiredRole="JOB_SEEKER">
                    <Notifications />
                  </ProtectedRoute>
                }
              />

              {/* Employer Routes */}
              <Route
                path="/employer/dashboard"
                element={
                  <ProtectedRoute requiredRole="EMPLOYER">
                    <EmployerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer/profile"
                element={
                  <ProtectedRoute requiredRole="EMPLOYER">
                    <div className="min-h-screen flex items-center justify-center">
                      <h1 className="text-3xl font-bold text-gray-900">Company Profile - Coming Soon</h1>
                    </div>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer/post-job"
                element={
                  <ProtectedRoute requiredRole="EMPLOYER">
                    <PostJob />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer/jobs"
                element={
                  <ProtectedRoute requiredRole="EMPLOYER">
                    <ManageJobs />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/employer/applications"
                element={
                  <ProtectedRoute requiredRole="EMPLOYER">
                    <EmployerApplications />
                  </ProtectedRoute>
                }
              />

              {/* 404 */}
              <Route
                path="*"
                element={
                  <div className="min-h-screen flex items-center justify-center">
                    <h1 className="text-4xl font-bold text-gray-900">404 - Page Not Found</h1>
                  </div>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="top-right" />
      </AuthProvider>
    </Router>
  );
}

export default App;
