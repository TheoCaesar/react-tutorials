import Dice from "./Dice"
export default function Tenzies(){
    let DiceElements = [];
    for (let i = 1; i <= 10; i++){
        const random = Math.floor(Math.random()*6)
        DiceElements.push(<Dice key={i} value={random}/>)
    }
    console.log(DiceElements)
    return (
        <div className="dice-wrapper">
            {DiceElements}
        </div>
    )
}