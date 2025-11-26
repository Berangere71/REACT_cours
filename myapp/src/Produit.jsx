import React, { useState } from "react";

function Produit(){
    const [compteur,setCompteur] = useState(0);

    function addProduct(){
        setCompteur(compteur+1);
    }

    return(
        <div>
            <p>Adidas taille 42</p>
            <p>Nombre de produit : {compteur}</p>
            <button onClick={addProduct}>Ajouter au panier</button>
        </div>
    );
}
export default Produit;