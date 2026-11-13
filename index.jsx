/**
 * challenge - create a custom "Page" component
 * 
 * it should return an ordered list with the 
 * reasons why you're excited to learn React
 * 
 */
import {createRoot} from 'react-dom/client';
import { Fragment } from 'react/jsx-runtime';

function Page(){
    return (
        <Fragment>
            <header className='title'>
                <img src='https://logos-world.net/wp-content/uploads/2023/08/React-Logo-500x281.png' width='50px' alt='logo'/>
                <h1>Reasons to learn React</h1>
            </header>
            <ul className='content'>
                <li>Exciting Opportunities</li>
                <li>Grand community</li>
                <li>Relatively easy to study & use</li>
            </ul>
            <footer>&copy; Nexanova development. All rights reserved</footer>
        </Fragment>
    )
}
createRoot(
        document.getElementById('root')
    ).render(
    <Page/>
)