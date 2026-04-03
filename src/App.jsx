import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Achievements from './pages/Achievements';
import Best from './pages/Best';
import Departments from './pages/Departments';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Басқа беттерді осында қосамыз (3-кезеңде) */}
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/best" element={<Best />} />
            <Route path="/departments" element={<Departments />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;