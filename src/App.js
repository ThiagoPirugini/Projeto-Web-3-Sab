import React from 'react';
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Quiz from "./Quiz";
import Admin from "./Admin";
import Home from './Home';
import './App.css';

function App() {
  return (
    //ativa o sistema de rotas
    <BrowserRouter>
        {/*Menu*/}
        <header>
            <h1>Quiz Game</h1>
            <div>
                {/*Link da página inicial */}
                <Link to="/"><button>Home</button></Link>
                <Link to="/Jogar"><button>Jogar</button></Link>
                <Link to="/admin"><button>Admin</button></Link>
            </div>
        </header>
        <Routes>
            {/*Página Inicial*/}
            <Route path='/' element={<Home/>} />

            {/*Página Jogar*/}
            <Route path='/Jogar' element={<Quiz/>} />

            {/*Página do Admin*/}
            <Route path='/admin' element={<Admin/>}></Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App