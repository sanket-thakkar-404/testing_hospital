import { ReactNode } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 ">{children}</main>
    <Footer />
  </div>
);

export default Layout;
