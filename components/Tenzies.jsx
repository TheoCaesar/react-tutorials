import { useEffect, useState } from "react";
import Dice from "./Dice"
export default function Tenzies(){
    const [randomDices, setRandomDices]=useState(generateRandomDices)
    const [diceElement, setDiceElements]=useState([])
    function generateRandomDices(){
        let rand = [];
        for (let i = 1; i <= 10; i++)
            rand.push({
                value:Math.ceil(Math.random()*6), 
                isHeld:false,
                id: Math.ceil(new Date().valueOf() * Math.random())
            })
        return rand;
    }

    function handleDiceSelect(id){
        setRandomDices(prevDices => prevDices.map(dice => {
            return dice.id === id ? 
                {...dice, isHeld: !dice.isHeld} : dice
        }))
    }

    function rollDice(){
        setRandomDices(prevDices => prevDices.map(dice => {
                return dice.isHeld ? 
                    dice : 
                    {
                        ...dice, 
                        value: Math.ceil(Math.random()*6)
                    }
            })
        )
    }

    const DiceElements = randomDices.map(
        (dice, i)=> {
            return <Dice key={dice.id} 
                id={dice.id} 
                value={dice.value} 
                isHeld={dice.isHeld} 
                handleClick={handleDiceSelect}/>
            }
    )
        
    return (
        <>
            <div className="dice-wrapper">
                {DiceElements}
            </div>
            <button id='roll' 
                onClick={rollDice}
            >Roll</button>
        </>
        
    )
}