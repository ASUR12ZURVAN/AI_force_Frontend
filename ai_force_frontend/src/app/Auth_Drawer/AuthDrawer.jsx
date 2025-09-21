"use client"

import React, { useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  DrawerFooter,
} from "@/components/ui/drawer";

const AuthDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = () => setIsOpen(true);
  const closeDrawer = () => setIsOpen(false);

    return (
    <div className="flex justify-centre w-fit mx-auto my-auto">
          {/* Trigger Button */}
    
      <button
        onClick={openDrawer}
        className="px-6 py-3 bg-gray-700 text-white rounded hover:bg-gray-600 text-lg font-semibold "
      >
        Login / Sign Up
      </button>

      {/* Drawer Component */}
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle className="text-2xl">Welcome!</DrawerTitle>
            <DrawerDescription className="text-gray-600 text-lg">
              Choose to either login or create a new account.
            </DrawerDescription>
            <DrawerClose
              onClick={closeDrawer}
              className="text-gray-800 hover:text-gray-500 text-lg"
            >
              X
            </DrawerClose>
          </DrawerHeader>

          {/* Drawer Body */}
          <div className="p-4 flex flex-col gap-3">
            <input
              type="text"
              placeholder="Username or Email"
              className="w-full p-3 border rounded text-lg"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded text-lg"
            />
          </div>

          <DrawerFooter className="flex justify-between gap-3">
            {/* Login Button */}
            <button
              onClick={() => alert("Logging in...")}
              className="flex-1 px-4 py-3 bg-gray-800 text-white rounded hover:bg-gray-700 text-lg font-semibold"
            >
              Login
            </button>

            {/* Sign Up Button */}
            <button
              onClick={() => alert("Signing up...")}
              className="flex-1 px-4 py-3 bg-gray-600 text-white rounded hover:bg-gray-500 text-lg font-semibold"
            >
              Sign Up
            </button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default AuthDrawer;
