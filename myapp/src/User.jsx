
import React, { useState } from 'react'; // N'oublie pas d'importer React et useState


export function User({ nom, onTyping }) {
    const [name, setName] = useState(nom);

    function changeName(event) {
        const newName = event.target.value;
        setName(newName);
        // Appelle la fonction onTyping si elle existe
        if (onTyping) {
            onTyping(newName);
        }
    }

    return (
        <div>
            <input type="text" onChange={changeName} placeholder="Entrez votre nom" />
            <h1>Hello {name}</h1>
        </div>
    );
}