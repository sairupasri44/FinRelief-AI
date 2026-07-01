import {useEffect,useState} from "react";

export default function BorrowerGuidance(){

    const [guidance,setGuidance]=useState([]);

    useEffect(()=>{

        fetch("http://127.0.0.1:8000/borrower-guidance")

        .then(res=>res.json())

        .then(data=>setGuidance(data.guidance));

    },[]);

    return(

        <div className="card">

            <h2>Borrower Rights & Financial Guidance</h2>

            <ul>

                {guidance.map((item,index)=>(

                    <li key={index}>{item}</li>

                ))}

            </ul>

        </div>

    );

}