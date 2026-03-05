import "./globals.css";

export const metadata = {
  title: "Arc Reactor Energy Panel | S.H.I.E.L.D.",
  description:
    "Real-time Arc Reactor monitoring dashboard — power output, plasma containment, and reactor node management.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
