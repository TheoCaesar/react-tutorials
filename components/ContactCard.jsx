import { useState } from 'react'
import profilePhoto from './../images/def-profile.avif'
import teri from './../images/teri.png'
import emptyStar from './../images/empty-star.png'
import filledStar from './../images/filled-star.png'

export default function ContactCard() {
    const validContact = {
        profilePhoto: teri,
        isFavourite: undefined,
        name: 'Teri Knowles',
        phone: '+1 (902) 392 210 438',
        mailAddress: 'teri_knowles02@microsoft.com.uk'
    }
    const [contact, setContact] = useState({})

    function handleFavourite(){
        if (contact.name){
            setContact( (prevDetail) => (
                {...prevDetail, 
                    isFavourite: !prevDetail.isFavourite}
            ))
        }
    }

    function handleAdd(){
        setContact(validContact)
    }

    function handleClear(){
        setContact({})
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
                    <div className="img-container">
                        <img 
                            onClick={handleFavourite}   src={contact.isFavourite ? 
                            filledStar : emptyStar}    alt={(contact.isFavourite ? 'filled' : 'empty') + " star icon" }
                            aria-pressed = {'favourite: ' + contact.isFavourite}
                            aria-label={(contact.isFavourite ? 'Remove from': 'Add to') + ' favourites'} 
                        />
                    </div>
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