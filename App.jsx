import { useState } from "react"
import GuessWordTab from "./components/GuessWordTab"
import Key from "./components/Key"

export default function App(){
    const [keys, setKeys] = useState(setupKeypad);
    const word = "refactor"
    const guessWordMasked = word.split('').map((letter, i , arr) => <GuessWordTab key={i} value={letter}/>);
    const Keyboard = keys.map(key => <Key key={key.id} charCode={key.charCode} isClicked={key.isClicked}/>)
    function setupKeypad() {
        const keys = [];
        for (let i = 65; i < 91; i++) {
            keys.push({
                charCode: i,
                isClicked: false,
                id: Math.ceil(new Date().valueOf() * Math.random() * i)
            })
        }
        return keys;
    }
    return (
        <main className="container">
            <div className="intro">
                <h1>assembly : endgame</h1>
                <p>Guess the word in under 8 attempts to keep 
                    the programming world safe from Assembly!</p>
            </div>
            <div className="langs">
                <p style={{backgroundColor: 'orange'}}>HTML</p>
                <p style={{backgroundColor: 'rgb(30, 134, 253)'}}>CSS</p>
                <p className='yellow-bg'>Javascript</p>   
                <p style={{backgroundColor: 'aqua', color: 'black'}}>React</p>
                <p style={{backgroundColor: 'rgb(44, 165, 246)'}}>Typescript</p>
                <p style={{backgroundColor: 'rgb(12, 188, 12)'}}>Node.js</p>
                <p className='yellow-bg'>Python</p>
                <p style={{backgroundColor: 'red'}}>Ruby</p>
                <p style={{backgroundColor: 'rgb(80, 80, 247)'}}>Assembly</p>
            </div>
            <div className="masked-wrapper">
                {guessWordMasked}
            </div>
            <div className="keyboard">
                {Keyboard}
            </div>
        </main>
    );
}