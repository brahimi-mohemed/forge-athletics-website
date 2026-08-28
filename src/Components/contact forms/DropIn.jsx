import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "../../Styles/Contact.module.css"


function DropIn(){

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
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

        if (!formData.date) {
            newErrors.date = "Please select a date.";
        }

        if (!formData.time) {
            newErrors.time = "Please select a time.";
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
        <h2 className={styles.formTitle}>BOOK A DROP-IN</h2>
        <p>Looking to train at Forge for a single session? Choose a date and we'll take care of the rest.</p>
        {isSubmitted ? 
        <div className={styles.successMessage} role="status" aria-live="polite">
            <h2>You're booked, {formData.name}!</h2>
            <p>We've received your drop-in request and will contact you at {formData.email} to confirm the details.</p>
            <div className={styles.bookingSummary}>
                <p><strong>Date:</strong> {formData.date}</p>
                <p><strong>Time:</strong> {formData.time}</p>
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

                <label>Date *
                    <input className={errors.date && styles.error}
                        type="date"
                        min={minDate}
                        value={formData.date}
                        onChange={handleChange}
                        name="date"
                        required
                        />
                </label>

                <label>Preferred Time *
                    <select className={errors.time && styles.error}
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        >
                        <option value="">Select a time</option>
                        <option value="08:00">8:00 AM</option>
                        <option value="09:00">9:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                    </select>
                </label>
            </div>
            <button  type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Book Drop-In"}
            </button>
        </form>
        }
        </>
    )
}

export default DropIn