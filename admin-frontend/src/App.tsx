import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Characters from './pages/Characters';
import Items from './pages/Items';

function App() {
  return (
    <div>
      <nav className="nav">
        <ul>
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/users">Users</Link></li>
          <li><Link to="/characters">Characters</Link></li>
          <li><Link to="/items">Items</Link></li>
        </ul>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/items" element={<Items />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
