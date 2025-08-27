// client/src/App.js

// 1. Import necessary components from react-router-dom
import { Routes, Route } from "react-router-dom";

// 2. Import the page components we just created
import HomePage from "./pages/HomePage";
import JobSearchPage from "./pages/JobSearchPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";
import JobDetailPage from "./components/JobDetailsPage";
import ApplicantDashboardPage from "./pages/ApplicantDashBoardPage";
import EmployerDashboardPage from "./pages/EmployerDashBoardPage";
import EmployerRoute from "./components/EmployerRoute";
import ApplicantsListPage from "./pages/ApplicantsListPage";

// Import a basic CSS file for some default styling
import "../../Client/src/App.css";

function App() {
  return (
    <>
      {/* The <Routes> component is a container for all our individual <Route>s.
          It will look at the current URL and render the first <Route> that matches. */}

      <NavBar />
      <main className="main-content">
        <Routes>
          {/* The <Route> component maps a URL path to a React component. */}
          {/* When the URL path is exactly '/', render the HomePage component. */}
          <Route path="/" element={<HomePage />} />
          {/* When the URL path is '/jobs', render the JobSearchPage component. */}
          <Route path="/jobs" element={<JobSearchPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
          {/* Login and Register routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* --- PROTECTED ROUTE --- */}{" "}
          {/* To protect a route, we wrap its element in our PrivateRoute component. */}
          {/* When a user navigates to /dashboard, the PrivateRoute component's logic */}
          {/* will run first. If the user is authenticated, it will render its children, */}
          {/* which in this case is the <DashboardPage />. If not, it will redirect. */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <ApplicantDashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/employer-dashboard"
            element={
              <EmployerRoute>
                <EmployerDashboardPage />
              </EmployerRoute>
            }
          />
          <Route
            path="/dashboard/applicants/job/:jobId"
            element={
              <EmployerRoute>
                <ApplicantsListPage />
              </EmployerRoute>
            }
          />
          {/* The 'catch-all' route. The path="*" matches any URL that hasn't been
            matched by the routes above. This is perfect for a 404 Not Found page. */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
