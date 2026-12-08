import GOT from './../images/GoT.jpg'
import {useEffect, useState} from 'react'
export default function Main() {
    const [meme, setMeme] = useState({
        // imgUrl: 'http://i.imgflip.com/lbij.jpg',
        imgUrl: GOT,
        topText: 'One does not simply - ',
        bottomText: 'Walk into Mordor ?'
    })

    const [listMemes, setListMemes] = useState([]);
    const [randomMeme, setRandomMeme] = useState(null);
    useEffect(function (){
        console.log('effect ran')
        fetch('https://api.imgflip.com/get_memes')
            .then(response => response.json())
            .then(body => setListMemes(body.data.memes))
            // .then()
    }, [])
    function handleChange(event){
        const {name, value} = event.currentTarget;
        setMeme(prevMeme => ({...prevMeme, [name]: value}))
    }
    function getRandomMeme(){
        const randomInt = Math.floor(Math.random()*100);
        setRandomMeme(listMemes[randomInt])
        console.dir({randomInt, randomMeme, li: listMemes[randomInt]})
    }
    return (
        <main>
            <div className="form">
                <>
                    <label>Top Text
                        <input
                            type="text"
                            placeholder="O "
                            name="topText"
                            onChange={handleChange}
                            value={meme.topText}
                        />
                    </label>

                    <label>Bottom Text
                        <input
                            type="text"
                            placeholder="Walk into Mordor"
                            name="bottomText"
                            onChange={handleChange}
                            value={meme.bottomText}
                        />
                    </label>
                </>
                <button onClick={getRandomMeme}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={randomMeme ? randomMeme?.url : meme.imgUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}