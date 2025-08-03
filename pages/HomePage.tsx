
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const HomePage: React.FC = () => {
    const navigate = useNavigate();

    const startTraining = () => {
        if (CATEGORIES.length > 0) {
            navigate(`/math/${CATEGORIES[0].id}`);
        }
    };

  return (
    <div className="h-full flex flex-col items-center justify-center text-center bg-ninja-gray rounded-xl p-8 shadow-2xl border border-ninja-light-gray">
      <h1 className="text-5xl font-bold text-ninja-gold mb-4 font-orbitron">Bienvenue, jeune Ninja !</h1>
      <p className="text-xl text-gray-300 max-w-2xl mb-8">
        Le monde de Ninjago a besoin de ton aide. Seuls les esprits les plus vifs peuvent maîtriser le pouvoir des mathématiques pour vaincre les forces du mal. Es-tu prêt à relever le défi ?
      </p>
      <div className="flex space-x-4">
        <button 
            onClick={startTraining}
            className="bg-ninja-blue hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 shadow-lg font-orbitron"
        >
          Commencer l'Entraînement
        </button>
      </div>
      <div className="mt-12">
        <img src="https://picsum.photos/seed/ninjago/600/300" alt="Ninjago Landscape" className="rounded-lg shadow-lg border-2 border-ninja-gold"/>
        <p className="text-xs text-gray-500 mt-2">Le Temple de la Sagesse Mathématique</p>
      </div>
    </div>
  );
};

export default HomePage;
