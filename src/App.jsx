import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2>KB Hub 🚀</h2>
        <div className="links">
          <Link to="/">Dashboard</Link>
          <Link to="/inventory">Inventory</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;