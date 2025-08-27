// client/src/components/PrivateRoute.js

import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

// This component acts as a wrapper around any route we want to protect.
// It accepts 'children' as a prop. 'children' will be the actual component
// we want to render if the user is authenticated (e.g., <DashboardPage />).
const PrivateRoute = ({ children }) => {
  // 1. CONSUME THE AUTHENTICATION CONTEXT
  // We get the user and loading state from our global AuthContext.
  const { user, loading } = useContext(AuthContext);
  
  // 2. GET THE CURRENT LOCATION
  // We use the `useLocation` hook to get the current path. This is crucial
  // for redirecting the user back to the page they originally intended to visit
  // after they successfully log in.
  const location = useLocation();

  // 3. HANDLE THE LOADING STATE
  // While the AuthProvider is still checking for a token (e.g., on a page refresh),
  // the `loading` state will be true. We should show a loading indicator
  // to prevent a jarring user experience where they are briefly shown the login page.
  if (loading) {
    // You can replace this with a more sophisticated spinner component later.
    return <div>Loading...</div>;
  }

  // 4. THE CORE AUTHORIZATION LOGIC
  // If the initial loading is finished and there is no authenticated user,
  // we redirect them to the login page.
  if (!user) {
    // The <Navigate> component is React Router's declarative way to redirect.
    // - `to="/login"`: The destination path.
    // - `state={{ from: location }}`: We pass the current location in the state.
    //   The LoginPage will be able to access this and redirect the user back.
    // - `replace`: This replaces the current entry in the history stack. It prevents
    //   the user from using the "back" button to navigate back to the protected
    //   route they were just redirected from.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 5. RENDER THE PROTECTED COMPONENT
  // If loading is false and a user exists, we render the `children`.
  // This means the user is authenticated and can access the protected page.
  return children;
};

export default PrivateRoute;