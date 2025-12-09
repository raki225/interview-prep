import { Routes, Route, Link } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import QuestionsListPage from "./pages/QuestionsListPage.jsx";
import QuestionDetailPage from "./pages/QuestionDetailPage.jsx";
import NewQuestionPage from "./pages/NewQuestionPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./contexts/AuthContext.jsx";

function App() {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-left">
          <Link to="/">Questions</Link>
          {user && <Link to="/new">Add Question</Link>}
        </div>

        <div className="navbar-right">
          {user ? (
            <>
              <span>Hello, {user.name}</span>
              <button className="btn" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<QuestionsListPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/questions/:id" element={<QuestionDetailPage />} />
          <Route
            path="/new"
            element={
              <ProtectedRoute>
                <NewQuestionPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
