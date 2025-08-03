
import React from 'react';
import type { Category } from './types';

const NumberIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
);
const GeometryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
const MeasureIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l-6-2m0 0l-6 5m6-5l6 5" /></svg>
);
const PatternsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2 1M4 7l2-1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1m2 1l2-1m-2 1V15m6-13l2 1m-2-1l2-1m-2 1V4" /></svg>
);
const DataIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
);


export const CATEGORIES: Category[] = [
    {
        id: "nombres-et-operations",
        name: "Nombres et Opérations",
        icon: <NumberIcon />,
        subTopics: [
            { id: "nombres-entiers-decimaux", name: "Nombres Entiers et Décimaux", description: "Lire, écrire et comparer les grands nombres." },
            { id: "fractions", name: "Fractions", description: "Comprendre et utiliser les fractions simples et impropres." },
            { id: "operations", name: "Les 4 Opérations", description: "Maîtriser l'addition, soustraction, multiplication et division." },
            { id: "priorite-operations", name: "Priorité des Opérations", description: "Résoudre des expressions avec plusieurs opérations." },
            { id: "divisibilite", name: "Divisibilité", description: "Appliquer les règles de divisibilité." },
            { id: "pourcentages", name: "Pourcentages et Rapports", description: "Calculer et convertir les pourcentages." },
        ]
    },
    {
        id: "espace-et-geometrie",
        name: "Espace et Géométrie",
        icon: <GeometryIcon />,
        subTopics: [
            { id: "figures-planes", name: "Figures Planes", description: "Classifier les polygones et leurs propriétés." },
            { id: "solides", name: "Solides", description: "Décrire les polyèdres et construire leurs patrons." },
            { id: "transformations", name: "Transformations Géométriques", description: "Appliquer translations, réflexions et rotations." },
            { id: "reperage", name: "Repérage dans l'Espace", description: "Utiliser les coordonnées dans un plan cartésien." },
        ]
    },
    {
        id: "grandeurs-et-mesures",
        name: "Grandeurs et Mesures",
        icon: <MeasureIcon />,
        subTopics: [
            { id: "aires-perimetres", name: "Aires et Périmètres", description: "Calculer l'aire et le périmètre des polygones." },
            { id: "volumes", name: "Volumes et Capacités", description: "Calculer le volume des prismes droits." },
            { id: "angles", name: "Angles", description: "Mesurer et tracer des angles jusqu'à 360°." },
            { id: "conversions", name: "Conversions d'unités", description: "Convertir des unités de longueur, masse et contenance." },
        ]
    },
    {
        id: "regularites-et-relations",
        name: "Régularités et Relations",
        icon: <PatternsIcon />,
        subTopics: [
            { id: "suites-numeriques", name: "Suites Numériques", description: "Identifier et prolonger des suites logiques." },
            { id: "variables-equations", name: "Variables et Équations", description: "Résoudre des équations simples à une inconnue." },
        ]
    },
    {
        id: "donnees-et-probabilites",
        name: "Données et Probabilités",
        icon: <DataIcon />,
        subTopics: [
            { id: "analyse-donnees", name: "Analyse de Données", description: "Lire et interpréter des tableaux et graphiques." },
            { id: "probabilites", name: "Probabilités", description: "Calculer la probabilité d'événements simples." },
        ]
    },
];
