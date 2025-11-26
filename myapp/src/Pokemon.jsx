import { useState } from "react";

export function Pokemon (){

    const name = "Mew";
    const img = "https://unsplash.it/100/100";
    const PokeId = "150";

    return (

        <div>
            <h1> Mon Pokemon préféré c'est {name} et c'est le {PokeId} ème pokemon</h1>
            <img src={img}/>
        </div>
    )


}