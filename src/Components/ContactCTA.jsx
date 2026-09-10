import { NavLink } from "react-router-dom"

import styles from "../Styles/ContactCTA.module.css"

import Map from "../assets/Images/Map Location.webp"
import emailIcon from "../assets/Icons/Email.svg"
import phoneIcon from "../assets/Icons/Phone.svg"
import locationIcon from "../assets/Icons/Location.svg"

function ContactCTA({ children}){

    return(
        <>
        <section className={styles.contactCTA}>
            <img src={Map} className={styles.contactCTAMap} alt="Map showing Forge Athletics in Austin, Texas" loading="lazy"/>
            <div className={styles.contactCTAContent}>
                <h2 className={styles.heading}>Wanna Learn More ? Contact Us</h2>
                <h3 className={styles.subheading}>Visit Forge Athletics and see why our members keep coming back.</h3>
                {children}
                <div className={styles.Info}>
                    <div className={styles.gymContact}>
                        <div>
                            <img src={emailIcon} alt="" loading="lazy" />
                            <span>hello@forgeathletics.com</span>
                        </div>
                        <div>
                            <img src={phoneIcon} alt="" loading="lazy" />
                            <span>(512) 555-0184</span>
                        </div>
                        <div>
                            <img src={locationIcon} alt="" loading="lazy" />
                            <span>                                
                                <strong>Austin, Texas, USA</strong>
                                <p>1420 South Congress Avenue,78704</p>
                            </span>
                        </div>
                    </div>
                    <div className={styles.gymHours}>
                        <h4>GYM HOURS</h4>
                        <span><p>Mon - Fri</p><p>5:00 AM - 10:00 PM</p></span>
                        <span><p>Saturday</p><p>7:00 AM - 8:00 PM</p></span>
                        <span><p>Sunday</p><p>8:00 AM - 6:00 PM</p></span>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}

export default ContactCTA