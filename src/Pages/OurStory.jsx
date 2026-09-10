import { Link } from "react-router-dom"

import styles from "../Styles/OurStory.module.css"
import hero from "../assets/Images/story hero.webp"
import origin from "../assets/Images/trial Pic.webp"

import members from "../assets/Icons/members.svg"
import building from "../assets/Icons/building.svg"
import trainer from "../assets/Icons/trainer.svg"
import calender from "../assets/Icons/calendar2.svg"

import FinalCTA from "../Components/FinalCTA"

function OurStory(){


    return(
        <>
        <section className={styles.hero}>
            <img src={hero} alt="Forge Athletics training space"/>
            <div className={styles.heroContent}>
                <h3>OUR STORY</h3>
                <h1>Built to Make You Better.</h1>
                <p>Forge was created around a simple idea: give people a place where hard work, good coaching, and consistency can turn into real progress."</p>
            </div>
        </section>

        <section className={styles.origin}>
            <img src={origin} alt="Athlete training at Forge Athletics" loading="lazy" />
            <div className={styles.originContent}>
                <h3>THE BEGINNING</h3>
                <h2 className={styles.sectionTitle}>a better way to train</h2>
                <p>- Forge started with a simple idea: create a training environment where great equipment, expert coaching, and a strong community come together.</p>
                <p>- What began as a small space for people who were serious about training grew into a place designed for anyone committed to becoming stronger, healthier, and more capable.</p>
            </div>
        </section>

        <section className={styles.present}>
            <h3>FORGE TODAY</h3>
            <h2 className={styles.sectionTitle}>Forge Has Grown.</h2>
            <p>Today, Forge brings training, coaching, and community together under one roof—giving members everything they need to keep moving forward.</p>
            <div className={styles.presentStats}>
                <div className={styles.presentStat}>
                    <img src={building} alt="" loading="lazy" />
                    <span>5,000+ SQ FT SPACE</span>
                </div>
                <div className={styles.presentStat}>
                    <img src={trainer} alt="" loading="lazy" />
                    <span>20+ COACHES & TRAINERS</span>
                </div>
                <div className={styles.presentStat}>
                    <img src={members} alt="" loading="lazy" />
                    <span>500+ ACTIVE MEMBERS</span>
                </div>
                <div className={styles.presentStat}>
                    <img src={calender} alt="" loading="lazy" />
                    <span>7 DAYS A WEEK</span>
                </div>
            </div>
        </section>

        <FinalCTA>
            <Link to="/membership">Join Forge</Link>
        </FinalCTA>
        </>
    )
}

export default OurStory