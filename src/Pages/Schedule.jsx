import { useState } from "react";
import { Link } from "react-router-dom";

import FinalCTA from "../Components/FinalCTA";
import ContactCTA from "../Components/ContactCTA";

import styles from "../Styles/Schedule.module.css"
import hero from "../assets/Images/Schedule hero.webp"

function Schedule(){

    const [selectedDay, setSelectedDay] = useState(0);

    const schedule = [
    {
    day: "Monday",
    classes: [
        { name: "Str Training", time: "6:00 AM - 7:00 AM" },
        { name: "Mobility", time: "9:00 AM - 10:00 AM" },
        { name: "Grp Training", time: "12:00 PM - 1:00 PM" },
        { name: "Str Training", time: "5:30 PM - 6:30 PM" },
        { name: "Conditioning", time: "7:00 PM - 8:00 PM" },
    ],
    },
    {
    day: "Tuesday",
    classes: [
        { name: "Conditioning", time: "6:00 AM - 7:00 AM" },
        { name: "Str Training", time: "9:00 AM - 10:00 AM" },
        { name: "Cross Training", time: "12:00 PM - 1:00 PM" },
        { name: "Grp Training", time: "5:30 PM - 6:30 PM" },
        { name: "Str Training", time: "7:00 PM - 8:00 PM" },
    ],
    },
    {
    day: "Wednesday",
    classes: [
        { name: "Str Training", time: "6:00 AM - 7:00 AM" },
        { name: "Mobility", time: "9:00 AM - 10:00 AM" },
        { name: "Grp Training", time: "12:00 PM - 1:00 PM" },
        { name: "Str Training", time: "5:30 PM - 6:30 PM" },
        { name: "Conditioning", time: "7:00 PM - 8:00 PM" },
    ],
    },
    {
    day: "Thursday",
    classes: [
        { name: "Conditioning", time: "6:00 AM - 7:00 AM" },
        { name: "Str Training", time: "9:00 AM - 10:00 AM" },
        { name: "Cross Training", time: "12:00 PM - 1:00 PM" },
        { name: "Grp Training", time: "5:30 PM - 6:30 PM" },
        { name: "Str Training", time: "7:00 PM - 8:00 PM" },
    ],
    },
    {
    day: "Friday",
    classes: [
        { name: "Str Training", time: "6:00 AM - 7:00 AM" },
        { name: "Conditioning", time: "9:00 AM - 10:00 AM" },
        { name: "Grp Training", time: "12:00 PM - 1:00 PM" },
        { name: "Str Training", time: "5:30 PM - 6:30 PM" },
        { name: "Grp Training", time: "7:00 PM - 8:00 PM" },
    ],
    },
    {
    day: "Saturday",
    classes: [
        { name: "Grp Training", time: "8:00 AM - 9:00 AM" },
        { name: "Str Training", time: "10:00 AM - 11:00 AM" },
        { name: "Conditioning", time: "4:00 PM - 5:00 PM" },
        { name: "Mobility", time: "6:00 PM - 7:00 PM" },
    ],
    },
    {
    day: "Sunday",
    classes: [
        { name: "Mobility", time: "9:00 AM - 10:00 AM" },
        { name: "Grp Training", time: "11:00 AM - 12:00 PM" },
        { name: "Str Training", time: "3:00 PM - 4:00 PM" },
        { name: "Conditioning", time: "5:00 PM - 6:00 PM" },
    ],
    },
    ];

    return (
        <>
        <section className={styles.hero}>
            <img src={hero} alt="Forge Athletics class training"/>
            <div className={styles.heroContent}>
                <h3>SCHEDULE</h3>
                <h1>Train on Your Time.</h1>
                <p>Find the classes, sessions, and training times that fit your schedule and keep your progress moving.</p>
            </div>
        </section>

        <section className={styles.schedule}>
            <h3>WEEKLY SCHEDULE</h3>
            <h2 className={styles.sectionTitle}>Find Your Time to Train.</h2>
            <p>Choose a session that fits your schedule and keep your training consistent throughout the week.</p>
            <div className={styles.scheduleGrid}>
                {schedule.map((day) => (
                <div className={styles.scheduleDay} key={day.day}>
                    <h3>{day.day}</h3>
                    <div className={styles.scheduleClasses}>
                        {day.classes.map((classItem) => (
                            <div className={styles.scheduleClass} key={`${day.day}-${classItem.time}-${classItem.name}`}>
                                <h4>{classItem.name}</h4>
                                <span className={styles.scheduleClassTime}>{classItem.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
                ))}
            </div>

            <div className={styles.scheduleMobile}>
                <select value={selectedDay} onChange={(e) => setSelectedDay(Number(e.target.value))}>
                {schedule.map((day, index) => (
                    <option value={index} key={day.day}>{day.day}</option>
                ))}
                </select>

                <div className={styles.scheduleMobileClasses}>
                {schedule[selectedDay].classes.map((classItem) => (
                    <div className={styles.scheduleMobileClass} key={`${schedule[selectedDay].day}-${classItem.time}-${classItem.name}`}>
                        <h4>{classItem.name}</h4>
                        <span>{classItem.time}</span>
                    </div>
                ))}
                </div>
            </div>
        </section>

            <FinalCTA>
                <Link to="/membership">Join Forge</Link>
            </FinalCTA>
            <ContactCTA>
                <Link to={"/contact/drop-in"}>Drop In</Link>
            </ContactCTA>
        </>
    )
}


export default Schedule