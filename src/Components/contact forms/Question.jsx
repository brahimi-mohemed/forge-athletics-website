import { useState } from "react";
import { NavLink } from "react-router-dom";

import styles from "../../Styles/Contact.module.css"

function Question(){

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
        phone : "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState({});    
    const [hasSubmitted, setHasSubmitted] = useState(false);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const minDate = tomorrow.toISOString().split("T")[0];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setHasSubmitted(true);
        if (isSubmitting) return
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Please enter your name.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Please enter your email.";
        }

        if (!formData.subject.trim()) {
            newErrors.subject = "Please write a subject.";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Please enter your phone number.";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Please write a message.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1000);
    };

    return(
        <>
        <h2 className={styles.formTitle}>HAVE A QUESTION?</h2>
        <p>Have a question about Forge? Send us a message and we'll get back to you.</p>
        {isSubmitted ? 
        <div className={styles.successMessage} role="status" aria-live="polite">
            <h2>Message Sent!</h2>
            <p>Thanks, {formData.name}. Your message has been received. We'll get back to you shortly.</p>
            <NavLink to="/" className={styles.successCTA}>Back to Home</NavLink>
        </div>
        :<form onSubmit={handleSubmit} noValidate>
            {hasSubmitted && Object.keys(errors).length > 0 && <p className={styles.txtmsg}>Please complete the required fields.</p>}
            <div className={styles.inputsArea}>
                <label>Full Name *
                    <input className={errors.name && styles.error}
                        type="text"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        name="name"
                        required
                        />
                </label>

                <label>Email *
                    <input className={errors.email && styles.error}
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        name="email"
                        required
                        />
                </label>

                <label>Subject *
                    <input className={errors.subject && styles.error}
                        type="text"
                        placeholder="Enter a subject"
                        value={formData.subject}
                        onChange={handleChange}
                        name="subject"
                        required
                    />
                </label>

                <label>Phone Number *
                    <input className={errors.phone && styles.error}
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        name="phone"
                        required
                        />
                </label>

                <label className={styles.doubleColumn}>Message *
                    <textarea className={errors.message && styles.error}
                        value={formData.message}
                        onChange={handleChange}
                        name="message"
                        required
                        />
                </label>

            </div>
            <button  type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Send Message"}
            </button>
        </form>
        }
        </>
    )

}

export default Question