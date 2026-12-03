export default function Navbar({userName}){
    return (
        <nav style={{
                backgroundColor: "blue", 
                padding: "15px", 
                fontSize: '30px'
            }}>
            <p style={{textAlign: 'right', fontWeight: 'bold' }}>{userName}</p>
        </nav>
    )
}