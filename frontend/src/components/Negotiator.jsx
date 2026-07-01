import { useState } from "react";

export default function NegotiationLetter({ financialData }) {

    const [letter,setLetter]=useState("");

    const generateLetter=async()=>{

        const response=await fetch("http://127.0.0.1:8000/negotiation",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(financialData)

        });

        const data=await response.json();

        setLetter(data.letter);

    };

    return(

        <div className="card">

            <h2>AI Negotiation Strategy</h2>

            <button onClick={generateLetter}>

                Generate Negotiation Letter

            </button>

            <pre>{letter}</pre>

        </div>

    );

}