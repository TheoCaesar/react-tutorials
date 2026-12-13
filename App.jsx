import { useEffect, useRef, useState } from "react"
import { nanoid } from "nanoid";
import GuessWordTab from "./components/GuessWordTab"
import programLanguages from './language'
import Key from "./components/Key"
import language from "./language"
import Lingua from "./components/Lingua"
import getRandomWord from './diction'
export default function App(){
    const newGameBtn = useRef();
    const [word, setWord] = useState(()=>getRandomWord('hard'));
    const [langOptions, setLanguageOptions] = useState(collateLanguages)
    const [keys, setKeys] = useState(setupKeypad);
    const [randomWordArray, setRandomWordArray] = useState(null)
    const isGameOver= langOptions?.slice(0, -1).every(element => element.isLost) || randomWordArray?.every(element => element.isPredicted);
    const GuessWordMasked = randomWordArray?.map((element, i) =>  (
        <GuessWordTab 
            key={nanoid()} 
            value={element.charCode} 
            isVisible={element.isPredicted}
            isGameOver={isGameOver}
        />
    ));
    const Keyboard = keys.map(key => (
        <Key key={nanoid()} 
            charCode={key.charCode} 
            isClicked={key.isClicked}
            isCorrect= {key.isCorrect}
            handleClick={handleKeypress}
        />
    ))
    const ListedLanguages = langOptions.map((lang, i) => (
        <Lingua 
            key={nanoid()} 
            name={lang.name} 
            textColor={lang.textColor} 
            bgColor={lang.bgColor} 
            isLost={lang.isLost}
        />
    ))

    useEffect(()=>{
        setRandomWordArray(word.toUpperCase().split('').map(
            (letter, i, arr) => ({
                id: nanoid(),
                charCode: arr[i].charCodeAt(),
                isPredicted: false
            })
        ));        
        setLanguageOptions(collateLanguages);
        setKeys(setupKeypad)
    },[word])

    useEffect(()=> {
        newGameBtn.current?.scrollIntoView();
    }, [isGameOver])

    function setupKeypad() {
        const keys = [];
        for (let i = 65; i < 91; i++) {
            keys.push({
                charCode: i,
                isClicked: false,
                isCorrect: null,
                id: nanoid()
            })
        }
        return keys;
    }

    function collateLanguages() {
        return programLanguages.map(lang => ({...lang, isLost: false }))
    }

    function handleKeypress(key) {
        if(key.isClicked || langOptions.slice(0,-1).every(lang => lang.isLost))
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

    function resetGame(){
        setWord(()=>getRandomWord('hard'));
    }
    return (
        <main className="container">
            <div className="intro">
                <h1>assembly : endgame</h1>
                <p>Guess the word in under {langOptions.length} attempts to keep 
                    the programming world safe from Assembly!</p>
            </div>
            {isGameOver ? 
                <div className={((randomWordArray?.every(element => element.isPredicted)) ? 'success': 'failure') + ' toast'}>
                    <h3>{(randomWordArray?.every(element => element.isPredicted)) ? 'You win!' : 'Game over'}</h3>
                    <p>{(randomWordArray?.every(element => element.isPredicted)) ? 'Well done' : 'You lose! Better start learning Assembly😌'}</p>
                </div> : 
            null}
            <div className="langs">
                {ListedLanguages}                
            </div>
            <div className="masked-wrapper">
                {randomWordArray && GuessWordMasked}
            </div>
            <div className="keyboard">
                {Keyboard}
            </div>
            {isGameOver ? <button onClick={resetGame} ref={newGameBtn}>new game</button> : undefined}
        </main>
    );
}