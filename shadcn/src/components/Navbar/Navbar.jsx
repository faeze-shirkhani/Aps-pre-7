import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

// Navbar/index.jsx
export default function Navbar() {
  return (
    <header className="container-section flex justify-center items-center">
      <section className="flex justify-between items-center w-full">
        {/* ۱. منوی موبایل (سمت چپ در موبایل - در دسکتاپ مخفی) */}
        <div className="md:hidden flex justify-between w-full">
          <MobileNav /> 
        </div>

        {/* ۲. لوگو (در موبایل سمت راست می‌افتد چون آیتم وسطی مخفی است) */}
       

        {/* ۳. منوی دسکتاپ (سمت راست در دسکتاپ - در موبایل مخفی) */}
        <div className="hidden md:flex justify-between flex-1 items-center">
          <DesktopNav />
        </div>
      </section>
    </header>
  );
}
