import { createElement } from "react";
import { createRoot } from "react-dom/client";

const header = createElement('h1',null, 'hello from createElement')
createRoot(
    document.getElementById('root')
).render(header)
console.log(header)