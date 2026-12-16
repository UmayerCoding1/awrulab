"use client";
import { Logo } from "./logo";
import Link from "next/link";
import { IconGithub, IconLinkdine, IconX, UserIconSvg } from "./svg";
import ThemeToggle from "./theme-toggle";
import { cn } from "@/lib/utils";
import { PrimaryButton } from "./primary-button";
import { usePathname, useRouter } from "next/navigation";
import { CreditCard, LayoutPanelTop, LogOut, LucideIcon, Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuthStore } from "@/store/auth.store";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { authApis } from "@/api/auth.api";


interface PrivateRoutesList { title: string, href: string, icon: LucideIcon };

export const Navbar = () => {
  const [openMovileNav, setOpenMovileNav] = useState(false);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, clearAuth } = useAuthStore();
  const router = useRouter();

  const Navlist: { title: string; href: string }[] = [
    { title: "Projects", href: "/projects" },
    { title: "Services", href: "/services" },
    // { title: 'Pricing', href: '/pricing' },
    { title: "Templates", href: "/templates" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
    { title: "Test", href: "/test" },
  ];

  const privateRroutes: PrivateRoutesList[] = [
    {
      title: 'Dashboard',
      href: '/u/dashboard',
      icon: LayoutPanelTop
    },
    {
      title: 'Orders',
      href: '/u/dashboard/orders',
      icon: ShoppingBag
    },
    {
      title: 'Billing',
      href: '/u/dashboard/billing',
      icon: CreditCard
    }
  ]

  const socialItems = [
    {
      icon: <IconX />,
      href: "/",
    },
    {
      icon: <IconLinkdine />,
      href: "/",
    },
    {
      icon: <IconGithub />,
      href: "/",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);



  useEffect(() => {
    if (openMovileNav) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [openMovileNav]);

  const notShowNavbarInRoute = ["/dashboard" , '/u/dashboard'];


  const handleLogout = async () => {
    await authApis.logout();
    clearAuth()
  }

  if (notShowNavbarInRoute.some((route) => pathname?.startsWith(route))) {
    return null;
  }

  return (
    <>
      <header
        className={cn(
          "border-b w-full h-16 md:h-18",
          "bg-white dark:bg-neutral-900",
          "transition-all duration-300 sticky top-0 z-999",
        )}
      >
        <nav className="flex items-center justify-between px-2  py-3">
          <div className="flex items-center gap-2">
            <Logo className="hidden md:block" />
            <Logo className="md:hidden" type="icon" />

            <div className=" items-center  mt-1 hidden md:flex">
              {Navlist.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className={cn(
                    "text-[10.5px] font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50 px-4 py-2 rounded-lg ",
                    pathname === item.href &&
                    "bg-neutral-200/50 dark:bg-neutral-700/50 text-black dark:text-white",
                  )}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 md:gap-2">
            <div className="flex h-11 w-fit overflow-hidden rounded-lg border border-neutral-300">
              {socialItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "px-2 flex items-center justify-center bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 cursor-pointer",
                    index > 0 &&
                    "border-l border-neutral-300 dark:border-neutral-700",
                  )}
                >
                  {item.icon}
                </Link>
              ))}

              <div className="px-3 flex items-center justify-center border-l border-neutral-300 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 ">
                <ThemeToggle />
              </div>
            </div>

            {user ?
              <DropdownMenu >
                <DropdownMenuTrigger render={<PrimaryButton variant="outline" className="h-12 min-h-12">
                  <UserIconSvg /> <span className="text-neutral-600">{user?.name.slice(0, 6)}...</span>
                </PrimaryButton>} />

                <DropdownMenuContent className={'w-fit py-4 px-4'} align="center">
                  <DropdownMenuGroup>
                    <div className="flex items-center gap-2">
                      <UserIconSvg />
                      <div>
                        <h2 className="text-lg font-semibold">{user?.name}</h2>
                        <p className="text-xs text-neutral-500">{user?.email}</p>
                      </div>
                    </div>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <div>
                      {privateRroutes.map((item: PrivateRoutesList, i: number) => {
                        return <DropdownMenuItem onClick={() => router.push(item.href)} key={i} className={'cursor-pointer'}>
                          <item.icon className="text-neutral-500" strokeWidth={2} />
                          <p className="text-[12px] text-neutral-500">{item.title}</p>
                        </DropdownMenuItem>
                      })}
                    </div>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuItem onClick={() => handleLogout()} className={'cursor-pointer'}>
                      <LogOut />
                      <p>Logout</p>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              : <PrimaryButton
                variant="outline"
                className="hidden md:block border-none"
                onClick={() => router.push("/login")}
              >
                Login
              </PrimaryButton>}
            <PrimaryButton
              onClick={() => router.push('/contact')}
              className="hidden md:block h-12 min-h-12">
              Get Started
            </PrimaryButton>
            <Menu
              className="md:hidden"
              onClick={() => setOpenMovileNav(!openMovileNav)}
            />
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {openMovileNav && (
          <motion.div
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 200 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-neutral-900 absolute inset-0 w-screen h-screen top-0 p-5 space-y-8 z-200"
          >
            <div className="flex justify-between">
              <Logo className="md:hidden" type="icon" />
              <X
                className="md:hidden"
                onClick={() => setOpenMovileNav(false)}
                size={16}
              />
            </div>
            <div className="flex flex-col justify-between  h-[calc(100vh-5rem)] mt-4">
              <div className="flex flex-col border-t border-neutral-200 dark:border-neutral-600 gap-2">
                {Navlist.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className={cn(
                      "text-[12px] font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50 px-4 py-2 rounded-lg ",
                      pathname === item.href &&
                      "bg-neutral-200/50 dark:bg-neutral-700/50 text-black dark:text-white",
                    )}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-2 border-t border-neutral-200 dark:border-neutral-600 pt-3">
                <PrimaryButton className="w-full border" variant="outline">
                  Login
                </PrimaryButton>
                <PrimaryButton className="w-full">Get Started</PrimaryButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
