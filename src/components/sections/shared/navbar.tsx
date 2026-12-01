"use client";

import * as SheetPrimitive from "@radix-ui/react-dialog";
import { Menu, XIcon, ChevronDown } from "lucide-react";
import React from "react";

import Container from "@/components/container";
import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Link } from "react-router-dom";

const servicePages = [
  {
    name: "Website Development",
    href: "/services/website-development-company-in-delhi/",
  },
  {
    name: "E-commerce Development",
    href: "/services/e-commerce-website-development",
  },
  {
    name: "SEO Optimization",
    href: "/services/seo-services-in-delhi",
  },
  {
    name: "Mobile App Development",
    href: "/services/mobile-app-development-in-delhi",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false);

  React.useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        ticking = false;
      });
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-20 md:h-24 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-full items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          aria-label="Maple Matrix homepage"
          className="flex items-center space-x-2 xl:w-[35%] md:w-[30%] w-fit"
        >
          <img
            src="/images/common/logo1.png"
            alt="Maple Matrix"
            width={160}
            height={40}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-10 w-40 object-contain"
          />
        </Link>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-11 w-11 items-center justify-center text-white"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>

            <SheetContent className="flex flex-col overflow-y-auto border-border bg-black">
              <SheetHeader className="flex flex-row items-center justify-between border-b border-white/10 pb-5">
                <SheetTitle>
                  <Link to="/" onClick={closeMobileMenu}>
                    <img
                      src="/images/common/logo1.png"
                      alt="Maple Matrix"
                      width={128}
                      height={32}
                      className="h-8 w-32 object-contain"
                    />
                  </Link>
                </SheetTitle>

                <SheetPrimitive.Close className="flex h-11 w-11 items-center justify-center rounded-md opacity-70 hover:opacity-100">
                  <XIcon className="size-5 text-white" />
                  <span className="sr-only">Close</span>
                </SheetPrimitive.Close>
              </SheetHeader>

              <div className="flex flex-col gap-2 px-2 py-6">
                <Link
                  to="/about"
                  onClick={closeMobileMenu}
                  className="block py-3 text-lg text-white transition-colors hover:text-primary"
                >
                  About
                </Link>

                {/* Mobile Services */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="flex w-full items-center justify-between py-3 text-lg text-white transition-colors hover:text-primary"
                  >
                    Services
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      mobileServicesOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-1 space-y-1 border-l border-white/10 pb-2 pl-3">
                        {servicePages.map((service) => (
                          <Link
                            key={service.href}
                            to={service.href}
                            onClick={closeMobileMenu}
                            tabIndex={mobileServicesOpen ? 0 : -1}
                            className="block rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-white"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact */}
                <div className="mt-3 border-t border-white/10 pt-5">
                  <Button asChild className="w-full rounded-full">
                    <Link to="/contact" onClick={closeMobileMenu}>
                      Contact Us
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Navigation */}
        <NavigationMenu className="mx-auto hidden lg:block">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/about"
                  className="px-4 py-2 text-white transition-colors hover:text-primary"
                >
                  About
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent text-white hover:bg-transparent hover:text-primary data-[state=open]:bg-transparent">
                Services
              </NavigationMenuTrigger>

              <NavigationMenuContent>
                <div className="w-[260px] bg-background p-5">
                  <div className="space-y-1">
                    {servicePages.map((service) => (
                      <NavigationMenuLink asChild key={service.href}>
                        <Link
                          to={service.href}
                          className="block rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none"
                        >
                          {service.name}
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop Contact */}
        <div className="hidden w-fit items-center justify-end gap-2 md:w-[30%] xl:w-[35%] lg:flex">
          <Button asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
