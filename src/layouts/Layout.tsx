import Footer from "./Footer";
import Header from "./Header";

import { Outlet } from "react-router-dom";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import ScrollToTopButton from "@/components/ScrollToTopButton";

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#feece0] dark:bg-[#050315] text-[#111827] dark:text-slate-100">
      <ScrollProgressBar />
      <Header />
      <main className="grow w-full pt-8 md:pt:20 ">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
