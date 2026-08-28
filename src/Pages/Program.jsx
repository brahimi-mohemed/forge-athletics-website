import { Link, useParams } from "react-router-dom"

import styles from "../Styles/Program.module.css"
import FinalCTA from "../Components/FinalCTA"
import ContactCTA from "../Components/ContactCTA"

import openGym from "../assets/Images/program heros/Open Gym.webp"
import nutritionCoaching from "../assets/Images/program heros/nutrition Coaching.webp"
import personalTraining from "../assets/Images/program heros/Personal Training.webp"
import groupClasses from "../assets/Images/program heros/Group Classes.webp"

function Program(){

    const {slug} = useParams()

    const programs = [
    {
        name: "Open Gym",
        slug: "open-gym",
        heroPic: openGym,
        heroTxt:
        "Train on your terms with the freedom, space, and equipment to follow your own routine.",
        paragraph1:
        "Open Gym gives you the flexibility to train independently in a fully equipped environment. Whether you're following your own program or working toward a specific goal, you can make the space work for you.",
        paragraph2:
        "With access to Forge's training facilities throughout the week, you can choose when you train and take your sessions at your own pace.",
        points: [
        {
            title: "1. Train Your Way",
            text: "Follow your own training plan and structure each session around your goals.",
        },
        {
            title: "2. Full Facility Access",
            text: "Make use of Forge's training space and equipment to support your routine.",
        },
        {
            title: "3. Flexible Schedule",
            text: "Choose training times that fit naturally into your week.",
        },
        {
            title: "4. Your Own Pace",
            text: "Take the time you need and stay focused on the progress you're working toward.",
        },
        ],
    },

    {
        name: "Personal Training",
        slug: "personal-training",
        heroPic: personalTraining,
        heroTxt:
        "One-on-one coaching built around your goals, your ability, and your progress.",
        paragraph1:
        "Personal Training gives you dedicated coaching and a training plan built around what you want to achieve. Every session is focused on your individual needs and current level.",
        paragraph2:
        "Your coach provides guidance, feedback, and accountability throughout your training, adapting your approach as you improve and helping you stay consistent along the way.",
        points: [
        {
            title: "1. Personalized Plan",
            text: "Training is built around your goals, experience, abilities, and individual needs.",
        },
        {
            title: "2. One-on-One Coaching",
            text: "Get focused attention, guidance, and feedback throughout every session.",
        },
        {
            title: "3. Targeted Progress",
            text: "Focus your training on the areas that matter most to your goals.",
        },
        {
            title: "4. Accountability",
            text: "Stay consistent with a coach who keeps you focused and moving forward.",
        },
        ],
    },

    {
        name: "Group Classes",
        slug: "group-classes",
        heroPic: groupClasses,
        heroTxt:
        "Train together, stay motivated, and make every session count.",
        paragraph1:
        "Group Classes bring structured training and a motivating atmosphere together. Each session has a clear focus while giving you the energy that comes from training alongside others.",
        paragraph2:
        "With a variety of strength, conditioning, and functional training sessions throughout the week, you can find classes that challenge you while keeping your training enjoyable and consistent.",
        points: [
        {
            title: "1. Expert Coaching",
            text: "Get clear instruction and guidance to make every class purposeful and effective.",
        },
        {
            title: "2. Training Community",
            text: "Train alongside people who share your commitment to becoming better.",
        },
        {
            title: "3. Varied Sessions",
            text: "A range of training styles keeps your routine challenging, engaging, and balanced.",
        },
        {
            title: "4. Shared Motivation",
            text: "Use the energy of the group to stay motivated and keep showing up.",
        },
        ],
    },

    {
        name: "Nutrition Coaching",
        slug: "nutrition-coaching",
        heroPic: nutritionCoaching,
        heroTxt:
        "Build better nutrition habits that support your training and your goals.",
        paragraph1:
        "Nutrition Coaching helps you understand how your everyday eating habits can support the way you train, recover, and perform.",
        paragraph2:
        "Rather than relying on restrictive short-term approaches, the focus is on practical strategies and sustainable habits that can become part of your lifestyle.",
        points: [
        {
            title: "1. Personalized Guidance",
            text: "Get nutrition guidance built around your goals, lifestyle, preferences, and training.",
        },
        {
            title: "2. Better Habits",
            text: "Develop practical eating habits that are realistic enough to maintain long term.",
        },
        {
            title: "3. Training Support",
            text: "Learn how to fuel your body to support training, recovery, and everyday performance.",
        },
        {
            title: "4. Sustainable Results",
            text: "Focus on consistent changes that can become part of your lifestyle rather than temporary restrictions.",
        },
        ],
    },
    ];

    const program = programs.find(
        (item) => item.slug === slug
    );
    return (
    <>
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h1>{program.name} </h1>
                <p>{program.heroTxt} </p>
                <Link to={"/contact/trial"}>Book a Free Trial</Link>
            </div>
            <img src={program.heroPic} alt={`${program.name} training program`} />
        </section>

        <section className={styles.about}>
            <div className={styles.aboutContent}> 
                <h2 className={styles.sectionTitle}>Program Description</h2>
                <p>{program.paragraph1}</p>
                <p>{program.paragraph2} </p>
            </div>
            <div className={styles.aboutPoints}>
                    {program.points.map((point, index) => 
                        <div key={index} className={styles.point}>
                            <h4>{point.title} </h4>
                            <p>{point.text} </p>
                        </div>
                    )}
            </div>

        </section>

        <FinalCTA>
            <Link to={"/contact/trial"}>Book a Free Trial</Link>
        </FinalCTA>
        <ContactCTA>
            <Link to={"/contact/question"}>Get In Touch</Link>
        </ContactCTA>
    </>
    )
}

export default Program