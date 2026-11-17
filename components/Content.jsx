import TravelCard from "./TravelCard";
import data from './travel-data';
export default function Content(){
    const travelCards = data.map(site => {
        return (
            <TravelCard 
                key={site.id}
                country={site.country}
                location={site.location}
                img={site.img}
                name={site.name}
                openDate={site.openDate}
                closeDate={site.closeDate}
                description={site.description}
            />
        )
    });
    return (
        <div className="wrapper">
            {travelCards}           
        </div>
    )
}