import { useSelector, useDispatch } from "react-redux";
import { setMailer, resetMail } from "../redux/mail/mailSlice";
import api from "../api/axiosInstance";
import { snackbarOpen, snackbarClose } from "../redux/user/snackbarSlice";
import Snackbar from "@mui/material/Snackbar";

export default function Contact() {
  const mail = useSelector((state) => state.mail.mailDetails);
  const snackbar = useSelector((state) => state.snackbar.snackbar);
  const dispatch = useDispatch();

  const handleOpen = (message) => {
    dispatch(snackbarOpen({ message: message }));
  };

  const handleClose = () => {
    dispatch(snackbarClose());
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
      <Snackbar
        anchorOrigin={{
          vertical: snackbar.vertical,
          horizontal: snackbar.horizontal,
        }}
        open={snackbar.open}
        onClose={handleClose}
        message={snackbar.message}
        key={snackbar.vertical + snackbar.horizontal}
        autoHideDuration={5000}
      />
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg grid md:grid-cols-2 overflow-hidden">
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
              name="name"
              value={mail.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              name="email"
              value={mail.email}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              name="message"
              value={mail.message}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-xl hover:bg-green-700"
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
