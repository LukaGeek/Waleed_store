import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { FaTelegram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-orange-500 backdrop-blur-md bg-black/40 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h2 className="text-xl font-bold text-orange-500 mb-3">
            Waleedvipcheats
          </h2>
          <p className="text-sm text-gray-300 leading-6">
            Trusted store for digital products, safe accounts, and tools with
            instant delivery.
          </p>
        </div>

        <div>
          <h3 className="text-orange-500 text-lg font-semibold mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {["Home", "Products", "About Us", "Contact"].map((link) => (
              <li key={link}>
                <Link
                  href={`/${
                    link === "Home" ? "" : link.toLowerCase().replace(" ", "")
                  }`}
                  className="transition-colors duration-300 hover:text-orange-400"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-orange-500 text-lg font-semibold mb-3">
            Support
          </h3>
          <ul className="space-y-2 text-sm">
            {["FAQ", "Terms & Conditions", "Privacy Policy", "Help Center"].map(
              (link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase().replace(/\s/g, "")}`}
                    className="transition-colors duration-300 hover:text-orange-400"
                  >
                    {link}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h3 className="text-orange-500 text-lg font-semibold mb-3">
            Follow Us
          </h3>
          <div className="flex space-x-3">
            <Link
              href="https://t.me/alxcheatsofficial"
              className="transition-transform transform hover:scale-110 hover:drop-shadow-[0_0_8px_rgb(14,165,233)]"
              target="_blank"
            >
              <FaTelegram className="w-8 h-8 text-cyan-500" />
            </Link>
            <Link
              href="https://wa.me/+923351342892"
              className="transition-transform transform hover:scale-110 hover:drop-shadow-[0_0_8px_rgb(37,211,102)]"
              target="_blank"
            >
              <FaWhatsapp className="w-8 h-8 text-green-500" />
            </Link>
          </div>
        </div>
      </div>

      <Separator className="border-gray-700" />

      <div className="py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Waleedvipcheats. All rights reserved.
      </div>
    </footer>
  );
}
