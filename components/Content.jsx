import TravelCard from "./TravelCard";
import data from './travel-data';
export default function Content(){
    const travelCards = data.map(site => {
        return (
            <TravelCard 
                key={site.id}
                site={site}
            />
        )
    });
    return (
        <div className="wrapper">
            {travelCards}           
        </div>
    )
}