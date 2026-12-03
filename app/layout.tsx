import TopBar from "@/components/layout/TopBar";
import "./globals.css";
import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
       <body>
        {/* <TopBar /> */}
        <Header />
        {/* <Navbar /> */}

        <main>{children}</main>
      
  <Footer />
</body>
       
    </html>
  );
}