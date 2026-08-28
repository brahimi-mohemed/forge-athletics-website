import { useState } from "react";
import { NavLink, useSearchParams } from "react-router-dom";

import styles from "../../Styles/Contact.module.css"

function Membership(){

    const [searchParams] = useSearchParams();
    const planFromUrl = searchParams.get("plan");
    const validPlans = ["foundation", "unlimited", "elite"];
    const defaultPlan = validPlans.includes(planFromUrl) ? planFromUrl : "foundation";
    const planPrices = {
        foundation: "$49 / month",
        unlimited: "$79 / month",
        elite: "$119 / month",
    };

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        date: "",
        plan: defaultPlan,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState({});    
    const [hasSubmitted, setHasSubmitted] = useState(false);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() - 1);

    const maxDate = tomorrow.toISOString().split("T")[0];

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

        if (!formData.date) {
            newErrors.date = "Please select a date of birth.";
        }

        if (!formData.plan) {
            newErrors.plan = "Please select a membership plan.";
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
        <h2 className={styles.formTitle}>JOIN FORGE</h2>
        <p>You're one step away from becoming a Forge member.</p>
        {isSubmitted ? 
        <div className={styles.successMessage} role="status" aria-live="polite">
            <h2>Welcome to Forge, {formData.name}!</h2>
            <p>We've received your membership request and will contact you at {formData.email} to confirm the details.</p>
            <div className={styles.bookingSummary}>
                <p><strong>Plan:</strong> {formData.plan}</p>
                <p><strong>Price:</strong> {planPrices[formData.plan]}</p>
            </div>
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

                <label>Date of birth *
                    <input className={errors.date && styles.error}
                        type="date"
                        max={maxDate}
                        value={formData.date}
                        onChange={handleChange}
                        name="date"
                        required
                        />
                </label>

                <label>Membership Plan *
                    <select className={errors.plan && styles.error}
                        name="plan"
                        value={formData.plan}
                        onChange={handleChange}
                        required
                        >
                        <option value="foundation">Foundation - $49 / month</option>
                        <option value="unlimited">Unlimited - $79 / month</option>
                        <option value="elite">Elite - $119 / month</option>
                    </select>
                </label>
            </div>
            <button  type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Get Started"}
            </button>
        </form>
        }
        </>
    )

}

export default Membership