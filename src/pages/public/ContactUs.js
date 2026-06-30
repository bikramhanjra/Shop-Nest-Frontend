import { useSelector, useDispatch } from "react-redux";
import { setMailer, resetMail } from "../../redux/mail/mailSlice";
import api from "../../api/axiosInstance";
import { snackbarOpen} from "../../redux/user/snackbarSlice";

export default function Contact() {
  const mail = useSelector((state) => state.mail.mailDetails);
  const dispatch = useDispatch();

  const handleOpen = (message) => {
    dispatch(snackbarOpen({ message: message }));
  };


  const handleMail = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/mail", mail);
      const data = response.data;
      if (data.success === true) {
        handleOpen(data.message);
        setTimeout(() => {
          dispatch(resetMail());
        }, 1000);
      }
    } catch (err) {
      if (err?.errors) {
        handleOpen(err.errors[0].msg);
      } else {
        handleOpen("Something went Wrong");
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setMailer({ name: name, value: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg grid md:grid-cols-2 overflow-hidden">
        <div
          className=" text-white p-8 flex flex-col justify-center"
          style={{
            background: "linear-gradient(135deg, #111827, #374151)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
        >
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
          <h3 className="text-2xl font-semibold mb-6 !text-[#111827]">
            Send Message
          </h3>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              value={mail.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-grey-900"
            />

            <input
              type="email"
              placeholder="Your Email"
              name="email"
              value={mail.email}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-grey-900"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              name="message"
              value={mail.message}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-grey-900"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-xl hover:bg-green-700"
              style={{
                background: "linear-gradient(135deg, #111827, #374151)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
              onClick={handleMail}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
