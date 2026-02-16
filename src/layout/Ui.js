import Navbar from "./Navbar";
import Footer from "./Footer";
export default function Ui({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
