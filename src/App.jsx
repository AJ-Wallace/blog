import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Schedule from './pages/Schedule';

function App() {

  return (
    <BrowserRouter>

    {/* <nav>
        <Link to="/">Home</Link>
    </nav> */}

    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/schedule' element={<Schedule />} />
    </Routes>

    </BrowserRouter>
  )
}

export default App
