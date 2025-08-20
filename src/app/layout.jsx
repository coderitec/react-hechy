import { Playwrite_AR } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const play =Playwrite_AR({
  weight:['400'],
  subsets: ["latin"],

});

export const metadata = {
  title: "Learning React App",
  description: "Everything React and Next Framework",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={play.className}
      >  
      <Navbar />
      <div className="min-h-screen">

        {children}
      </div>

      <Footer />  
      </body>
    </html>
  );
}
