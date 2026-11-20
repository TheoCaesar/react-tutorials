export default function SignupForm(){

    function handleSubmit($event){
        $event.preventDefault();
        const email = new FormData($event.currentTarget).get('email')
        const password = new FormData($event.currentTarget).get('password')
        // submit to backend
        console.log(email,password)
        $event.currentTarget.reset() //clear form 
    }

    function handleAction(data){
        const email  = data.get('email');
        const password  = data.get('password')
        console.dir({password, email});
    }

    return (
        <div className="container sign-up">
            <div className="wrapper">
                {/* <form method="POST" onSubmit={handleSubmit}> */}
                <form method="POST" action={handleAction}>
                    <label htmlFor="">Email</label>
                    <input type="email" name='email' id='email' 
                        placeholder="jondoe@gmail.com" />

                    <br />

                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" />

                    <br />
                    <button>Submit</button>
                </form>
            </div>
        </div>
    )
}