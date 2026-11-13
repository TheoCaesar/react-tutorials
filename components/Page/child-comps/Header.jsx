export default function Header(){ //default export A
    return (
        <header className='title'>
            <img className='logo' src='https://logos-world.net/wp-content/uploads/2023/08/React-Logo-500x281.png' alt='logo'/>
            {/* <h1>Reasons to learn React</h1> */}
            <nav>
                <ul className='menu'>
                    <li className='menu-item'>Pricing</li>
                    <li className='menu-item'>About</li>
                    <li className='menu-item'>Contact</li>
                </ul>
            </nav>
        </header>
    )
}