import { createElement } from "react";
import { createRoot } from "react-dom/client";

function BootstrapNavbar() {
    return (
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Navbar</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <a class="nav-link active" aria-current="page" href="#">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">Features</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">Pricing</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link disabled" aria-disabled="true">Disabled</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

function HelloComponent(){
    return <h1>hello form functional component</h1>
}

function imperativeHeader(){
    const h1 = document.createElement('h1');
    h1.textContent = 'Hello, Imperactive Coding (DOM)';
    h1.setAttribute('class', 'header');
    document.getElementById('root').appendChild(h1);
}
imperativeHeader()

createRoot(
    document.getElementById('root')
).render(
    createElement('h1', 
        {className: 'header'}, 
        'hello, Declarative Coding'
    )
)