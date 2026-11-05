import {createRoot} from 'react-dom/client'

createRoot(
    document.querySelector('#root')
).render(
    <div>
        <h1>Favourite food</h1>
        <ul>
            <li>Waakye</li>
            <li>Kenkey</li>
            <li>Jollof</li>
        </ul>
    </div>
)