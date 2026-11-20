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
        const userInput = {...Object.fromEntries(data), 
            tools: data.getAll('tools')}
        console.dir(userInput);
    }

    return (
        <div className="container sign-up">
            <div className="wrapper">
                {/* <form method="POST" onSubmit={handleSubmit}> */}
                <form action={handleAction}>
                    <label htmlFor="">Email</label>
                    <input type="email" name='email' id='email' 
                        placeholder="jondoe@gmail.com" 
                        defaultValue={"jacksparrow@piratesbay.com"}/>
                    <br />
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" 
                        defaultValue={"Santaqwerty123"}/>                    
                    <br />
                    <label htmlFor="bio">Bio</label>
                    <textarea name="bio" id="bio" rows={5} ></textarea>
                    <br />
                    <fieldset>
                        <legend>Gender</legend>
                        <label>
                            <input type="radio" name="gender" defaultChecked={true} value='male' />
                            Male
                        </label>
                        <label>
                            <input type="radio" name="gender" value='female'/>
                            Female
                        </label>
                    </fieldset>
                    
                    <br />

                    <fieldset>
                        <legend>Frontend Experience</legend>
                        <label>
                            <input type="checkbox" defaultChecked={true} name="tools" value="react" />
                            React
                        </label>
                        <label>
                            <input type="checkbox" name="tools" value="nextjs" />
                            NextJS
                        </label>
                        <label>
                            <input type="checkbox" name="tools" value="angular" />
                            Angular
                        </label>                        
                        <label>
                            <input type="checkbox" name="tools" value="vuejs" />
                            VueJS
                        </label>
                    </fieldset>
                    
                    <br />

                    <label htmlFor="role">Role</label>
                    <select name="role" id="role" required defaultValue=''>
                        <option value="">--Select a role--</option>
                        <option value="frontend">Frontend Development</option>
                        <option value="backend">Backend Development</option>
                        <option value="ui/ux">UI/UX Designer</option>
                        <option value="architect">Solutions Architect</option>
                    </select>
                    <br />
                    <button>Submit</button>
                </form>
            </div>
        </div>
    )
}