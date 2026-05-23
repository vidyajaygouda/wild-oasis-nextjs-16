import { Geist, Geist_Mono } from "next/font/google";
import "./_styles/globals.css";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template: " %s / Wild oasis",
    default: "Welcom / Wild Oasis"
  },
  description: "Info about various hotels",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-primary-950 text-primary-100 min-h-screen flex flex-col">
        <Header/>
        <div className="flex-1 py-12 px-5 grid">
          <main className="max-w-7xl  mx-auto w-full">
            <ReservationProvider>
              {children}
            </ReservationProvider>
            </main>
        </div>
      </body>
    </html>
  );
}
