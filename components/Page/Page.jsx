import Footer from './child-comps/Footer'
import HeaderTest from './child-comps/Header'
import {Listings} from './child-comps/Listings'
import { List } from './child-comps/Listings'
import { Test } from './child-comps/Listings'
export default function Page(){
    return (
        <>
            <HeaderTest/>
            <Listings/>
            <Footer/>
            <List/>
            <Test/>
        </>
    )
}