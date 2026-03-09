import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Schedule from './pages/Schedule';
import Blog from './pages/Blog';
import About from './pages/About';
import Projects from './pages/Projects';

function App() {

  return (
    <BrowserRouter>

    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/schedule' element={<Schedule />} />
      <Route path='/blog' element={<Blog />} />
      <Route path='/about' element={<About />} />
      <Route path='/projects' element={<Projects />} />
    </Routes>

    </BrowserRouter>
  )
}

export default App
