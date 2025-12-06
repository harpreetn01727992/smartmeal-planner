import "../styles/globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "SmartMeal Planner",
  description: "Meal planning made easy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "20px" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
