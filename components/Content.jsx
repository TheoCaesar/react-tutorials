import TravelCard from "./TravelCard";
import fiji from "../images/fiji.jpg"
import opera from "../images/opera.jpg"
import geig from '../images/geirangerfjord.jpg'
export default function Content(){
    return (
        <div className="wrapper">
            <TravelCard
                country="japan"
                location=""
                img={{
                    src: fiji, 
                    alt: 'fiji-photo'
                }}
                name="mount fiji"
                openDate="27 May, 2021"
                closeDate="8 Jun, 2021"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Voluptates officiis laudantium omnis sed recusandae eligendi earum. 
                    Libero fugit, vel explicabo quam excepturi, dignissimos ratione cum 
                    exercitationem accusamus pariatur aliquam quaerat?"
            />
            <TravelCard
                country="australia"
                location=""
                img={{src: opera, alt: 'opera-photo'}}
                name="Opera House"
                openDate="27 May, 2021"
                closeDate="8 Jun, 2021"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Voluptates officiis laudantium omnis sed recusandae eligendi earum. 
                    Libero fugit, vel explicabo quam excepturi, dignissimos ratione cum 
                    exercitationem accusamus pariatur aliquam quaerat?"
            />
            <TravelCard
                country="norway"
                location=""
                img={{src: geig, alt: 'geirangerfjord-photo'}}
                name="Geirangerfjord"
                openDate="27 May, 2021"
                closeDate="8 Jun, 2021"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Voluptates officiis laudantium omnis sed recusandae eligendi earum. 
                    Libero fugit, vel explicabo quam excepturi, dignissimos ratione cum 
                    exercitationem accusamus pariatur aliquam quaerat?"
            />
        </div>
    )
}