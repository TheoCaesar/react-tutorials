export default function Welcome({userName}){
    return <section style={{
            color: 'white', 
            width: 'fit-content', 
            margin:'50px auto'
        }}>
        <h1>Welcome back, {userName} !</h1>
    </section>
}