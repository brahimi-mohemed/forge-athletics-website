import { Link, useParams } from "react-router-dom"
import styles from "../Styles/Contact.module.css"

import heroPic from "../assets/Images/contact hero.webp"

import Trial from "../Components/contact forms/Trial"
import Question from "../Components/contact forms/Question"
import Membership from "../Components/contact forms/Memberships"
import DropIn from "../Components/contact forms/DropIn"
import ContactCTA from "../Components/ContactCTA"
import FinalCTA from "../Components/FinalCTA"

function Contact(){

    const {type} = useParams()

    const form = () => {
        switch (type) {
            case "membership":
                return <Membership/>;

            case "drop-in":
                return <DropIn />;

            case "trial":
                return <Trial />;

            case "question":
                return <Question/>;

            default:
                return <Question/>;
            }
        }

    return (
        <>
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <img src={heroPic} alt="Athletes training inside Forge Athletics" />
                    <div>
                        <h3>WELCOME TO FORGE</h3>
                        <h1>Ready When You Are.</h1>
                        <p>At Forge Athletics, we believe getting started shouldn't feel complicated. Whether you're ready to become a member, looking to experience the gym with a drop-in, interested in trying your first session with us, or simply have a question about what we offer, we're here to make the next step easy. Tell us what you're looking for and our team will help you find the right way forward.</p>
                    </div>
                </div>
                <div className={styles.formArea}>
                    {form()}
                </div>
                
            </section>
            <FinalCTA>
                <Link to={"/membership"}>View Memberships</Link>
            </FinalCTA>
        </>
    )
}

export default Contact