"use client";

export default function Home() {
  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-between px-6 sm:px-12 overflow-x-hidden">
      <Nav name="Faradis" navItems={navItems} />
      <Heroes />
      <Experiences />
    </main>
  );
}

// Navbar
import { Menu, X, Download } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const Nav = ({
  name,
  navItems,
}: {
  name: string;
  navItems: Array<{ name: string; href: string }>;
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 w-full max-w-screen z-10 py-3">
      <div className="container mx-auto px-6 py-2 flex items-center justify-between">
        <Link
          className={`text-xl font-bold ${isMenuOpen ? "text-foreground z-10" : "text-foreround"} sm:text-foreground`}
          href="/"
        >
          {name} <span className="text-gray-500">Portfolio</span>
        </Link>

        <ul
          className={`${isMenuOpen ? "flex flex-col sm:flex-row justify-center fixed m y-52 text-center w-full top-0 sm:w-fit left-0 bg-gray-100/80 text-foreground rounded-xl h-full sm:h-fit sm:bg-transparent" : "hidden"} sm:text-foreground sm:static sm:flex gap-6`}
        >
          {navItems.map((item) => (
            <li key={item.href} className="m-0 w-full">
              <a
                href={item.href}
                className="text-6xl font-bold sm:text-lg text-white-700 hover:text-white-900"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <Menu
          className={`sm:hidden ${isMenuOpen ? "hidden" : "block"} cursor-pointer text-foreground`}
          onClick={toggleMenu}
        />
        <X
          className={`sm:hidden ${isMenuOpen ? "block" : "hidden"} cursor-pointer z-50 text-foreground`}
          onClick={toggleMenu}
        />
      </div>
    </nav>
  );
};

// Heroes
import { Button } from "@/components/ui/button";
import Image from "next/image";

const Heroes = () => {
  return (
    <>
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-start pt-32 sm:p-0r w-full relative"
      >
        <div className="absolute left-0 bottom-16">
          <h2 className="sm:text-xl md:text-4xl">Welcome to My Portfolio</h2>
          <p className="text-4xl sm:text-6xl md:text-8xl font-bold before:content-['Faradis Yulianto']">Faradis Yulianto</p>
        </div>
        <div className="flex w-full flex-col-reverse sm:flex-row items-start justify-start gap-12">
          <div className="">
            <div className="text-xl sm:text-2xl font-medium text-gray-500 w-3/4 sm:max-w-2xl">
              A Software Engineering students at{" "}
              <span className="text-foreground">Gadjah Mada University</span>,{" "}
              <br />
              Currently specializing{" "}
              <span className="text-foreground">FrontEnd Development</span>,
              with a passion for crafting engaging user experiences. <br />
            </div>
            <Button
              className="mt-4 rounded-full cursor-pointer"
              variant="outline"
            >
              <Download /> View My Work
            </Button>
          </div>
          <div className="absolute w-82 h-128 rotate-12 -right-12 sm:right-12 bottom-12 sm:-translate-y-1/2 sm:top-1/2 -z-1 blur-sm opacity-30 xl:blur-none xl:opacity-100">
            <Image
              src="/profile/image.jpg"
              alt="Hero Image"
              className="object-cover rounded-4xl"
              fill={true}
            />
          </div>
        </div>
      </section>
    </>
  );
};

const Experiences = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center">
      <h2 className="text-4xl font-bold">About Me</h2>
    </section>
  );
}
