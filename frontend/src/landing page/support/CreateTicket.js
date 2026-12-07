import React, { useState } from 'react';

function CreateTicket() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    description: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="create-ticket" className="container mb-5 p-5">
      <div className="row border-top pt-5">
        <h2 className="text-center mb-2">Create a Support Ticket</h2>
        <p className="text-center text-muted mb-5">
          Couldn't find what you were looking for? Fill in the form and our team will get back to you within 24 hours.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-7">
          {submitted ? (
            <div className="alert alert-success text-center p-5" role="alert">
              <i className="fa fa-check-circle fa-3x mb-3" aria-hidden="true"></i>
              <h4 className="alert-heading">Ticket Raised Successfully!</h4>
              <p>We've received your request. Our support team will respond to <strong>{form.email}</strong> within 24 hours.</p>
              <button className="btn btn-outline-success mt-2" onClick={() => setSubmitted(false)}>
                Raise Another Ticket
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-white">

              <div className="mb-3">
                <label htmlFor="ticket-name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="ticket-name"
                  name="name"
                  className="form-control"
                  placeholder="Nithin Kamath"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="ticket-email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="ticket-email"
                  name="email"
                  className="form-control"
                  placeholder="nithin@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="ticket-category" className="form-label">Category</label>
                <select
                  id="ticket-category"
                  name="category"
                  className="form-select"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select a category --</option>
                  <option value="account">Account &amp; KYC</option>
                  <option value="funds">Funds &amp; Transfers</option>
                  <option value="trading">Trading &amp; Orders</option>
                  <option value="holdings">Holdings &amp; Reports</option>
                  <option value="security">Security &amp; Login</option>
                  <option value="charges">Brokerage &amp; Charges</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="ticket-subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="ticket-subject"
                  name="subject"
                  className="form-control"
                  placeholder="Brief description of your issue"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="ticket-description" className="form-label">Description</label>
                <textarea
                  id="ticket-description"
                  name="description"
                  className="form-control"
                  rows="5"
                  placeholder="Please describe your issue in detail..."
                  value={form.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary py-3 fs-5">
                  Submit Ticket
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;