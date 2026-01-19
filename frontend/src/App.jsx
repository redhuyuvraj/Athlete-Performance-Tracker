import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import { AuthProvider, useAuth } from "./context/AuthContext";

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  return (
    <div className="app-shell">
      {isAuthenticated && <Navbar />}
      <main className="app-main">
        {isAuthenticated ? (
          <Dashboard />
        ) : (
          <div className="center-page">
            <h1
              style={{
                fontSize: "1.8rem",
                fontWeight: 600,
                marginBottom: "2rem",
                textAlign: "center",
                color: "#f9fafb"
              }}
            >
              Athlete Performance Tracker
            </h1>
            <Login />
          </div>
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
