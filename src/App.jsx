import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './contexts/FavoritesContext';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import List from './pages/List';
import Details from './pages/Details';
import About from './pages/About';
import './App.css';

function App() {
    return (
        <Router>
            <FavoritesProvider>
                <div className="App">
                    <Navigation />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/list" element={<List />} />
                            <Route path="/list/:id" element={<Details />} />
                            <Route path="/about" element={<About />} />
                        </Routes>
                    </main>
                </div>
            </FavoritesProvider>
        </Router>
    );
}

export default App;