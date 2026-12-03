import AddMinus from "./components/AddMinus";
import ContactCard from "./components/ContactCard";
import Favourites from "./components/Favourites";
import SignupForm from "./components/SignupForm";
import YesNo from "./components/YesNo";
import Messages from "./components/Messages";
import Navbar from "./components/PassingProps/siblings/Header";
import Welcome from "./components/PassingProps/siblings/Welcome";
import { useState } from "react";
import Soundpad from "./components/sound-pads/Soundpad";
export default function App(){
    const [name, setName] = useState("Joeboy");

   return (
        <>
            <Soundpad/>
            <>
                {/* <Navbar userName={name}/>
                <Welcome userName={name}/> */}
                {/* <YesNo/> */}
                {/* <AddMinus/> */}
                {/* <Favourites/> */}
                {/* <ContactCard/> */}
                {/* <SignupForm/> */}
                {/* <Messages/> */}
            </>
        </>
    )
}