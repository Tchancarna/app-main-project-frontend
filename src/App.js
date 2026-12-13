import './App.css';
import 'bootstrap/dist/css/bootstrap.css';

import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

import Navigation from "./components/Navigation";
import Footer from './components/Footer';
import Home from "./pages/Home";
import Events from "./pages/Events";
import Event from "./pages/Event";
import Users from "./pages/Users";
import User from "./pages/User";

function NotFound() {
  return (
    <div className="container pt-5 pb-5">
      <h2>Página não encontrada</h2>
      <p>O endereço não existe. <Link to="/">Voltar ao início</Link>.</p>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<Event />} />
          <Route path="/event/:id" element={<Event />} />
          <Route path="/users" element={<Users />} />
          <Route path="/user/:id" element={<User />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
