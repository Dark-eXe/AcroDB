import './App.css';
import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";
import MainPage from "./MainPage";
import AuthPage from "./AuthPage";
import Navbar from "./Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <AppRoutes />
    </Router>
  );
}

function AppRoutes() {
  const [openaiKey, setOpenaiKey] = useState(sessionStorage.getItem("openai_api_key") || "");
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(sessionStorage.getItem("cognito_id_token"))
  );

  useEffect(() => {
    const hash = window.location.hash;

    if (hash.includes("id_token")) {
      const idToken = new URLSearchParams(hash.replace("#", "?")).get("id_token");
      sessionStorage.setItem("cognito_id_token", idToken);
      setIsAuthenticated(true);

      window.history.replaceState(null, null, window.location.pathname); // Remove the hash from the URL
    } 
  }, [location]);

  const handleLogin = () => {
    const loginUrl = `https://us-east-1wfevp6odc.auth.us-east-1.amazoncognito.com/login?response_type=token&client_id=2iv8mu5ivuvc7h0nb59vfdnfjp&redirect_uri=https://www.acrodb.io/auth`; // local host redirect_uri: http://localhost:3000/auth
    window.location.href = loginUrl;
  };

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <AuthPage
            openaiKey={openaiKey}
            setOpenaiKey={setOpenaiKey}
            handleLogin={handleLogin}
            isAuthenticated={isAuthenticated}
          />
        }
      />
      <Route
        path="/"
        element={
          isAuthenticated && openaiKey
            ? <MainPage openaiKey={openaiKey} isAuthenticated={isAuthenticated} />
            : <Navigate to="/auth" replace />
        }
      />
    </Routes>
  );
}

export default App;