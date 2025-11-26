// src/App.jsx
import React from 'react';
import { User } from './User'; // Assurez-vous que le chemin est correct
import Produit from './Produit';
import { Eleve } from './Eleve';
import {DadJoke } from './DadJoke';
import {UserProfil} from './UserProfil';
import {DateComponent} from './DateComponent';
import {Pokemon} from './Pokemon';
import {Horloge} from './Horloge';

function App() {
    function onTyping(text) {
        console.log(text);
    }

    return (
        <div>
            <DateComponent />
            <Horloge />
            <h1>Ma boutique</h1>
            <Produit />
            <User nom="Maxime" onTyping={onTyping} />
            <Eleve />
            <DadJoke />
            <h1> Veuillez entrer votre prénom et votre nom </h1>
            <UserProfil />
            <Pokemon />

        </div>
    );
}

export default App;
