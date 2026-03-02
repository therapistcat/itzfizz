import "./globals.css";

export const metadata = {
  title: "Scroll-Driven Hero Section Animation",
  description: "GSAP-powered hero section with smooth intro and scroll-linked animation."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
