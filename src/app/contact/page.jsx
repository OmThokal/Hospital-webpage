

const Contact = () => {
  return (
    <div>
     
      

      {/* Contact Form Section */}
      <div className="container my-5">
        <h2 className="text-center text-primary mb-4">Contact Us</h2>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <form /* Replace this with your backend endpoint or handler */>
              {/* Name */}
              <div className="mb-3">
                <label htmlFor="firstname" className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="firstname"
                  name="firstname"
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Mobile Number */}
              <div className="mb-3">
                <label htmlFor="mobno" className="form-label">Mobile Number</label>
                <input
                  type="tel"
                  className="form-control"
                  id="mobno"
                  name="mobno"
                  placeholder="Enter your mobile number"
                  required
                />
              </div>

              {/* Message */}
              <div className="mb-3">
                <label htmlFor="msg" className="form-label">Message</label>
                <textarea
                  className="form-control"
                  id="msg"
                  name="msg"
                  rows="4"
                  placeholder="Enter your message"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
