import { useState } from "react";

export default function Favourites (){
    const [myFavs, setMyFavs] = useState([]);
    const coupleFavs = ['indomie 🍜', 'spaghetti jollof 🍝',
         'pizza 🍕','cats 🐈', 'running 🏃‍♂️', 'driving 🚗', 'motorbikes 🏍️']
    const faveElements = myFavs.map((item, i) => <p key={i}>{item}</p>)

    function handleAdd($event){
        $event.preventDefault();
        const item = new FormData($event.currentTarget).get('item');
        console.log(item, myFavs, $event)
        if (item) {
            setMyFavs(((prevFavs)=>{
                return [...prevFavs, item]
            }));
            // reset form input field
            $event.target[0].value=''
        }

    }

    function handleShuffle(){
        const filteredItems = coupleFavs.filter(item => !myFavs.includes(item))
        if (filteredItems.length){
            setMyFavs((prevValue)=>[...prevValue, filteredItems[0]]);
            coupleFavs = coupleFavs.slice(1)
        }

        console.log(filteredItems)
    }
    return (
        <div className='container favourites'>
            <form action="post" onSubmit={handleAdd}>
                <input name='item' type="text" placeholder="add a favourite item"/>
                <button className="action-btn"> add Item</button>
                <p className="action-btn" onClick={handleShuffle}> 🔀</p>
            </form>
            <div>
                {faveElements}
            </div>
        </div>
    )
}