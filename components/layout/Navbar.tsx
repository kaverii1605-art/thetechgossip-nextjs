
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

type MenuItem = {
  label: string;
  href: string;
  children?: MenuItem[];
};

// THE TECH GOSSIP RADAR MENU
const radarMenu: MenuItem[] = [
  {
    label: "Commerce & Sales",
    href: "/category/commerce-sales",
    children: [
      { label: "Affiliate Marketing & Management", href: "/category/affiliate-marketing-management" },
      { label: "Channel, Partner & Local Marketing", href: "/category/channel-partner-local-marketing" },
      { label: "Conversational Intelligence", href: "/category/conversational-intelligence" },
      { label: "Demand Generation", href: "/category/demand-generation" },
      { label: "Ecommerce", href: "/category/ecommerce" },
      { label: "Retail, Proximity & IoT Marketing", href: "/category/retail-proximity-iot-marketing" },
      { label: "Predictive Analytics", href: "/category/predictive-analytics" },
    ],
  },
  {
    label: "Content & Experience",
    href: "/category/content-experience",
    children: [
      { label: "Chatbots & Conversational AI", href: "/category/chatbots-conversational-ai" },
      { label: "CMS & Web Experience Management", href: "/category/cm-webexperience" },
      { label: "Customer Engagement", href: "/category/customer-engagement" },
      { label: "Content Marketing", href: "/category/content-marketing" },
      { label: "Mobile Apps", href: "/category/mobile-apps" },
      { label: "Digital Asset Management", href: "/category/digital-asset-management" },
      { label: "Email Marketing", href: "/category/email-marketing" },
      { label: "Interactive Content", href: "/category/intreactive-content" },
      { label: "Marketing Automation", href: "/category/marketing-automation" },
      { label: "Marketing Technology", href: "/category/marketing-technology" },
    ],
  },
  { label: "SEO", href: "/category/seo" },
  {
    label: "Data Management",
    href: "/category/data-management",
    children: [
      { label: "Audience/Marketing Data & Data Enhancement", href: "/category/audience-marketingdata" },
      { label: "Business/Customer Intelligence & Data Science", href: "/category/business-customerintelligence" },
      { label: "Customer Data Platform", href: "/category/customer-data-platform" },
      { label: "Data Analytics", href: "/category/data-analytics" },
      { label: "DMP", href: "/category/dmp" },
      { label: "iPaaS, Cloud/Data Integration & Tag Management", href: "/category/ipass-cloud-data-integration" },
    ],
  },
];

// THE TECH GOSSIP INSIGHTS MENU
const insightsMenu: MenuItem[] = [
  {
    label: "Advertising & Promotion",
    href: "/category/marketing",
    children: [
      { label: "Adtech", href: "/category/adtech" },
      { label: "Digital Marketing", href: "/category/digital-marketing" },
      { label: "Digital Advertising", href: "/category/digital-advertising" },
      { label: "Display & Programmatic Advertising", href: "/category/display-programatic-advertising" },
      { label: "Mobile Advertising", href: "/category/mobile-advertising" },
      { label: "Mobile Marketing", href: "/category/mobile-marketing" },
      { label: "Native/Content Advertising", href: "/category/native-content-advertising" },
      { label: "PPC", href: "/category/ppc" },
      { label: "PR", href: "/category/pr" },
      { label: "Performance Marketing", href: "/category/performane-marketing" },
      { label: "Search & Social Advertising", href: "/category/search-social-advertising" },
      { label: "Video Advertising", href: "/category/video-advertising" },
    ],
  },
  { label: "Interviews", href: "/category/customer-experience" },
  {
    label: "Infographics",
    href: "/category/marketing",
    children: [
      { label: "Analytics", href: "/category/adtech" },
      { label: "E-Learning", href: "/category/digital-marketing" },
      { label: "Audio", href: "/category/digital-advertising" },
    ],
  },
  {
    label: "Social & Relationships",
    href: "/category/social-realtionship",
    children: [
      { label: "ABM", href: "/category/abm" },
      { label: "Advocacy, Loyalty & Referrals", href: "/category/advocacy-loyalty-referrals" },
      { label: "CRM", href: "/category/crm" },
      { label: "Insurance", href: "/category/insurance" },
      { label: "Customer Experience, Service & Success", href: "/category/customer-experience-service-success" },
      { label: "Events, Meetings & Webinars", href: "/category/events-meetings-webinar" },
      { label: "Influencers", href: "/category/influencers" },
      { label: "Social Media Marketing & Monitoring", href: "/category/socialmeida-marketing" },
      { label: "Market Intelligence", href: "/category/market-intelligence" },
    ],
  },
  {
    label: "Banking",
    href: "/category/banking",
    children: [
      { label: "Payments", href: "/category/payments" },
      { label: "Security", href: "/category/security" },
      { label: "Blockchain", href: "/category/blockchain" },
      { label: "Investments", href: "/category/investments" },
      { label: "Crowdfunding", href: "/category/crowdfunding" },
    ],
  },
];

// AI COMPASS MENU
const aiMenu: MenuItem[] = [
  {
    label: "AI",
    href: "/category/ai",
    children: [
      { label: "Machine Learning", href: "/category/machine-learning" },
      { label: "HR Technology", href: "/category/hr-technology" },
      { label: "Advertising & Promotion", href: "/category/advertising-promotion" },
      { label: "Automation", href: "/category/automation" },
      { label: "Organization & Development", href: "/category/organization-development" },
      { label: "Technology", href: "/category/technology" },
      { label: "Information Technology", href: "/category/information-technology" },
      { label: "Trend Based", href: "/category/trend-based" },
    ],
  },
  {
    label: "Account Based Marketing",
    href: "/category/account-based-marketing",
    children: [
      { label: "Privacy and Regulations", href: "/category/privacy-regulations" },
      { label: "Apps for Business", href: "/category/apps-for-business" },
      { label: "B2B Data", href: "/category/b2b-data" },
      { label: "Behavioral Marketing", href: "/category/behavioural-marketing" },
      { label: "Brand Safety", href: "/category/brand-safety" },
      { label: "Cyber Security", href: "/category/cyber-security" },
      { label: "Platforms", href: "/category/platform" },
      { label: "Whitepapers", href: "/category/Whitepapers" },
    ],
  },
  {
    label: "People-Based Marketing",
    href: "/category/people-based-marketing",
    children: [
      { label: "Content Advertising", href: "/category/content-advertising" },
      { label: "Sales Analytics", href: "/category/sales-analytics" },
      { label: "Sales Automation, Enablement & Intelligence", href: "/category/sales-automation-enablement" },
      { label: "Social Commerce", href: "/category/social-commerce" },
      { label: "Ebooks", href: "/category/ebooks" },
      { label: "Sass", href: "/category/sass" },
      { label: "Healthtech", href: "/category/healthtech" },
      { label: "Resources", href: "/category/resources" },
      { label: "Networking", href: "/category/networking" },
      { label: "Sourcing", href: "/category/sourcing" },
    ],
  },
];

// DROPDOWN ARROW
const Chevron = ({ right = false }: { right?: boolean }) => (
  <svg
    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
      right ? "-rotate-90" : "group-hover:rotate-180"
    }`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

// RECURSIVE MENU ITEMS
function MenuItems({
  items,
  pathname,
}: {
  items: MenuItem[];
  pathname: string;
}) {
  return (
    <div className="p-2">
      {items.map((item) => {
        const active =
          pathname === item.href ||
          pathname.startsWith(`${item.href}/`);

        return (
          <div
            key={item.href + item.label}
            className="relative group/submenu"
          >
            <Link
              href={item.href}
              className={`flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-[14px] font-medium transition-all duration-200 ${
                active
                  ? "bg-[#078B8D]/10 text-[#078B8D]"
                  : "text-gray-800 hover:bg-[#078B8D]/10 hover:text-[#078B8D]"
              }`}
            >
              <span>{item.label}</span>

              {item.children && (
                <span className="text-gray-400">
                  <Chevron right />
                </span>
              )}
            </Link>

            {item.children && (
              <div
                className="
                  absolute left-full top-0 z-[70] pl-1
                  invisible pointer-events-none opacity-0
                  group-hover/submenu:visible
                  group-hover/submenu:pointer-events-auto
                  group-hover/submenu:opacity-100
                  group-focus-within/submenu:visible
                  group-focus-within/submenu:pointer-events-auto
                  group-focus-within/submenu:opacity-100
                  transition-opacity duration-150
                "
              >
                <div className="w-[310px] max-h-[75vh] overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-2xl">
                  <MenuItems
                    items={item.children}
                    pathname={pathname}
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// MAIN NAVIGATION DROPDOWN
function MainDropdown({
  label,
  items,
  active,
  pathname,
}: {
  label: string;
  items: MenuItem[];
  active: boolean;
  pathname: string;
}) {
  return (
    <div className="relative group/main">
      <button
        type="button"
        aria-haspopup="true"
        className={`nav-link flex items-center gap-2 ${
          active ? "nav-link-active" : ""
        }`}
      >
        {label}
        <Chevron />
      </button>

      <div
        className="
          absolute left-0 top-full z-[60] pt-1
          invisible pointer-events-none opacity-0
          group-hover/main:visible
          group-hover/main:pointer-events-auto
          group-hover/main:opacity-100
          group-focus-within/main:visible
          group-focus-within/main:pointer-events-auto
          group-focus-within/main:opacity-100
          transition-opacity duration-150
        "
      >
        <div className="w-[310px] rounded-xl border border-gray-100 bg-white shadow-2xl">
          <MenuItems items={items} pathname={pathname} />
        </div>
      </div>
    </div>
  );
}

// MAIN NAVBAR COMPONENT
export default function Navbar() {
  const pathname = usePathname();

  const isMenuActive = (items: MenuItem[]): boolean => {
    return items.some(
      (item) =>
        pathname === item.href ||
        pathname.startsWith(`${item.href}/`) ||
        (item.children ? isMenuActive(item.children) : false)
    );
  };

  const radarActive = isMenuActive(radarMenu);
  const insightsActive = isMenuActive(insightsMenu);
  const aiActive = isMenuActive(aiMenu);

  // SOCIAL MEDIA LINKS
  const socialLinks = [
    {
      label: "Facebook",
      href: "https://www.facebook.com/koiNetMediaITES",
      icon: <FaFacebookF />,
      style: "bg-[#1769E8]",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/koinetmedia/",
      icon: <FaInstagram />,
      style:
        "bg-gradient-to-br from-[#4F5BD5] via-[#D62976] to-[#FEDA75]",
    },
    {
      label: "X",
      href: "https://x.com/i/flow/login?redirect_after_login=%2FMediaKoinet",
      icon: <FaTwitter />,
      style: "bg-[#1DA1F2]",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/koinet-media/mycompany/verification/",
      icon: <FaLinkedinIn />,
      style: "bg-[#078B8D]",
    },
  ];

  return (
    <>
      {/* LOGO AND SOCIAL SECTION */}
      <header className="bg-[#F8F8FC]">
        <div className="mx-auto flex h-[90px] max-w-7xl items-center justify-between px-6">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/thetechgossip-logo.png"
              alt="The Tech Gossip"
              width={300}
              height={100}
              priority
              className="h-auto w-[200px]"
            />
          </Link>

          <ul className="m-0 flex list-none items-center gap-3 p-0">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-lg ${social.style}`}
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* NAVIGATION BAR */}
      <nav className="relative z-50 overflow-visible bg-gradient-to-r from-[#078B8D] via-[#078B8D] to-[#067779] shadow-md">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-5 px-6">

          {/* MAIN NAVIGATION */}
          <div className="flex flex-wrap items-center gap-7 font-semibold text-white">

            <Link
              href="/"
              className={`nav-link ${
                pathname === "/" ? "nav-link-active" : ""
              }`}
            >
              Home
            </Link>

            <Link
              href="/news"
              className={`nav-link ${
                pathname === "/news" || pathname.startsWith("/news/")
                  ? "nav-link-active"
                  : ""
              }`}
            >
              News
            </Link>

            <MainDropdown
              label="TheTechGossip Radar"
              items={radarMenu}
              active={radarActive}
              pathname={pathname}
            />

            <MainDropdown
              label="TheTechGossip Insights"
              items={insightsMenu}
              active={insightsActive}
              pathname={pathname}
            />

            <MainDropdown
              label="AI Compass"
              items={aiMenu}
              active={aiActive}
              pathname={pathname}
            />

            <Link
              href="/resources"
              className={`nav-link ${
                pathname === "/resources" ||
                pathname.startsWith("/resources/")
                  ? "nav-link-active"
                  : ""
              }`}
            >
              Resources
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex shrink-0 items-center gap-5">
            <Link
              href="/news"
              aria-label="Search news"
              className="text-white transition-all duration-300 hover:scale-110 hover:text-white/70"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </Link>

            <Link
              href="/contact"
              className="rounded-md border border-white/10 bg-[#0B1235] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#078B8D] hover:shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>

      {/* NAVBAR STYLES */}
      <style jsx>{`
        .nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding-top: 21px;
          padding-bottom: 21px;
          white-space: nowrap;
          font-size: 14px;
          color: white;
          transition: color 0.25s ease;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 12px;
          width: 0;
          height: 2px;
          background: white;
          border-radius: 5px;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after,
        .nav-link-active::after {
          width: 100%;
        }

        .nav-link:hover {
          color: #e5ffff;
        }

        .nav-link-active {
          color: white;
        }

        @media (max-width: 1100px) {
          nav > div {
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}
