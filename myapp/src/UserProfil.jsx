import { useState } from "react";
export function UserProfil({name,lastName}){
    // J'initialise l'utilisateur
    const [user,setUser] = useState({name, lastName});
    
    function onChangeName(event){
        const newName = event.target.value;
        setUser({...user, name : newName});
    }
    function onChangeLastName(event){
        const newLastName = event.target.value;
        setUser({...user, lastName : newLastName});
    }

    return (
        <div>
            <h2>{user.name}</h2>
            <h2>{user.lastName}</h2>
            <input onChange={onChangeName} value={user.name} placeholder="Entrez votre Prénom"/>
            <input onChange={onChangeLastName} value={user.lastName} placeholder="Entrez votre nom"/>
        </div>
    );
}