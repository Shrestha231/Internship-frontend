import React from "react";
// import PublicNavbar from "../components/PublicNavbar";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
        {/* <PublicNavbar   />   */}

      {/* Header */}
      <section className="bg-blue-900 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="max-w-3xl mx-auto text-blue-100">
          Have questions or need support? Reach out to Intern Mitra and we’ll be
          happy to assist you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        {/* Left Info */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Intern Mitra is designed to support students, industries, and
            administrators under the PM Internship Scheme.  
            For any queries related to internships, registration, or technical
            issues, feel free to contact us.
          </p>

          <div className="space-y-4 text-gray-700">
            <p><strong>Email:</strong> support@internmitra.in</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Address:</strong> Ministry of Corporate Affairs, New Delhi, India</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message here..."
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition"
            >
              Submit
            </button>
          </form>
        </div>

      </section>

      {/* Footer Note */}
      <section className="py-10 text-center text-gray-600">
        <p>
          We aim to respond to all queries within 24–48 hours.
        </p>
      </section>

    </div>
  );
};

export default Contact;