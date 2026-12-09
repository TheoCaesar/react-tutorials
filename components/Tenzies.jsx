import { useEffect, useState } from "react";
import Dice from "./Dice"
export default function Tenzies(){
    const [randomDices, setRandomDices]=useState([])
    const [diceElement, setDiceElements]=useState([])
    function generateRandomDices(){
        let rand = [];
        for (let i = 1; i <= 10; i++)
            rand.push({value:Math.ceil(Math.random()*6), isHeld:false})
        return rand;
    }
    useEffect(()=>{
        setRandomDices(generateRandomDices);
    }, [])
    const DiceElements = randomDices.map(
        (dice, i)=> <Dice key={i} value={dice.value} isHeld={dice.isHeld} />)

    return (
        <>
            <div className="dice-wrapper">
                {DiceElements}
            </div>
            <button id='roll' 
                onClick={()=>setRandomDices(generateRandomDices)}
            >Roll</button>
        </>
        
    )
}