import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import type { Category, SubTopic, MathProblem } from '../types';
import { generateNinjagoProblem } from '../services/geminiService';

const Spinner: React.FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-ninja-blue"></div>
        <p className="ml-4 text-lg text-gray-300">L'Oracle de Gemini prépare votre mission...</p>
    </div>
);

const MathZone: React.FC = () => {
    const { categoryId } = useParams<{ categoryId: string }>();
    const [category, setCategory] = useState<Category | null>(null);
    const [selectedSubTopic, setSelectedSubTopic] = useState<SubTopic | null>(null);
    const [problem, setProblem] = useState<MathProblem | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const currentCategory = CATEGORIES.find(c => c.id === categoryId) || null;
        setCategory(currentCategory);
        if (currentCategory && currentCategory.subTopics.length > 0) {
            setSelectedSubTopic(currentCategory.subTopics[0]);
        } else {
            setSelectedSubTopic(null);
        }
        // Reset state on category change
        setProblem(null);
        setError(null);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setShowExplanation(false);
    }, [categoryId]);

    const handleGenerateProblem = useCallback(async () => {
        if (!category || !selectedSubTopic) return;
        
        setIsLoading(true);
        setError(null);
        setProblem(null);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setShowExplanation(false);

        try {
            const newProblem = await generateNinjagoProblem(category.name, selectedSubTopic.name);
            setProblem(newProblem);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur inconnue est survenue.');
        } finally {
            setIsLoading(false);
        }
    }, [category, selectedSubTopic]);

    const handleAnswerSelect = (option: string) => {
        if (selectedAnswer) return; // Prevent changing answer

        setSelectedAnswer(option);
        const correct = option === problem?.answer;
        setIsCorrect(correct);
        if (correct) {
            setScore(s => s + 10);
        }
    };
    
    const getButtonClass = (option: string) => {
        if (!selectedAnswer) {
            return "bg-ninja-gray hover:bg-ninja-light-gray";
        }
        if (option === problem?.answer) {
            return "bg-ninja-green";
        }
        if (option === selectedAnswer) {
            return "bg-ninja-red";
        }
        return "bg-ninja-gray opacity-50";
    };

    if (!category) {
        return <div className="text-center text-ninja-red font-bold text-2xl">Catégorie non trouvée !</div>;
    }

    return (
        <div className="space-y-6">
            <header className="p-4 bg-gray-800 rounded-lg shadow-lg border border-ninja-light-gray">
                <h1 className="text-3xl font-bold text-ninja-gold font-orbitron">{category.name}</h1>
                <p className="text-gray-400 mt-1">Score du Ninja: <span className="text-ninja-gold font-bold">{score}</span></p>
            </header>

            <div className="p-4 bg-gray-800 rounded-lg shadow-lg border border-ninja-light-gray">
                <h2 className="text-xl font-bold mb-3 text-ninja-blue">Choisissez votre entraînement</h2>
                <div className="flex flex-wrap gap-2">
                    {category.subTopics.map(sub => (
                        <button
                            key={sub.id}
                            onClick={() => setSelectedSubTopic(sub)}
                            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${selectedSubTopic?.id === sub.id ? 'bg-ninja-blue text-white' : 'bg-ninja-gray hover:bg-ninja-light-gray text-gray-300'}`}
                        >
                            {sub.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="text-center">
                <button
                    onClick={handleGenerateProblem}
                    disabled={isLoading || !selectedSubTopic}
                    className="bg-ninja-gold hover:bg-amber-500 text-ninja-dark font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 shadow-lg disabled:bg-gray-500 disabled:cursor-not-allowed font-orbitron"
                >
                    {isLoading ? "Génération..." : "Nouvelle Mission !"}
                </button>
            </div>

            {isLoading && <Spinner />}
            {error && <div className="p-4 bg-red-900 border border-ninja-red text-white rounded-lg text-center">{error}</div>}

            {problem && (
                <div className="p-6 bg-gray-800 rounded-lg shadow-2xl border border-ninja-light-gray space-y-4 animate-fade-in">
                    <h3 className="text-xl font-semibold leading-relaxed text-gray-200">{problem.question}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {problem.options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleAnswerSelect(option)}
                                disabled={!!selectedAnswer}
                                className={`p-4 rounded-lg text-left font-semibold text-white transition-all duration-300 ${getButtonClass(option)}`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    {selectedAnswer && (
                        <div className="pt-4 space-y-4">
                             <div className={`p-3 rounded-lg text-center font-bold text-lg ${isCorrect ? 'bg-green-800 text-green-200' : 'bg-red-800 text-red-200'}`}>
                                {isCorrect ? "Correct, la voie du Spinjitzu est en vous !" : `Pas tout à fait. La bonne réponse était : ${problem.answer}`}
                            </div>
                           
                            <button
                                onClick={() => setShowExplanation(!showExplanation)}
                                className="w-full py-2 px-4 bg-ninja-light-gray hover:bg-gray-600 rounded-lg font-semibold"
                            >
                                {showExplanation ? "Cacher" : "Voir"} l'Explication du Maître
                            </button>

                            {showExplanation && (
                                <div className="p-4 bg-gray-900 border-l-4 border-ninja-gold rounded-r-lg">
                                    <p className="text-sm font-bold text-ninja-gold mb-2">La sagesse de Sensei Wu :</p>
                                    <p className="text-gray-300 italic whitespace-pre-wrap">{problem.explanation}</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default MathZone;