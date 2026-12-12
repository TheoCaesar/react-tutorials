import { useState } from "react"
import GuessWordTab from "./components/GuessWordTab"
import programLanguages from './language'
import Key from "./components/Key"
import language from "./language"
import Lingua from "./components/Lingua"
import getRandomWord from './diction'
export default function App(){
    const word = getRandomWord('easy');
    const [langOptions, setLanguageOptions] = useState(collateLanguages)
    const [keys, setKeys] = useState(setupKeypad);
    const [randomWordArray, setRandomWordArray] = useState(generateCharCodeArray)
    const isGameOver= langOptions.slice(0, -1).every(element => element.isLost);
    const GuessWordMasked = randomWordArray.map((element, i) =>  (
        <GuessWordTab 
            key={(i+1)*element.charCode} 
            value={element.charCode} 
            isVisible={element.isPredicted}
            isGameOver={isGameOver}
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
    const ListedLanguages = langOptions.map((lang, i) => (
        <Lingua 
            key={i} 
            name={lang.name} 
            textColor={lang.textColor} 
            bgColor={lang.bgColor} 
            isLost={lang.isLost}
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

    function collateLanguages() {
        return programLanguages.slice(3).map(lang => ({...lang, isLost: false }))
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
    // console.log(langOptions)
    function handleKeypress(key) {
        // console.log(key);
        if(key.isClicked)
            return 
        if (randomWordArray.some(element => element.charCode === key.charCode)){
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
            setKeys(prevKeys => prevKeys.map(keyEl => (
                (keyEl.charCode == key.charCode) ? 
                {...keyEl, isClicked: !keyEl.isClicked, isCorrect: false} : 
                keyEl
            )))
            setLanguageOptions(prevLangs => prevLangs.map((lang, i , arr) => {
                    const lastLostLangIndex = arr.findLastIndex(lostLang => lostLang.isLost == true);
                    const latestLostLangIndex = lastLostLangIndex + 1;
                    
                    return (i == latestLostLangIndex) ? {...lang, isLost: true} : lang;
                }
            ));

            if (isGameOver){
                setRandomWordArray(prevLetters => prevLetters.map(
                    letter => ({...letter, isGameOver: true})))
            }
        }
    }

    return (
        <main className="container">
            <div className="intro">
                <h1>assembly : endgame</h1>
                <p>Guess the word in under {langOptions.length} attempts to keep 
                    the programming world safe from Assembly!</p>
            </div>
            <div className="langs">
                {ListedLanguages}                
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