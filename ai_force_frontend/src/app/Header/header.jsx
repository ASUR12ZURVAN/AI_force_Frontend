import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import "@/app/Header/header.css" // Make sure to include your CSS file

export default function Header() {
  return (
    <header className="w-full border-b bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between py-5 px-8">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide text-gray-800">
          Language Agnostic Chatbot
        </div>

        {/* Navigation */}
        <NavigationMenu>
          <NavigationMenuList className="flex gap-8 text-lg font-medium text-gray-700">
            {/* Services */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="px-4 py-2 hover:text-gray-900">
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-6 min-w-[220px]">
                <ul className="grid gap-3">
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Web Development
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Mobile Apps
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      AI & Automation
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Cloud Solutions
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* About */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="px-4 py-2 hover:text-gray-900">
                About
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-6 min-w-[220px]">
                <ul className="grid gap-3">
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Our Team
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Careers
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Partners
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Resources */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="px-4 py-2 hover:text-gray-900">
                Resources
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-6 min-w-[220px]">
                <ul className="grid gap-3">
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Blog
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Case Studies
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Tutorials
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      FAQs
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Contact */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="px-4 py-2 hover:text-gray-900">
                Contact
              </NavigationMenuTrigger>
              <NavigationMenuContent className="p-6 min-w-[220px]">
                <ul className="grid gap-3">
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Support
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Sales
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink className="hover-bg relative px-3 py-2 rounded-md">
                      Locations
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  )
}
