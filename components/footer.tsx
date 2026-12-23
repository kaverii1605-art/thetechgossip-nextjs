
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/koinet-media/",
      Icon: FaLinkedinIn,
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/koiNetMediaITES",
      Icon: FaFacebookF,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/koinetmedia/",
      Icon: FaInstagram,
    },
    {
      label: "X",
      href: "https://x.com/MediaKoinet",
      Icon: FaTwitter,
    },
  ];

  return (
    <footer className="relative mt-0 overflow-hidden border-t border-[#13A29D]/30 bg-[linear-gradient(110deg,_#061C4A_0%,_#07547A_55%,_#13A29D_100%)] text-white">

      {/* Decorative gradient shades */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-[400px] w-[400px] rounded-full bg-[#0BC6B5]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[350px] w-[350px] rounded-full bg-[#087BC1]/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1740px] gap-12 px-5 py-14 md:grid-cols-[1.15fr_1fr_0.9fr] md:px-8 md:py-8">

        {/* About / Logo */}
        <div className="min-w-0">
          <Link href="/" className="inline-block">
            <Image
              src="/images/TheTechGossip Teal and White Logo-1.png"
              alt="TheTechGossip"
              width={420}
              height={110}
              className="h-auto w-[260px] object-contain"
            />
          </Link>

          <p className="mt-6 max-w-xl text-[15px] leading-8 text-white/85">
            A digital publication covering the latest developments at the
            intersection of marketing, technology and business. Explore
            industry news, expert insights, interviews and more.
          </p>

          {/* Social Media */}
          <div className="mt-7 flex flex-wrap gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0BC6B5] hover:bg-[#0BC6B5] hover:text-[#061C4A]"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Other Publications */}
        <div className="border-l-0 border-white/20 md:border-l md:pl-10">
          <h2 className="text-xl font-extrabold tracking-wide text-white">
            Our Other Publications
          </h2>

          <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#0BC6B5] to-[#13A29D]" />

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
            Explore our network of industry-focused publications and
            platforms.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 text-sm font-semibold">
            <a
              href="https://b2btechbyte.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-white/90 transition-colors hover:text-[#0BC6B5]"
            >
              B2B Tech Byte
            </a>
          </div>
        </div>

        {/* Company Links */}
        <div className="border-l-0 border-white/20 md:border-l md:pl-10">
          <h2 className="text-xl font-extrabold tracking-wide text-white">
            Company
          </h2>

          <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#0BC6B5] to-[#13A29D]" />

          <div className="mt-7 flex flex-col gap-5 text-sm font-semibold">
            <Link
              href="/contact"
              className="w-fit text-white/85 transition-all hover:translate-x-1 hover:text-[#0BC6B5]"
            >
              Contact Us
            </Link>

            <Link
              href="/resources"
              className="w-fit text-white/85 transition-all hover:translate-x-1 hover:text-[#0BC6B5]"
            >
              Resources
            </Link>

            <Link
              href="/contact"
              className="w-fit text-white/85 transition-all hover:translate-x-1 hover:text-[#0BC6B5]"
            >
              Advertise With Us
            </Link>
          </div>
        </div>

      </div>

      {/* Copyright Section */}
      <div className="relative border-t border-white/15 bg-[#061C4A]/25">
        <div className="mx-auto flex max-w-[1740px] flex-col justify-between gap-4 px-5 py-5 text-xs font-medium text-white/70 md:flex-row md:items-center md:px-8">

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/contact" className="transition-colors hover:text-[#0BC6B5]">
              Terms of Use
            </Link>

            <Link href="/contact" className="transition-colors hover:text-[#0BC6B5]">
              Privacy Policy
            </Link>

            <Link href="/contact" className="transition-colors hover:text-[#0BC6B5]">
              Copyright Policy
            </Link>

            <Link href="/contact" className="transition-colors hover:text-[#0BC6B5]">
              Cookie Policy
            </Link>
          </div>

          <p>
            © {new Date().getFullYear()} TheTechGossip. All rights reserved.
          </p>

        </div>
      </div>

    </footer>
  );
}
