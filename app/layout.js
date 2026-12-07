import "./globals.css";

export const metadata = {
  title: "FitSpace — Gym Membership",
  description: "Platform gym membership dengan paket Trial dan Premium."
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
