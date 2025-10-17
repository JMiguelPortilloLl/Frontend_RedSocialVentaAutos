import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Registro from './components/Registro';
import Footer from './components/Footer';
import Perfil from './components/Perfil';
import Home from './components/Home';
import Eventos from './components/Eventos';
import Lista from './components/Lista';


function App() {


  return (
    <div>
      <Router>
        <Routes>

  
        <Route path='/navbar' element={<Navbar/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/registro' element={<Registro/>}/>
        <Route path='/footer' element={<Footer/>}/>
        <Route path='/perfil' element={<Perfil/>}/>
        <Route path='/eventos' element={<Eventos/>}/>
        <Route path='/lista' element={<Lista/>}/>

        <Route path='/' element={<Home/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;