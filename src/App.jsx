import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Planner from './pages/Planner';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Calculator from './pages/Calculator';
import Login from './pages/Login';
import Signup from './pages/Signup';
import RequireAuth from './components/RequireAuth';
import RequireAdmin from './components/RequireAdmin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageProjects from './pages/admin/ManageProjects';
import ManageBlog from './pages/admin/ManageBlog';
import Inquiries from './pages/admin/Inquiries';
import Privacy from './pages/Privacy';


function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="portfolio/:id" element={<ProjectDetail />} />
            <Route path="planner" element={<Planner />} />
            {/* Contact can be visited publicly, but submit actions will be protected in the backend */}
            <Route path="contact" element={<Contact />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:id" element={<BlogPost />} />
            <Route path="calculator" element={<Calculator />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="privacy" element={<Privacy />} />


            {/* Example of a protected route: any feature that must require login */}
            <Route
              path="protected"
              element={
                <RequireAuth>
                  <div className="min-h-[60vh] flex items-center justify-center text-center">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Protected Area</h2>
                      <p className="text-slate-600 dark:text-slate-400">
                        This is where you can place features like PDF downloads or saved planner reports that require login.
                      </p>
                    </div>
                  </div>
                </RequireAuth>
              }
            />

            {/* Admin routes */}
            <Route
              path="admin"
              element={
                <RequireAdmin>
                  <AdminDashboard />
                </RequireAdmin>
              }
            />
            <Route
              path="admin/projects"
              element={
                <RequireAdmin>
                  <ManageProjects />
                </RequireAdmin>
              }
            />
            <Route
              path="admin/blog"
              element={
                <RequireAdmin>
                  <ManageBlog />
                </RequireAdmin>
              }
            />
            <Route
              path="admin/inquiries"
              element={
                <RequireAdmin>
                  <Inquiries />
                </RequireAdmin>
              }
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
