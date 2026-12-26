import { useContext } from "react";
import themeContext from '../myContext'

export const About = () => {
    const theme = useContext(themeContext)
    return <>
        <div className="about-us">
            <h1>About Our Provision Store</h1>
            <p>We are your neighbourhood provision store, offering fresh, quality groceries and daily essentials at fair prices. From rice, pulses, flour and spices to cooking oils, snacks, beverages and household items, everything you need for your home is under one roof.</p>
            <p>We source our products from trusted suppliers and keep our shelves stocked every day, so you always find what you need. Our friendly staff are happy to help, and we offer home delivery for orders nearby.</p>
            <p>Thank you for choosing us for your everyday needs. Your satisfaction is our priority!</p>
        </div>
    </>
}
