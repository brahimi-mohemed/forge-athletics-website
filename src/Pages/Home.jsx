import { Link, NavLink } from "react-router-dom"

import styles from "../Styles/Home.module.css"
import ContactCTA from "../Components/ContactCTA"

import heroPic from "../assets/Images/home hero.webp"

import membersIcon from "../assets/Icons/members.svg"
import timeIcon from "../assets/Icons/time.svg"
import classesIcon from "../assets/Icons/classes.svg" 
import ratingIcon from "../assets/Icons/rating.svg"
import quoteIcon from "../assets/Icons/Quote Symbol.svg"

import program1 from "../assets/Images/programs/Nutrition Coaching.webp"
import program2 from "../assets/Images/programs/Open Gym.webp"
import program3 from "../assets/Images/programs/Personal Coaching.webp"
import program4 from "../assets/Images/programs/Group Classes.webp"

import value1 from "../assets/Icons/Equipment Value.svg"
import value2 from "../assets/Icons/Result Value.svg"
import value3 from "../assets/Icons/Community Value.svg"

import membershipPic from "../assets/Images/Memberships Preview.webp"

function Home(){

    return(
        <>
        <section className={styles.hero}>
            <img className={styles.heroPic} src={heroPic} alt="Athletes training at Forge Athletics" />
            <div className={styles.heroContent}>
                <h3 className={styles.heroAddress} >Austin, Texas, USA</h3>
                <h1 className={styles.heroTitle} >Forge Athletics</h1>
                <h2 className={styles.heroText} >Be Better Than Yesterday</h2>
                <NavLink to={"/contact/drop-in"} className={styles.CTAbtn}>Visiting? Drop In</NavLink>
            </div>
        </section>

        <section className={styles.stats}>
            <div className={styles.statsValue} >
                <img src={membersIcon} alt="" loading="lazy"/>
                <span>500+ active members</span>
            </div>
            <div className={styles.statsValue} >
                <img src={timeIcon} alt="" loading="lazy"/>
                <span>8+ years of experience </span>
            </div>
            <div className={styles.statsValue} >
                <img src={classesIcon} alt="" loading="lazy"/>
                <span>15 weekly classes </span>
            </div>
            <div className={styles.statsValue} >
                <img src={ratingIcon} alt="" loading="lazy"/>
                <span>4.9/5 member rating</span>
            </div>
        </section>

        <section className={styles.services}>
            <h2 className={styles.heading}>SPECIALIZED FITNESS PROGRAMS</h2>
            <h3 className={styles.subheading}>Click a program to learn more!</h3>
            <div className={styles.servicesGrid}>
                <NavLink className={styles.serviceCard} to={"/program/nutrition-coaching"}>
                    <img src={program1} alt="Nutrition coaching session" loading="lazy" />
                    <h4 className={styles.serviceTitle}>Nutrition Coaching</h4>
                </NavLink>
                <NavLink className={styles.serviceCard} to={"/program/open-gym"}>
                    <img src={program2} alt="Open gym training area" loading="lazy" />
                    <h4 className={styles.serviceTitle}>Open Gym</h4>
                </NavLink>
                <NavLink className={styles.serviceCard} to={"/program/personal-training"}>
                    <img src={program3} alt="Personal training session" loading="lazy" />
                    <h4 className={styles.serviceTitle}>Personal Training</h4>
                </NavLink>
                <NavLink className={styles.serviceCard} to={"/program/group-classes"}>
                    <img src={program4} alt="Group fitness class" loading="lazy" />
                    <h4 className={styles.serviceTitle}>Group Classes</h4>
                </NavLink>
            </div>
            <NavLink to={"/contact/trial"} className={styles.CTAbtn}>Book a Free Trial</NavLink>
        </section>

        <section className={styles.values}>
            <h2 className={styles.heading}>What's Holding You Back?</h2>
            <h3 className={styles.subheading}>Take a Step Towards  A Better You</h3>
            <p>Whether you're looking to build strength, improve your fitness, or simply feel better, Forge Athletics gives you the environment, guidance, and support to keep moving forward.</p>
            <div className={styles.valuesGrid}>
                <div className={styles.valueCard}>
                    <img src={value1} alt="" loading="lazy" />
                    <h4 className={styles.valueTitle}>Quality Equipment </h4>
                    <p>Train with reliable, high-quality equipment designed to support everything from strength training to functional fitness.</p>
                </div>
                <div className={styles.valueCard}>
                    <img src={value2} alt="" loading="lazy" />
                    <h4 className={styles.valueTitle}>Results-Focused </h4>
                    <p>Whether you're building strength, improving fitness, or reaching a personal goal, our training is designed to help you make real progress.</p>
                </div>
                <div className={styles.valueCard}>
                    <img src={value3} alt="" loading="lazy" />
                    <h4 className={styles.valueTitle}>Supportive Community </h4>
                    <p>Train alongside people who motivate, encourage, and support each other, creating an environment where everyone feels welcome.</p>
                </div>
            </div>
        </section>

        <section className={styles.testimonials}>
            <h2 className={styles.heading}>Hear From Our Members</h2>
            <h3 className={styles.subheading}>Real People. Real Progress.</h3>
            <div className={styles.testimonialsGrid}>
                <div className={styles.testimonialCard}>
                    <img src={quoteIcon} alt="" loading="lazy" />
                    <p>“Forge Athletics has completely changed the way I train. The coaches actually take the time to help you improve, and the atmosphere makes me want to keep coming back.”</p>   
                    <h4>- Marcus T.</h4>
                </div>
                <div className={styles.testimonialCard}>
                    <img src={quoteIcon} alt="" loading="lazy" />
                    <p>“I was nervous about joining a gym, but everyone here made me feel welcome from day one. The group classes are challenging without feeling intimidating.”</p>
                    <h4>- Emily R.</h4>
                </div>
                <div className={styles.testimonialCard}>
                    <img src={quoteIcon} alt="" loading="lazy" />
                    <p>“The equipment is excellent, but what really stands out is the coaching. I’ve gotten noticeably stronger and more consistent since joining Forge.”</p>
                    <h4>- James K.</h4>
                </div>
                <div className={styles.testimonialCard}>
                    <img src={quoteIcon} alt="" loading="lazy" />
                    <p>“I finally found a gym where I actually enjoy training. The community is great, the classes are well organized, and I’m seeing real progress toward my goals.”</p>
                    <h4>- Sophia M.</h4>
                </div>
            </div>
        </section>

        <section className={styles.MembershipCTA}>
            <div className={styles.MembershipCTAContent}>
                <h2 className={styles.heading}>Ready to start training?</h2>
                <h3 className={styles.subheading}>Find the membership that fits your goals.</h3>
                <NavLink to={"/membership"} className={styles.CTAbtn}>View Memberships</NavLink>
            </div>
            <img src={membershipPic} alt="Forge Athletics membership training area" loading="lazy" />
        </section>

        <ContactCTA>
            <Link to={"/contact/drop-in"}>Drop In</Link>
        </ContactCTA>
        </>
    )
}

export default Home