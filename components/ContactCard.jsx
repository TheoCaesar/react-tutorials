import { useState } from 'react'
import profilePhoto from './../images/def-profile.avif'
import teri from './../images/teri.png'
import emptyStar from './../images/empty-star.png'
import filledStar from './../images/filled-star.png'

export default function ContactCard() {
    const validContact = {
        profilePhoto: teri,
        isFavourite: undefined,
        // isFavourite: true,
        name: 'Teri Knowles',
        phone: '+1 (902) 392 210 438',
        mailAddress: 'teri_knowles02@microsoft.com.uk'
    }
    const [contact, setContact] = useState({})
    
    function handleAdd(){setContact(validContact)}
    function handleClear(){setContact({})}

    function handleFavourite(){
        console.log('handle fave...')
        if (contact.name){
            setContact( (prevDetail) => (
                {...prevDetail, 
                    isFavourite: !prevDetail.isFavourite}
            ))
        }
    }

    return (
        <div className="container contact-card">
            <div className="wrapper">
                <p className="actions" 
                    onClick={contact.name ? handleClear : handleAdd}>
                    { contact.name ? ' x clear' :  '+ add '}
                </p>
                <div className="img-container">
                    <img src={contact.profilePhoto ?? profilePhoto} 
                        alt="rating-favourtite" />
                </div>
                <div className="contents">
                    <FavIcon isFavourite={contact.isFavourite} handleClick={handleFavourite}/>
                    <p className="name">{contact.name ?? 'John Doe'}</p>
                    <p className="phone">{contact.phone ?? '+1 (902) 392 210 438'}</p>
                    <div className="email">
                        {contact.mailAddress ?? 'janedoe92@example.com'}
                    </div>
                </div>
            </div>
        </div>
    )
}

function FavIcon({isFavourite, handleClick}){
    return <div className="img-container">
        <img 
            onClick={handleClick}   
            src={isFavourite ? filledStar : emptyStar}  
            alt={(isFavourite ? 'filled' : 'empty') + " star icon" }
            aria-pressed = {'favourite: ' + isFavourite}
            aria-label={(isFavourite ? 'Remove from': 'Add to') + ' favourites'} 
        />
    </div>
}