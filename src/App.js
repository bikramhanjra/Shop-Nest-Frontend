import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Contact from './pages/ContactUs';
import PageNotFound from './pages/PageNotFound';

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="*" element={<PageNotFound/>} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
