import { Link } from "react-router-dom"
import FinalCTA from "../Components/FinalCTA"
import styles from "../Styles/OurTeam.module.css"
import hero from "../assets/Images/Team hero.webp"

import trainer1 from "../assets/Images/trainers/trainer1.webp"
import trainer2 from "../assets/Images/trainers/trainer2.webp"
import trainer3 from "../assets/Images/trainers/trainer3.webp"
import trainer4 from "../assets/Images/trainers/trainer4.webp"

function OurTeam(){

    return(
    <>
        <section className={styles.hero}>
            <img src={hero} alt="Forge Athletics coaches"/>
            <div className={styles.heroContent}>
                <h3>OUR TEAM</h3>
                <h1>Meet the People Behind Forge</h1>
                <p>Our coaches bring experience, knowledge, and a genuine passion for helping people train with purpose and make lasting progress.</p>
            </div>
        </section>

        <section className={styles.team}>
            <div className={styles.teamContent}>
                <h3>THE TEAM</h3>
                <h2 className={styles.sectionTitle}>People Who Know How to Get You There</h2>
                <p>Our coaches bring different backgrounds and specialties to the floor, but they share the same goal: helping every member train smarter and keep progressing.</p>
            </div>
            <div className={styles.teamGrid}>
                <div className={styles.trainerCard}>
                    <img src={trainer1} alt="Alex Morgan, head coach at Forge Athletics" loading="lazy" />
                    <p className={styles.trainerName}>Alex Morgan</p>
                    <p className={styles.trainerRole}>Head Coach/Str Specialist</p>
                    <p className={styles.trainerSpec}>Alex focuses on strength development and performance, helping members build a strong foundation and train with purpose.</p>
                </div>
                <div className={styles.trainerCard}>
                    <img src={trainer2} alt="Marcus Reed, performance coach at Forge Athletics" loading="lazy" />
                    <p className={styles.trainerName}>Marcus Reed</p>
                    <p className={styles.trainerRole}>Performance Coach</p>
                    <p className={styles.trainerSpec}>Marcus works with members on conditioning, functional training, and performance, helping them move better and push their limits.</p>
                </div>
                <div className={styles.trainerCard}>
                    <img src={trainer3} alt="Daniel Brooks, nutrition coach at Forge Athletics" loading="lazy" />
                    <p className={styles.trainerName}>Daniel Brooks</p>
                    <p className={styles.trainerRole}>Nutrition Coach</p>
                    <p className={styles.trainerSpec}>Daniel helps members develop practical nutrition habits that support their training, recovery, and long-term progress.</p>
                </div>
                <div className={styles.trainerCard}>
                    <img src={trainer4} alt="Sarah Carter, personal trainer at Forge Athletics" loading="lazy" />
                    <p className={styles.trainerName}>Sarah Carter</p>
                    <p className={styles.trainerRole}>Personal Trainer</p>
                    <p className={styles.trainerSpec}>Sarah specializes in personalized training, helping members build confidence, improve technique, and stay consistent with their goals.</p>
                </div>
            </div>
        </section>

        <section className={styles.approach}>
            <h3>OUR TEAM</h3>
            <h2 className={styles.sectionTitle}>Meet the People Behind Forge</h2>
            <p>Our coaches bring experience, knowledge, and a genuine passion for helping people train with purpose and make lasting progress.</p>
            <div className={styles.approachContainer}>
                <div className={styles.approachItem}>
                    <h4>01 LISTEN</h4>
                    <p>We understand where you're starting and what you're working toward.</p>
                </div>
                <div className={styles.approachItem}>
                    <h4>02 ADAPT</h4>
                    <p>Your training evolves as you improve, so your plan evolves with you.</p>
                </div>
                <div className={styles.approachItem}>
                    <h4>03 PROGRESS</h4>
                    <p>We focus on sustainable progress you can actually maintain.</p>
                </div>
            </div>
        </section>

        <FinalCTA>
            <Link to="/membership">Join Forge</Link>
        </FinalCTA>
    </>
    )
}

export default OurTeam