// import { useState } from "react";
// import Login from "./Login";
// import Signup from "./Signup";

// export default function App() {
//   const [page, setPage] = useState("login");

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       {page === "login" ? (
//         <Login goSignup={() => setPage("signup")} />
//       ) : (
//         <Signup goLogin={() => setPage("login")} />
//       )}
//     </div>
//   );
// }


// App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthProvider, { useAuth } from "./contexts/AuthProvider";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

// Protected route component
function ProtectedRoute({ children }) {
  const { user, loadingAuth } = useAuth();
  if (loadingAuth) return <div className="h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
