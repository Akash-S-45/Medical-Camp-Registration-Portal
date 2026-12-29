import { toast } from "react-toastify";
import { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    camp: "",
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleCampSelect(camp) {
    setFormData({
      ...formData,
      camp: camp,
    });

    setIsOpen(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    if (
      !formData.name.trim() ||
      !formData.age ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.camp
    ) {
      toast.error("Please fill all the fields!");
      return;
    }

    const ageNumber = Number(formData.age);

    if (!Number.isInteger(ageNumber) || ageNumber < 1 || ageNumber > 120) {
      toast.error("Please enter a valid age!");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://medical-camp-backend-dki6.onrender.com/api/registrations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            age: ageNumber,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed!");
      }

      toast.success(data.message || "Registration successful!");

      setFormData({
        name: "",
        age: "",
        email: "",
        phone: "",
        camp: "",
      });

      setIsOpen(false);
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="registration">
      <h1>Medical Camp Registration</h1>
      <p>Register for your preferred medical camp.</p>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="age">Age</label>
        <input
          id="age"
          name="age"
          type="number"
          placeholder="Enter your age"
          min="1"
          max="120"
          step="1"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label htmlFor="camp">Select Medical Camp</label>
        <div className="custom-select">
          <button
            type="button"
            className="select-button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
          >
            {formData.camp || "Choose a camp"}
            <span>{formData.camp ? "" : "▼"}</span>
          </button>

          {isOpen && (
            <div className="select-options">
              {[
                "General Health Checkup",
                "Eye Checkup Camp",
                "Dental Checkup Camp",
              ].map((camp) => (
                <div
                  key={camp}
                  className="select-option"
                  onClick={() => handleCampSelect(camp)}
                >
                  {camp}
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="loader"></span>
              Submitting...
            </>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
}

export default Registration;
