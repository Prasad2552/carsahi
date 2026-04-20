import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "CarSahi — The right car, answered.",
  description:
    "CarSahi is a decision-making platform for Indian car buyers. Answer a few honest questions, get three confident recommendations — and the trade-offs nobody else mentions.",
  keywords: [
    "car recommendation india",
    "which car to buy india",
    "best car under 10 lakhs",
    "best suv india",
    "car advisor india",
  ],
  openGraph: {
    title: "CarSahi — The right car, answered.",
    description:
      "Answer a few honest questions. Get three confident car recommendations — tailored to Indian roads, budgets and driving reality.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
