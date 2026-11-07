import { createRoot } from 'react-dom/client';

function Logo() {
    return (
        <img src='https://logos-world.net/wp-content/uploads/2023/08/React-Logo-500x281.png' alt='logo'/>
    )
}
function Title() {
    return (
        <div className='title'>
            <Logo/>
            <h3>ReactFacts</h3>
        </div>
    )
}
function Content(){
    return ( 
        <div className='content'>
            <h1>Fun facts about React</h1>
            <ul>
                <li>Was first released in 2013</li>
                <li>was originally created by Jordan Walke</li>
                <li>Has well over 100K stars on GitHub  </li>
                <li>Is maintained by Meta</li>
                <li>Powers thousands of enterprise apps, including mobile apps</li>
            </ul>
        </div>
    )
}
createRoot(document.getElementById('root')).render(
    <section className='card'>
        <Title/>
        <Content/>
    </section>
)