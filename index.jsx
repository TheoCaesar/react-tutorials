import { createElement } from "react";
import { createRoot } from "react-dom/client";

const header = createElement('h1',null, 'Logo');
const container = createElement('div', null, [
        header,
        createElement('ul', null ,
            createElement('li', null, 'home'),
            createElement('li', null, 'about'),
            createElement('li', null, 'contact us')
        )        
    ]
)



createRoot(
    document.getElementById('root')
).render([
    container, 
    <div>
        <h1>hello</h1>
        <ul>
            <li>first</li>
            <li>second</li>
            <li>last</li>
        </ul>
    </div>
])