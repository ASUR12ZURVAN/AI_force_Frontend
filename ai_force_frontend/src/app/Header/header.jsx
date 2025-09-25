"use client";

import { useEffect } from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import "@/app/Header/header.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/authContext";

export default function Header() {
  const pathname = usePathname();
  const { isAuthenticated, checkAuth, logout } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 shadow-md backdrop-blur-md dark:bg-gray-900/80">
      <div className="container mx-auto flex items-center justify-between py-4 px-8">
        {/* Logo/Title */}
        <Link href="/">
          <div className="text-2xl font-extrabold tracking-wide text-gray-800 dark:text-gray-100">
            Language Agnostic Chatbot
          </div>
        </Link>

        {/* Navigation */}
        <NavigationMenu>
          <NavigationMenuList className="flex gap-4 md:gap-8 text-lg font-medium text-gray-700 dark:text-gray-300">
            <NavigationMenuLink asChild>
              <Link
                href="/chatbot"
                className={`rounded-md px-4 py-2 hover:text-gray-900 dark:hover:text-gray-100 ${
                  pathname === "/chatbot"
                    ? "font-bold text-gray-900 dark:text-gray-100"
                    : ""
                }`}
              >
                Chatbot
              </Link>
            </NavigationMenuLink>
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="rounded-md bg-red-500 px-4 py-2 text-white transition-colors duration-300 hover:bg-red-600"
              >
                Logout
              </button>
            ) : (
              <>
                <NavigationMenuLink asChild>
                  <Link
                    href="/login"
                    className={`rounded-md px-4 py-2 hover:text-gray-900 dark:hover:text-gray-100 ${
                      pathname === "/login"
                        ? "font-bold text-gray-900 dark:text-gray-100"
                        : ""
                    }`}
                  >
                    Login
                  </Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link
                    href="/signup"
                    className={`rounded-md px-4 py-2 hover:text-gray-900 dark:hover:text-gray-100 ${
                      pathname === "/signup"
                        ? "font-bold text-gray-900 dark:text-gray-100"
                        : ""
                    }`}
                  >
                    Sign Up
                  </Link>
                </NavigationMenuLink>
              </>
            )}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}
