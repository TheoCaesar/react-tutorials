import { useEffect, useRef, useState } from "react";
import Dice from "./Dice"
// import ReactConfetti from "react-confetti";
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
    
    const gameWon = (randomDices.every((dice, i ,arr) => dice.isHeld === true 
    && dice.value === arr[0].value ) )
    
    function rollDice(event){
        if (gameWon)
            console.log(newGame.current);
        if (event.currentTarget.innerText.toLowerCase()=='roll'){
            setRandomDices(prevDices => prevDices.map(dice => {
                    return dice.isHeld ? 
                        dice : 
                        {
                            ...dice, 
                            value: Math.ceil(Math.random()*6)
                        }
                })
            )
        } else{
            setRandomDices(generateRandomDices)
        }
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

    const newGame = useRef(null);
    useEffect(()=>{
        if (newGame.current !== null)
            newGame.current.focus();
    },[gameWon])
        
    return (
        <> 
            <>
                {/* {gameWon ? <Confetti/> : null } */}
                <h1 style={{fontSize: '3.5em'}}>Tenzies</h1>
                <p style={{fontSize: '1.5em'}}>
                    Roll until all dice are the same. 
                    Click each die to freeze it at its 
                    current value between rolls.
                </p>
                <div className="dice-wrapper">
                    {DiceElements}
                </div>
            </>
            <button id='roll' 
                className={gameWon ? 'focus' : undefined}
                onClick={rollDice} ref={newGame}
            >{gameWon ? 'New Game' : 'Roll'}</button>
            {/* current: {newGame.current} */}
        </>        
    )
}