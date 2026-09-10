import { NavLink } from "react-router-dom"
import { useEffect, useRef, useState } from "react"

import styles from "../Styles/Navbar.module.css"

import brandLogo from "../assets/Images/LogoVersion1.webp"
import menuLogo from "../assets/Images/LogoVersion2.webp"
import menuBtn from "../assets/Icons/menu Btn.svg"
import arrow from "../assets/Icons/nav arrow.svg"

function Navbar(){

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [programsOpen, setProgramsOpen] = useState(false);
    const [aboutOpen, setAboutOpen] = useState(false)
    const navRef = useRef(null)

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setProgramsOpen(false)
                setAboutOpen(false)
            }
        }

        document.addEventListener("pointerdown", handleOutsideClick)

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick)
        }
    }, [])

    const handleMenuClick = (e) => {
        if (e.target.tagName === "A"){
            setIsMenuOpen(false)
            setProgramsOpen(false)
            setAboutOpen(false)
        }
    }

    return(
        <>
        <header>
            <nav ref={navRef}>
                <NavLink to={"/"}><img src={menuLogo} className={styles["brand-logo"]} alt="Forge Athletics home"/></NavLink>
                <div className={styles.navLinks}>
                    <div className={styles.dropdown}>
                        <button
                            className={styles.dropdownTrigger}
                            onClick={() => {
                                setProgramsOpen(!programsOpen)
                                setAboutOpen(false)
                            }}
                            aria-expanded={programsOpen}
                            aria-haspopup="true"
                        >
                            <span className={styles.dropdownLabel}>Programs</span>
                            <img src={arrow} className={styles.dropdownArrow} alt="" loading="lazy"/>
                        </button>

                        <div className={`${styles.dropdownMenu} ${programsOpen ? styles.open : ""}`}>
                            <NavLink to="/program/open-gym" onClick={() => setProgramsOpen(false)}>
                                Open Gym
                            </NavLink>

                            <NavLink to="/program/personal-training" onClick={() => setProgramsOpen(false)}>
                                Personal Training
                            </NavLink>

                            <NavLink to="/program/group-classes" onClick={() => setProgramsOpen(false)}>
                                Group Classes
                            </NavLink>

                            <NavLink to="/program/nutrition-coaching" onClick={() => setProgramsOpen(false)}>
                                Nutrition Coaching
                            </NavLink>
                        </div>
                    </div>
                    <NavLink to={"/membership"}>Memberships</NavLink>
                    <NavLink to={"/schedule"}>Schedule</NavLink>
                    <div className={styles.dropdown}>
                        <button
                            className={styles.dropdownTrigger}
                            onClick={() => {
                                setAboutOpen(!aboutOpen)
                                setProgramsOpen(false)
                            }}
                            aria-expanded={aboutOpen}
                            aria-haspopup="true"
                        >
                            <span className={styles.dropdownLabel}>About</span>
                            <img src={arrow} className={styles.dropdownArrow} alt="" loading="lazy"/>
                        </button>

                        <div className={`${styles.dropdownMenu} ${aboutOpen ? styles.open : ""}`}>
                            <NavLink to="/ourStory" onClick={() => setAboutOpen(false)}>
                                Our Story
                            </NavLink>

                            <NavLink to="/ourTeam" onClick={() => setAboutOpen(false)}>
                                Our Team
                            </NavLink>
                        </div>
                    </div>
                    <NavLink to={"/contact/question"}>Contact Us</NavLink>
                </div>
                <NavLink to={"/contact/membership"} className={styles["CTA-btn"]}>Sign Up</NavLink>
                <button className={styles["menu-btn"]} onClick={() => setIsMenuOpen(true)}>☰</button>

                <div className={`${styles["mobile-menu"]} ${isMenuOpen ? styles.open : ""}`}  onClick={handleMenuClick}>
                    <div>
                        <NavLink to={"/"} onClick={() => setIsMenuOpen(false)}><img src={brandLogo} alt="Forge Athletics home"/></NavLink>
                        <button className={styles["menu-btn"]} onClick={() => setIsMenuOpen(false)}>✕</button>
                    </div>
                    <div className={styles.mobilePrograms}>
                        <button
                            className={styles.mobileProgramsTrigger}
                            onClick={() => setProgramsOpen(!programsOpen)}
                            aria-expanded={programsOpen}
                            aria-haspopup="true"
                        >
                            <span>Programs</span>
                            <img src={arrow} className={styles.mobileProgramsArrow} alt="" loading="lazy"/>
                        </button>
                        <div className={`${styles.mobileProgramsMenu} ${programsOpen ? styles.open : ""}`}>
                            <NavLink to="/program/open-gym">Open Gym</NavLink>
                            <NavLink to="/program/personal-training">Personal Training</NavLink>
                            <NavLink to="/program/group-classes">Group Classes</NavLink>
                            <NavLink to="/program/nutrition-coaching">Nutrition Coaching</NavLink>
                        </div>
                    </div>
                    <NavLink to="/ourStory">Our Story</NavLink>
                    <NavLink to="/ourTeam">Our Team</NavLink>
                    <NavLink to="/membership">Membership</NavLink>
                    <NavLink to="/schedule">Schedule</NavLink>
                    <NavLink to="/contact/question">Contact</NavLink>
                    <NavLink to="/contact/membership" className={styles["CTA-btn"]}>Sign Up</NavLink>
                </div>
            </nav>
        </header>
        </>
    )

}

export default Navbar