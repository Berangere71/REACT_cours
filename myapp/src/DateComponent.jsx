import { useState } from "react";

export function DateComponent (){

    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth()+1;
    const year = today.getFullYear();

    const formatDate = `${day}/${month}/${year}`;

    return (
        <div>
            <h2>Date d'aujourd'hui : {formatDate}</h2>
        </div>
    );

}