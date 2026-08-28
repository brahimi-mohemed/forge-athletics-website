import { useState } from "react";
import { NavLink } from "react-router-dom";

import styles from "../../Styles/Contact.module.css"

function Trial(){

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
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

        if (!formData.phone.trim()) {
            newErrors.phone = "Please enter your phone number.";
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

    return (
        <>
        <h2 className={styles.formTitle}>START YOUR FREE TRIAL</h2>
        <p>Tell us a little about yourself and we'll help you get started.</p>
        {isSubmitted ? 
        <div className={styles.successMessage} role="status" aria-live="polite">
            <h2>Trial Request Received, {formData.name} </h2>
            <p>We've received your request and we'll contact you shortly with the next steps.</p>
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
            </div>
            <button  type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "REQUEST FREE TRIAL"}
            </button>
        </form>
        }
        </>
    )
}

export default Trial