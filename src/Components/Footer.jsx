import { Link }from "react-router-dom"

import styles from "../Styles/Footer.module.css"

import FooterLogo from "../assets/Images/LogoVersion1.webp"
import facebookIcon from "../assets/Icons/Facebook.svg"
import instagramIcon from "../assets/Icons/Instagram.svg"
import tiktokIcon from "../assets/Icons/Tiktok.svg"

function Footer(){

    return(
        <footer>
            <div className={styles.footerInfo}>
                <div className={styles.footerSocials}>
                    <Link className={styles.footerLogo} to={"/"}>
                        <img  src={FooterLogo} alt="Forge Athletics" loading="lazy"/>
                    </Link>
                    <div className={styles.footerSocialsIcons}>
                        <Link>
                            <img src={facebookIcon} alt="Facebook account" loading="lazy"/>
                        </Link>
                        <Link>
                            <img src={instagramIcon} alt="Instagram account" loading="lazy"/>
                        </Link>
                        <Link>
                            <img src={tiktokIcon} alt="TikTok account" loading="lazy"/>
                        </Link>
                    </div>
                </div>
                <div className={styles.footerLocation}>
                    <h3>LOCATION</h3>
                    <h4>Austin, Texas</h4>
                    <p>1420 South Congress Avenue, Texas 78704, United States</p>
                    <p>(512) 555-0184</p>
                </div>
                <div className={styles.footerPrograms}>
                    <h3>PROGRAMS</h3>
                    <Link to={"/program/personal-training"}>Personal Training</Link>
                    <Link to={"/program/open-gym"}>Open Gym</Link>
                    <Link to={"/program/group-classes"}>Group Classes</Link>
                    <Link to={"/program/nutrition-coaching"}>Nutrition Coaching</Link>
                </div>
                <div className={styles.footerLinks}>
                    <h3>QUICK LINKS</h3>
                    <Link to={"/contact/drop-in"}>Drop In</Link>
                    <Link to={"schedule"}>Schedule</Link>
                    <Link to={"OurStory"}>Our Story</Link>
                    <Link to={"OurTeam"}>Our Team</Link>
                    <Link to={"/membership"}>Memberships</Link>
                    <Link to={"/contact/trial"}>Free Trial</Link>
                </div>
            </div>
            <div className={styles.footerRights}>
                <p>© 2026 Forge Athletics. All rights reserved.</p>
                <p>Privacy Policy   Terms of Service</p>
            </div>
        </footer>
    )

} 

export default Footer
