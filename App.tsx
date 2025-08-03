
import React from 'react';
import { Routes, Route, NavLink, Outlet } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MathZone from './pages/MathZone';
import { CATEGORIES } from './constants';

const App: React.FC = () => {
  return (
    <div className="flex h-screen bg-ninja-dark text-gray-200 font-sans">
      <aside className="w-64 bg-gray-900 p-4 flex flex-col border-r border-ninja-light-gray shadow-lg">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-ninja-gold font-orbitron">NINJAGO</h1>
          <h2 className="text-lg text-ninja-blue font-orbitron">Math Quest</h2>
        </header>
        <nav className="flex flex-col space-y-2">
            <NavLink
                to="/"
                className={({ isActive }) => 
                    `flex items-center space-x-3 p-2 rounded-lg transition-colors duration-200 hover:bg-ninja-gray ${isActive ? 'bg-ninja-blue text-white' : 'text-gray-300'}`
                }
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                <span>Accueil</span>
            </NavLink>
          {CATEGORIES.map((category) => (
            <NavLink
              key={category.id}
              to={`/math/${category.id}`}
              className={({ isActive }) => 
                `flex items-center space-x-3 p-2 rounded-lg transition-colors duration-200 hover:bg-ninja-gray ${isActive ? 'bg-ninja-blue text-white' : 'text-gray-300'}`
              }
            >
              {category.icon}
              <span>{category.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/math/:categoryId" element={<MathZone />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
