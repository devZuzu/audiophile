import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Headphones from './pages/Headphones.jsx';
import Speakers from './pages/Speakers.jsx';
import Earphones from './pages/Earphones.jsx';
import './App.css';
import XX99MarkII from "./pages/XX99MarkII";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path='/' element={ <Home /> } />
          <Route path='/headphones' element={< Headphones />} />
          <Route path='/speakers' element={< Speakers />} />
          <Route path='/earphones' element={< Earphones />} />
          <Route path='/XX99MarkII' element={<XX99MarkII />} />
          {/* <Route path='/cart' element={< Cart  />} />  */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
