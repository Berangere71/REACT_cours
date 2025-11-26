import React, { useState, useEffect } from 'react';

export function Horloge() {
    const [currentDateTime, setCurrentDateTime] = useState(new Date()); // État pour stocker la date et l'heure actuelles

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentDateTime(new Date()); // Met à jour la date et l'heure toutes les secondes
        }, 1000);

        return () => clearInterval(interval); // Nettoyage de l'intervalle à la désactivation du composant
    }, []);

    // Formatage de la date et de l'heure
    const formattedDate = currentDateTime.toLocaleDateString('fr-FR', {
        weekday: 'long', // Nom du jour
        year: 'numeric', // Année
        month: 'long', // Mois
        day: 'numeric' // Jour
    });

    const formattedTime = currentDateTime.toLocaleTimeString('fr-FR', {
        timeZone: 'Europe/Paris', // Définit le fuseau horaire France
        hour12: false // Utilise le format 24 heures
    });

    return (
        <div>
            <h1>Date : {formattedDate}</h1>
            <h2>Heure : {formattedTime}</h2>
        </div>
    );
}