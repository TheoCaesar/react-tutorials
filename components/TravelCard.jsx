export default function TravelCard(){
    return (
        <article className="card">
            <div className="image">
                <img src="../images/fiji.jpg" alt="site-image" />
            </div>
            <div className="info">
                <div className="intro">
                    <p className="location"> 
                        <span className="country">📍japan</span> 
                        <small className="link">View on Google Maps</small>
                    </p>
                    <h1>mount fiji</h1>
                </div>
                <div className="about">
                    <p className="date">27 May, 2021 - 8 Jun, 2021</p>
                    <p className='description'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Voluptates officiis laudantium omnis sed recusandae eligendi earum. 
                        Libero fugit, vel explicabo quam excepturi, dignissimos ratione cum 
                        exercitationem accusamus pariatur aliquam quaerat?
                    </p>
                </div>
            </div>
        </article>
    )
}