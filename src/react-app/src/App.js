import './App.css';
import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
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

  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <AuthPage
            openaiKey={openaiKey}
            setOpenaiKey={setOpenaiKey}
          />
        }
      />
      <Route
        path="/"
        element={
          openaiKey
            ? <MainPage openaiKey={openaiKey} />
            : <Navigate to="/auth" replace />
        }
      />
    </Routes>
  );
}

export default App;