import React from 'react';

export function Eleve() {
    const prenom = "Massinissa";
    const nom = "CHAOUCHI";
    const age = 24;

    return (
        <div>
            <h2>{nom}</h2>
            <p>{prenom}</p>
            <p>{age} ans</p>
        </div>
    );
}