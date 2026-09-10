import { useState } from "react"
import { Link } from "react-router-dom"
import FinalCTA from "../Components/FinalCTA"

import styles from "../Styles/Memberships.module.css"
import heroPic from "../assets/Images/membership hero.webp"

import value1 from "../assets/Icons/train.svg"
import value2 from "../assets/Icons/recover.svg"
import value3 from "../assets/Icons/connected.svg"

import trialPic from "../assets/Images/trial Pic.webp"

import FAQArrow from "../assets/Icons/FAQ arrow.svg"



function Memberships(){

    const [openIndex, setOpenIndex] = useState(null)
    const [selectedPlan, setSelectedPlan] = useState("unlimited");

    const plans = {
        foundation: {
            name: "Foundation",
            price: "$49 / month",
            features: {
                "Gym access": "✓",
                "Strength & cardio": "✓",
                "Locker room": "✓",
                "Group classes": "—",
                "Recovery area": "—",
                "Guest passes": "—",
                "Fitness assessment": "—",
                "Personal training": "—",
                "Training plan": "—",
                "Progress review": "—",
                "Priority booking": "—",
            },
        },
        unlimited: {
            name: "Unlimited",
            price: "$79 / month",
            features: {
                "Gym access": "✓",
                "Strength & cardio": "✓",
                "Locker room": "✓",
                "Group classes": "✓",
                "Recovery area": "✓",
                "Guest passes": "✓",
                "Fitness assessment": "✓",
                "Personal training": "—",
                "Training plan": "—",
                "Progress review": "—",
                "Priority booking": "—",
            },
        },
        elite: {
            name: "Elite",
            price: "$119 / month",
            features: {
                "Gym access": "✓",
                "Strength & cardio": "✓",
                "Locker room": "✓",
                "Group classes": "✓",
                "Recovery area": "✓",
                "Guest passes": "✓",
                "Fitness assessment": "✓",
                "Personal training": "2 / month",
                "Training plan": "✓",
                "Progress review": "✓",
                "Priority booking": "✓",
            },
        },
    }

    const featureNames = Object.keys(plans.foundation.features)
    const currentPlan = plans[selectedPlan]

const faqs = [
  {
    question: "What's included with each membership?",
    answer:
      "Each Forge membership offers a different level of access, training, and support. Foundation is built for independent training, while Unlimited adds group classes and recovery access. Elite includes personalized coaching and additional training support. You can compare the plans above to find the membership that best matches your goals.",
  },
  {
    question: "Do I need to sign a contract?",
    answer:
      "No. All Forge memberships are month-to-month, so you can train without committing to a long-term contract. This gives you the flexibility to choose the plan that works best for you and adjust your membership as your training needs change.",
  },
  {
    question: "Can I cancel my membership anytime?",
    answer:
      "Yes. You can cancel your membership at any time, with access remaining active through the end of your current billing period. This means you can continue using the gym until the time you've already paid for has ended.",
  },
  {
    question: "Can I freeze my membership?",
    answer:
      "Yes. Temporary membership freezes are available when you need to take a break from training. Whether you're traveling, dealing with a busy period, or simply need some time away, contact our team and we'll help you arrange the freeze.",
  },
  {
    question: "Can I try Forge before joining?",
    answer:
      "Absolutely. You can book a free trial to experience the facility, explore the training environment, and get a feel for the Forge community before choosing a membership. It's a simple way to make sure Forge is the right fit for you.",
  },
  {
    question: "Are group classes included with every membership?",
    answer:
      "Group classes are included with Unlimited and Elite memberships. Foundation is designed for members who prefer independent training, while Unlimited and Elite give you access to our wider class offering alongside your regular gym access.",
  },
  {
    question: "Can I switch between membership plans?",
    answer:
      "Yes. Your membership can change as your training needs evolve. If you decide you need more access, additional support, or a different level of coaching, our team can help you move to the plan that better fits your goals.",
  },
];

    return (
        <>
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h3>MEMBERSHIPS</h3>
                <h1>Find Your Way to Stronger</h1>
                <h2>Flexible membership options designed to fit your goals, your schedule, and the way you train.</h2>
            </div>
            <img src={heroPic} alt="Athlete training at Forge Athletics" />
        </section>

        <section className={styles.plans} id="plans">
            <h3>MEMBERSHIP OPTIONS</h3>
            <h2 className={styles.sectionTitle}>Choose Your Way to Train</h2>
            <p>Whether you're training independently or looking for more guidance, there's a Forge membership built around the way you want to train.</p>
            <div className={styles.plansGrid}>
                <div className={styles.plan}>
                    <h4>FOUNDATION</h4>
                    <p className={styles.planPrice}>$49 / month</p>
                    <p className={styles.planDesc}>
                        Everything you need to train independently and stay consistent.
                    </p>
                    <p className={styles.planDetail}>✓ Full gym access</p>
                    <p className={styles.planDetail}>✓ All equipment </p>
                    <p className={styles.planDetail}>✓ Locker room access</p>
                    <Link to={"/contact/membership?plan=foundation"}>GET STARTED</Link>
                </div>

                <div className={styles.plan}>
                    <h4>UNLIMITED</h4>
                    <p className={styles.planPrice}>$79 / month</p>
                    <p className={styles.planDesc}>
                        More access, more flexibility, and everything you need to get the most from Forge.
                    </p>
                    <p className={styles.planDetail}>✓ Unlimited group classes</p>
                    <p className={styles.planDetail}>✓ Recovery area access</p>
                    <p className={styles.planDetail}>✓ Guest privileges</p>
                    <Link to={"/contact/membership?plan=unlimited"}>GET STARTED</Link>
                </div>

                <div className={styles.plan}>
                    <h4>ELITE</h4>
                    <p className={styles.planPrice}>$119 / month</p>
                    <p className={styles.planDesc}>
                        Personalized support and guidance for those ready to take their training further.
                    </p>
                    <p className={styles.planDetail}>✓ Personal training</p>
                    <p className={styles.planDetail}>✓ Personalized training plan</p>
                    <p className={styles.planDetail}>✓ Priority booking</p>
                    <Link to={"/contact/membership?plan=elite"}>GET STARTED</Link>
                </div>
            </div>
        </section>

        <section className={styles.features}>
            <h3>COMPARE YOUR OPTIONS</h3>
            <h2 className={styles.sectionTitle}>What's Included</h2>
            <p>Every Forge membership gives you access to the essentials. Compare the plans below to find the level of support and access that's right for you.</p>
            <table>
                <thead>
                    <tr>
                        <th scope="col">Features</th>
                        <th scope="col">Foundation</th>
                        <th scope="col">Unlimited</th>
                        <th scope="col">Elite</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <th scope="row">Gym access</th>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Strength & cardio</th>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Locker room</th>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Group classes</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Recovery area</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Guest passes</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Fitness assessment</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>✓</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Personal training</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>2 / month</td>
                    </tr>

                    <tr>
                        <th scope="row">Training plan</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Progress review</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>✓</td>
                    </tr>

                    <tr>
                        <th scope="row">Priority booking</th>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.unavailable}>—</td>
                        <td className={styles.included}>✓</td>
                    </tr>
                </tbody>
            </table>

            <div className={styles.featuresMobile}>
                <div className={styles.planSelector}>
                    {Object.entries(plans).map(([planKey, plan]) => (
                        <button
                            key={planKey}
                            className={selectedPlan === planKey ? styles.selectedPlanButton : ""}
                            onClick={() => setSelectedPlan(planKey)}
                            aria-pressed={selectedPlan === planKey}
                        >
                            {plan.name}
                        </button>
                    ))}
                </div>
                <div className={styles.selectedPlan}>
                    <h3>{currentPlan.name}</h3>
                    <p>{currentPlan.price}</p>
                    <ul>
                        {featureNames.map((featureName) => {
                            const featureValue = currentPlan.features[featureName]
                            const isIncluded = featureValue !== "—"

                            return (
                                <li key={featureName}>
                                    <span className={isIncluded ? styles.included : styles.unavailable}>
                                        {featureValue}
                                    </span>
                                    {featureName}
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </section>

        <section className={styles.values}>
            <h3 className={styles.sectionTitle}>THE FORGE EXPERIENCE</h3>
            <h2>More Than Just a Gym</h2>
            <p>The right environment can make all the difference. Forge gives you the space, support, and community to keep moving forward.</p>
            <div className={styles.valuesGrid}>
                <div className={styles.valueCard}>
                    <img src={value1} alt="" loading="lazy" />
                    <h4>Train Without Limits</h4>
                    <p>Access a complete training environment with the equipment, space, and flexibility to train your way.</p>
                </div>
                <div className={styles.valueCard}>
                    <img src={value2} alt="" loading="lazy" />
                    <h4>Recover & Reset</h4>
                    <p>Take care of the work between workouts with dedicated recovery spaces designed to help you recharge.</p>
                </div>
                <div className={styles.valueCard}>
                    <img src={value3} alt="" loading="lazy" />
                    <h4>Stay Connected</h4>
                    <p>From group classes to member events, find a community that makes showing up something you actually look forward to.</p>
                </div>
            </div>
        </section>

        <section className={styles.trial}>
            <img src={trialPic} alt="Athlete beginning a training session" loading="lazy" />
            <div className={styles.trialContent}>
                <h3>MEMBERSHIP OPTIONS</h3>
                <h2 className={styles.sectionTitle}>Choose Your Way to Train</h2>
                <p>Whether you're training independently or looking for more guidance, there's a Forge membership built around the way you want to train.</p>
                <Link to={"/contact/trial"}>Book a Free Trial</Link>
            </div>
        </section>

        <section className={styles.FAQ}>
            <h2 className={styles.sectionTitle}>MEMBERSHIP FAQ</h2>
            <p>Everything you need to know before joining Forge.</p>
            <div className={styles.FAQList}>
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index

                    return (
                        <div className={styles.FAQItem} key={faq.question}>
                            <button
                                onClick={() => setOpenIndex(isOpen ? null : index)}
                                aria-expanded={isOpen}
                                aria-controls={`faq-answer-${index}`}
                            >
                                <span>{faq.question}</span>
                                <img
                                    src={FAQArrow}
                                    alt=""
                                    className={`${styles.FAQArrow} ${isOpen ? styles.FAQArrowOpen : ""}`}
                                    loading="lazy"
                                />
                            </button>
                            <div
                                id={`faq-answer-${index}`}
                                className={`${styles.FAQAnswer} ${isOpen ? styles.FAQAnswerOpen : styles.FAQAnswerClosed}`}
                                aria-hidden={!isOpen}
                            >
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>

        <FinalCTA>
            <a href="#plans">Join Forge</a>
        </FinalCTA>
        </>
    )

}

export default Memberships