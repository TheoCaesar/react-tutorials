import GOT from './../images/GoT.jpg'
import {useState} from 'react'
export default function Main() {
    const [meme, setMeme] = useState({
        imgUrl: GOT,
        topText: 'One does not simply - ',
        bottomText: 'Walk into Mordor ?'
    })

    function handleChange(event){
        const {name, value} = event.currentTarget;
        setMeme(prevMeme => ({...prevMeme, [name]: value}))
    }
    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                    />
                </label>
                <button>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imgUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
}