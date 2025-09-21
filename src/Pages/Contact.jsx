import React from "react";

const Contact = () => {
  const handleFormSubmit = (formData) => {
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  };

  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>
      <div className="contact-wrapper container">
        <form action={handleFormSubmit}>
          <input
            type="text"
            className="form-control"
            name="username"
            autoComplete="off"
            required
            placeholder="Enter Your Name"
          />
          <input
            type="email"
            className="form-control"
            name="email"
            autoComplete="off"
            required
            placeholder="Enter Your Email"
          />
          <textarea
            className="form-control"
            rows={10}
            name="message"
            autoComplete="off"
            required
            placeholder="Enter Your Message"></textarea>
          <button type="submit">Send</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
