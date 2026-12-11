import { useState } from "react"
import GuessWordTab from "./components/GuessWordTab"
import Key from "./components/Key"

export default function App(){
    const word = "refactor"
    const [keys, setKeys] = useState(setupKeypad);
    const [randomWordArray, setRandomWordArray] = useState(generateCharCodeArray)
    const GuessWordMasked = randomWordArray.map((element, i) =>  (
        <GuessWordTab 
            key={(i+1)*element.charCode} 
            value={element.charCode} 
            isVisible={element.isPredicted}
        />
    ));
    const Keyboard = keys.map(key => (
        <Key 
            key={key.id} 
            charCode={key.charCode} 
            isClicked={key.isClicked}
            isCorrect= {key.isCorrect}
            handleClick={handleKeypress}
        />
    ))
    
    function setupKeypad() {
        const keys = [];
        for (let i = 65; i < 91; i++) {
            keys.push({
                charCode: i,
                isClicked: false,
                isCorrect: null,
                id: Math.ceil(new Date().valueOf() * Math.random() * i)
            })
        }
        return keys;
    }

    function generateCharCodeArray(){
        return word.toUpperCase().split('').map(
            (letter, i, arr) => ({
                id: (i+1) * arr[i].charCodeAt(),
                charCode: arr[i].charCodeAt(),
                isPredicted: false
            })
        )
    }

    function handleKeypress(key) {
        console.log(key);
        if (randomWordArray.some(element => element.charCode === key.charCode)){
            console.log(String.fromCharCode(key.charCode) + ' is in ' + randomWordArray.map(el => String.fromCharCode(el.charCode)).join(''));
            setKeys(prevKeys => prevKeys.map(keyEl => (
                (keyEl.charCode == key.charCode) ? 
                {...keyEl, isClicked: !keyEl.isClicked, isCorrect: true} : 
                keyEl
            )));
            setRandomWordArray(prevValue => prevValue.map(item => (
                    (item.charCode == key.charCode) ? 
                    {...item, isPredicted: !item.isPredicted} :
                    item
                ))
            )
        } else {
            console.log(String.fromCharCode(key.charCode) + ' is not in ' + randomWordArray.map(el => String.fromCharCode(el.charCode)).join(''));
            setKeys(prevKeys => prevKeys.map(keyEl => (
                (keyEl.charCode == key.charCode) ? 
                {...keyEl, isClicked: !keyEl.isClicked, isCorrect: false} : 
                keyEl
            )))
        }
    }

    console.log(randomWordArray)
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
                {GuessWordMasked}
            </div>
            <div className="keyboard">
                {Keyboard}
            </div>
        </main>
    );
}