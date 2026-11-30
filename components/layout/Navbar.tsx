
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

const Chevron = ({ right = false }: { right?: boolean }) => (
  <svg
    className={`w-4 h-4 transition-transform duration-300 ${
      right ? "-rotate-90" : "group-hover:rotate-180"
    }`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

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
              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-[14px] font-medium transition-all duration-200 ${
                active
                  ? "text-[#078B8D] bg-[#078B8D]/10"
                  : "text-gray-800 hover:text-[#078B8D] hover:bg-[#078B8D]/10"
              } hover:translate-x-1`}
            >
              <span>{item.label}</span>
              {item.children && (
                <span className="text-gray-400">
                  <Chevron right />
                </span>
              )}
            </Link>

            {item.children && (
              <div className="absolute left-full top-0 pl-2 hidden group-hover/submenu:block z-[70]">
                <div className="w-[310px] max-h-[75vh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-gray-100 animate-dropdown">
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
    <div className="relative group">
      <button
        type="button"
        className={`nav-link flex items-center gap-2 ${
          active ? "nav-link-active" : ""
        }`}
      >
        {label}
        <Chevron />
      </button>

      <div className="absolute left-0 top-full pt-3 hidden group-hover:block z-50">
        <div className="w-[310px] max-h-[75vh] overflow-y-auto bg-white rounded-xl shadow-2xl border border-gray-100 animate-dropdown">
          <MenuItems items={items} pathname={pathname} />
        </div>
      </div>
    </div>
  );
}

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
      style: "bg-gradient-to-br from-[#4F5BD5] via-[#D62976] to-[#FEDA75]",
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
        <div className="max-w-7xl mx-auto px-6 h-[90px] flex items-center justify-between">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/thetechgossip-logo.png"
              alt="The Tech Gossip"
              width={300}
              height={100}
              priority
              className="w-[200px] h-auto"
            />
          </Link>

          <ul className="flex items-center gap-3 list-none m-0 p-0">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-full ${social.style} flex items-center justify-center text-white text-xl shadow-sm hover:scale-110 hover:-translate-y-1 hover:shadow-lg transition-all duration-300`}
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* NAVIGATION BAR */}
      <nav className="relative z-40 bg-gradient-to-r from-[#078B8D] via-[#078B8D] to-[#067779] shadow-md">
        <div className="max-w-7xl mx-auto min-h-16 px-6 flex items-center justify-between gap-5">

          {/* MAIN NAVIGATION */}
          <div className="flex items-center gap-7 text-white font-semibold">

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
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href="/news"
              aria-label="Search news"
              className="text-white hover:text-white/70 transition-all duration-300 hover:scale-110"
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
              className="bg-[#0B1235] text-white px-5 py-2.5 rounded-md font-semibold text-sm border border-white/10 shadow-sm hover:bg-white hover:text-[#078B8D] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>

      {/* NAVBAR EFFECTS */}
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

        @keyframes dropdown {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-dropdown {
          animation: dropdown 0.2s ease-out;
        }

        @media (max-width: 1100px) {
          nav > div {
            overflow-x: auto;
          }
        }
      `}</style>
    </>
  );
}
