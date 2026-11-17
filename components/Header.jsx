import icon from './../images/chef-claude-icon.png'
function Header() {
    return (
        <header>
            <div className="img-container">
                <img src={icon} alt="icon" />
            </div>
            <div className="brand-name">
                <p>chef claude</p>
            </div>

        </header>
    )
}
export default Header;