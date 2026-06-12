import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import NavigationLoader from "./NavigationLoader";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <NavigationLoader />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
