"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Sparkles, Instagram, Facebook, Clock } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-green-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className=" p-2 rounded-lg group-hover:rotate-12">
                  <Image
                              src="/logo3cist.png"
                              alt="Logo"
                              width={60}
                              height={60}
                              className="transition-transform duration-300  group-hover:rotate-12"/>
              </div>
              <div className="flex flex-col items-center justify-center">
     <span className="text-2xl font-bold">Nordic Pearl AB</span>
                <span className="text-md font-light tracking-wide text-center text-gray-300">
                  - Städning -
                </span>
                <span className="text-md font-light hidden md:block tracking-wide text-center text-gray-300">
                  Organisationsnummer: 559577-5700
                </span>
              </div>
         
            </div>
             <div className="text-md font-light text-start tracking-wide mb-3 text-center md:hidden text-gray-300">
                  Organisationsnummer: 559577-5700
                </div>
                
            <p className="text-blue-100 mb-4">
              Din partner för professionell städning. Vi gör ditt hem eller kontor skinande rent med omsorg och precision.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Snabblänkar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-blue-100 hover:text-white transition-colors">
                  Hem
                </Link>
              </li>
                <li>
                <Link href="/About" className="text-blue-100 hover:text-white transition-colors">
                  Om Oss
                </Link>
              </li>
              {/* <li>}
              <li>
                <Link href="/Services" className="text-blue-100 hover:text-white transition-colors">
                  Tjänster
                </Link>
              </li> */}
              
              <li>
                <Link href="/Pricing" className="text-blue-100 hover:text-white transition-colors">
                  Tjänster
                </Link>
              </li>
              <li>
                <Link href="/Contact" className="text-blue-100 hover:text-white transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontakta Oss</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-blue-300" />
                <a
                  href="tel:+46737826923"
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  +46 73 782 69 23
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-blue-300" />
                <a
                  href="mailto:info@nordicparla.com"
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  info@nordicparla.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />
                <span className="text-blue-100">Larsbergsvägen 11, 181 38 Lidingö</span>
              </li>
              <li className="flex items-start space-x-2">
                <Clock className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />
                <span className="text-blue-100">Mån-Fre: 8:00-17:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-blue-700 mt-8 pt-8">
          <div className="flex justify-center items-center space-x-6 mb-6">
            <a
              href="https://instagram.com/nordicpearlab"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-200 hover:text-white transition-colors transform hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61588101928595&mibextid=wwXIfr&rdid=y63wpIvTxJdqkxaF&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1L4vYgUQ3j%2F%3Fmibextid%3DwwXIfr#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-200 hover:text-white transition-colors transform hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6" />
            </a>
          </div>

          <p className="text-blue-200 text-center">
            © {new Date().getFullYear()} Nordic Pearl. Alla rättigheter förbehållna.
          </p>
          <p className="text-blue-200 text-center">
            Created by <a href="https://www.linkedin.com/in/mihailo-terzic/" className=" hover:text-white">TE Studio</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
