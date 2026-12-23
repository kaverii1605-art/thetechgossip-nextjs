
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";

const menuGroups = [
  {
    title: "THETECHGOSSIP RADAR",
    links: [
      { label: "Commerce & Sales", href: "/category/commerce-sales" },
      { label: "Affiliate Marketing & Management", href: "/category/affiliate-marketing-management" },
      { label: "Channel, Partner & Local Marketing", href: "/category/channel-partner-local-marketing" },
      { label: "Conversational Intelligence", href: "/category/conversational-intelligence" },
      { label: "Demand Generation", href: "/category/demand-generation" },
      { label: "Ecommerce", href: "/category/ecommerce" },
      { label: "Retail, Proximity & IoT Marketing", href: "/category/retail-proximity-iot-marketing" },
      { label: "Predictive Analytics", href: "/category/predictive-analytics" },
      { label: "Content & Experience", href: "/category/content-experience" },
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
      { label: "SEO", href: "/category/seo" },
      { label: "Data Management", href: "/category/data-management" },
      { label: "Audience/Marketing Data & Data Enhancement", href: "/category/audience-marketingdata" },
      { label: "Business/Customer Intelligence & Data Science", href: "/category/business-customerintelligence" },
      { label: "Customer Data Platform", href: "/category/customer-data-platform" },
      { label: "Data Analytics", href: "/category/data-analytics" },
      { label: "DMP", href: "/category/dmp" },
      { label: "iPaaS, Cloud/Data Integration & Tag Management", href: "/category/ipass-cloud-data-integration" },
    ],
  },
  {
    title: "THETECHGOSSIP INSIGHTS",
    links: [
      { label: "Advertising & Promotion", href: "/category/marketing" },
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
      { label: "Interviews", href: "/category/customer-experience" },
      { label: "Infographics", href: "/category/marketing" },
      { label: "Analytics", href: "/category/adtech" },
      { label: "E-Learning", href: "/category/digital-marketing" },
      { label: "Audio", href: "/category/digital-advertising" },
      { label: "Social & Relationships", href: "/category/social-realtionship" },
      { label: "ABM", href: "/category/abm" },
      { label: "Advocacy, Loyalty & Referrals", href: "/category/advocacy-loyalty-referrals" },
      { label: "CRM", href: "/category/crm" },
      { label: "Insurance", href: "/category/insurance" },
      { label: "Customer Experience, Service & Success", href: "/category/customer-experience-service-success" },
      { label: "Events, Meetings & Webinars", href: "/category/events-meetings-webinar" },
      { label: "Influencers", href: "/category/influencers" },
      { label: "Social Media Marketing & Monitoring", href: "/category/socialmeida-marketing" },
      { label: "Market Intelligence", href: "/category/market-intelligence" },
      { label: "Banking", href: "/category/banking" },
      { label: "Payments", href: "/category/payments" },
      { label: "Security", href: "/category/security" },
      { label: "Blockchain", href: "/category/blockchain" },
      { label: "Investments", href: "/category/investments" },
      { label: "Crowdfunding", href: "/category/crowdfunding" },
    ],
  },
  {
    title: "AI COMPASS",
    links: [
      { label: "AI", href: "/category/ai" },
      { label: "Machine Learning", href: "/category/machine-learning" },
      { label: "HR Technology", href: "/category/hr-technology" },
      { label: "Advertising & Promotion", href: "/category/advertising-promotion" },
      { label: "Automation", href: "/category/automation" },
      { label: "Organization & Development", href: "/category/organization-development" },
      { label: "Technology", href: "/category/technology" },
      { label: "Information Technology", href: "/category/information-technology" },
      { label: "Trend Based", href: "/category/trend-based" },
      { label: "Account Based Marketing", href: "/category/account-based-marketing" },
      { label: "Privacy and Regulations", href: "/category/privacy-regulations" },
      { label: "Apps for Business", href: "/category/apps-for-business" },
      { label: "B2B Data", href: "/category/b2b-data" },
      { label: "Behavioral Marketing", href: "/category/behavioural-marketing" },
      { label: "Brand Safety", href: "/category/brand-safety" },
      { label: "Cyber Security", href: "/category/cyber-security" },
      { label: "Platforms", href: "/category/platform" },
      { label: "Whitepapers", href: "/category/Whitepapers" },
      { label: "People-Based Marketing", href: "/category/people-based-marketing" },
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

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news" },
  { label: "Articles", href: "/articles" },
  { label: "Resources", href: "/resources" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const hideNavbar =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/admin/login" ||
    pathname === "/admin/signup";

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  if (hideNavbar) return null;

  return (
    <>
      {/* Main Navbar */}
      <header
        id="top"
        className="sticky top-0 z-50 border-b border-[#13A29D]/30 bg-[linear-gradient(110deg,_#061C4A_0%,_#07547A_55%,_#13A29D_100%)] shadow-lg shadow-[#061C4A]/10"
      >
        {/* Decorative gradient shading */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-32 h-64 w-64 rounded-full bg-[#0BC6B5]/20 blur-3xl" />
          <div className="absolute bottom-0 right-[10%] h-1 w-64 bg-gradient-to-r from-transparent via-[#0BC6B5]/50 to-transparent" />
        </div>

        <div className="relative mx-auto flex min-h-[10px] max-w-[1780px] items-center gap-5 px-4 md:px-7">

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open categories"
            aria-expanded={drawerOpen}
            className="shrink-0 rounded-lg p-2 text-white transition-all duration-300 hover:bg-white/10 hover:text-[#0BC6B5]"
          >
            <Menu size={32} strokeWidth={1.8} />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="shrink-0"
            aria-label="TheTechGossip home"
          >
            <Image
              src="/images/TheTechGossip Teal and White Logo-1.png"
              alt="TheTechGossip"
              width={380}
              height={80}
              priority
              className="h-auto w-[150px] md:w-[230px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="ml-auto hidden min-w-0 items-center justify-end gap-4 xl:flex 2xl:gap-6">
            {navigationLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap py-2 text-[15px] font-bold transition-colors duration-200 hover:text-[#0BC6B5] ${
                    isActive ? "text-white" : "text-white/90"
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <span className="absolute -bottom-[3px] left-0 h-[3px] w-full rounded-full bg-[#0BC6B5] shadow-[0_0_8px_#0BC6B5]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Search */}
          {/* <Link
            href="/news"
            aria-label="Search articles"
            className="ml-auto shrink-0 rounded-lg p-2 text-white transition-all duration-300 hover:bg-white/10 hover:text-[#0BC6B5] xl:ml-5"
          >
            <Search size={22} strokeWidth={1.9} />
          </Link> */}
        </div>
      </header>

      {/* Category Drawer */}
      <div
        className={`fixed inset-0 z-[100] transition-opacity duration-300 ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Background Overlay */}
        <button
          type="button"
          aria-label="Close categories"
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 h-full w-full cursor-default bg-[#061C4A]/65 backdrop-blur-[3px]"
          tabIndex={drawerOpen ? 0 : -1}
        />

        {/* Sidebar */}
        <aside
          aria-label="Categories menu"
          aria-modal="true"
          role="dialog"
          className={`absolute left-0 top-0 flex h-full w-[min(320px,85vw)] flex-col overflow-hidden border-r border-[#13A29D]/30 bg-[#F5FAF9] shadow-2xl transition-transform duration-300 ease-in-out ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Sidebar Header */}
          <div className="relative flex min-h-[76px] shrink-0 items-center justify-between overflow-hidden bg-[linear-gradient(110deg,_#061C4A_0%,_#07547A_55%,_#13A29D_100%)] px-5">
            <div className="pointer-events-none absolute -right-8 -top-16 h-36 w-36 rounded-full bg-[#0BC6B5]/20 blur-2xl" />

            <div className="relative">
              <h2 className="text-[19px] font-extrabold tracking-[2px] text-white">
                CATEGORIES
              </h2>
              <span className="mt-2 block h-[3px] w-14 rounded-full bg-[#0BC6B5]" />
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="relative rounded-lg p-2 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/15 hover:text-[#0BC6B5]"
            >
              <X size={28} strokeWidth={2} />
            </button>
          </div>

          {/* Category List */}
          <div className="flex-1 overflow-y-auto bg-[#F5FAF9] px-5 py-6">
            {menuGroups.map((group) => (
              <section
                key={group.title}
                className="mb-7 border-b border-[#DCEAE8] pb-6 last:border-0"
              >
                <h3 className="mb-4 border-l-[4px] border-[#13A29D] pl-3 text-[14px] font-extrabold leading-6 tracking-wide text-[#061C4A]">
                  {group.title}
                </h3>

                <div className="space-y-1">
                  {group.links.map((item, index) => {
                    const isActive = pathname === item.href;

                    return (
                      <Link
                        key={`${group.title}-${item.label}-${index}`}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`block rounded-md border-l-[3px] px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                          isActive
                            ? "border-[#13A29D] bg-[#DDF5F1] font-bold text-[#061C4A]"
                            : "border-transparent text-[#263E5C] hover:border-[#0BC6B5] hover:bg-[#E4F7F4] hover:pl-4 hover:text-[#07547A]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* Drawer Footer */}
          <div className="shrink-0 border-t border-[#DCEAE8] bg-white px-6 py-4">
            <p className="text-xs font-semibold tracking-wide text-[#061C4A]/70">
              TheTechGossip
              <span className="mx-2 text-[#13A29D]">•</span>
              Business. Technology. Insights.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
