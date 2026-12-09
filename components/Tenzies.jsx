import { useEffect, useState } from "react";
import Dice from "./Dice"
export default function Tenzies(){
    const [randomNumbers, setRandomNumbers]=useState([])
    const [diceElement, setDiceElements]=useState([])
    function generateRandomNumbers(){
        let rand = [];
        for (let i = 1; i <= 10; i++){
            rand.push(Math.ceil(Math.random()*6))
        }
        return rand;
    }
    useEffect(()=>{
        setRandomNumbers(generateRandomNumbers);
    }, [])
    const DiceElements = randomNumbers.map(
        (num, i)=><Dice key={i} value={num}/>)

    return (
        <>
            <div className="dice-wrapper">
                {DiceElements}
            </div>
            <button id='roll' 
                onClick={()=>setRandomNumbers(generateRandomNumbers)}
            >Roll</button>
        </>
        
    )
}