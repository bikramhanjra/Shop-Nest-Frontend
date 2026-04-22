export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg grid md:grid-cols-2 overflow-hidden">
        {/* LEFT INFO */}
        <div className="bg-black text-white p-8 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-4">Contact ShopNest</h2>
          <p className="mb-6 ">
            Have questions, feedback, or need help? We’d love to hear from you.
          </p>

          <div className="space-y-3">
            <p>📍Punjab, India</p>
            <p>📧 support@shopnest.com</p>
            <p>📞 +91 13131 31313</p>
          </div>
        </div>

        <div className="p-8">
          <h3 className="text-2xl font-semibold mb-6">Send Message</h3>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-xl hover:bg-green-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
