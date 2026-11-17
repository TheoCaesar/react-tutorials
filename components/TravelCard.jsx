export default function TravelCard(props){
    const {
        country, location, name, 
        openDate, closeDate, description, img }= props
    return (
        <article className="card">
            <div className="image">
                <img src={img.src}  alt={img.alt}/>
            </div>
            <div className="info">
                <div className="intro">
                    <p className="location"> 
                        <span className="country">📍{country}</span> 
                        <a href={location} className="link"><small>View on Google Maps</small></a>
                    </p>
                    <h1>{name}</h1>
                </div>
                <div className="about">
                    <p className="date">{openDate} - {closeDate} </p>
                    <p className='description'>{description}  </p>
                </div>
            </div>
        </article>
    )
}