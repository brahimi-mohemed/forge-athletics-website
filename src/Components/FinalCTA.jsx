import { Link } from "react-router-dom"

import CTAPic from "../assets/Images/lastCTA.webp"
import styles from "../Styles/FinalCTA.module.css"

function FinalCTA(props){

    return(
        <>
        <section className={styles.finalCTA}>
            <img src={CTAPic} alt="Athlete training at Forge Athletics" loading="lazy"/>
            <div className={styles.CTAContent}>
                <h2 className={styles.primaryTitle}>READY WHEN YOU ARE</h2>
                <h2>Start Building Something Stronger</h2>
                <p>Choose the membership that fits your goals and take the first step toward becoming your strongest self.</p>
                {props.children}
            </div>
        </section>
        </>
    )
}

export default FinalCTA