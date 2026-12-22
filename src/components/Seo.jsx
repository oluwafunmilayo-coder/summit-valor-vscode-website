import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageMeta = {
  "/": [
    "The Record Label for Startups & Growing Businesses | Summit Valor",
    "Summit Valor is the record label for startups and growing businesses, building strategic clarity, scalable systems, investor-grade pitch decks and business plans, SOPs, funding readiness, and execution talent.",
  ],
  "/about": [
    "About Summit Valor | Practical Business Consulting",
    "Summit Valor bridges founder ambition and investor-ready execution through consulting, practical systems, The Founder Room, and curated funding opportunities.",
  ],
  "/services": [
    "Business Consulting Services | Summit Valor",
    "Build structure and funding readiness with investor-grade pitch decks, business plans, SOPs, startup sprints, business restructuring, Valor Talent, and advisory.",
  ],
  "/services/business-idea-assessment": [
    "Business Idea Assessment | Summit Valor",
    "Assess a business idea, explore its assumptions, and clarify research questions and practical next steps with Summit Valor.",
  ],
  "/services/business-planning": [
    "Business Planning and Strategy | Summit Valor",
    "Clarify your business model, strategy, and priorities with business planning support shaped around your goals and context.",
  ],
  "/services/systems-process-improvement": [
    "Business Systems and Process Improvement | Summit Valor",
    "Improve workflows, processes, and operational systems with practical support from Summit Valor.",
  ],
  "/services/business-growth-implementation": [
    "Business Growth and Implementation | Summit Valor",
    "Turn business priorities into an actionable improvement roadmap with implementation support shaped around your agreed needs.",
  ],
  "/reviews": [
    "Client Reviews | Summit Valor",
    "Read Summit Valor client testimonials, see the 4.8-star Google rating, and verify reviews on Google.",
  ],
  "/valor-talent": [
    "Valor Talent | The Right People. The Right Team. The Right Growth.",
    "Valor Talent helps startups and growing businesses source the right people, define team roles, improve team management, and develop existing employees.",
  ],
  "/industries": [
    "Industries We Support | Summit Valor",
    "Explore how Summit Valor adapts business strategy, systems, and operational support to technology, health, professional services, real estate, e-commerce, and more.",
  ],
  "/community": [
    "The Founder Room | Summit Valor",
    "Join Summit Valor's curated founder community for monthly roundtables, peer connections, and funding opportunities.",
  ],
  "/founder-room": [
    "The Founder Room | Summit Valor",
    "Join Summit Valor's curated founder community and monthly roundtable for startup founders and SME leaders to share operating challenges, connect, and find opportunities.",
  ],
  "/opportunities": [
    "Business Opportunities for Founders | Summit Valor",
    "Explore verified founder funding and business support in Nigeria, including TEF, SMEDAN-Zoho credits, and Bank of Industry financing, with official sources and eligibility notes.",
  ],
  "/contact": [
    "Contact Summit Valor | Start with a Business Consultation",
    "Tell Summit Valor about your startup or growing business. Explore strategy consultations and operations diagnostics, or send an inquiry about systems, funding readiness, and execution support.",
  ],
  "/partnerships": [
    "Partnerships & Collaborators | Summit Valor",
    "Explore strategic, corporate, government, NGO, educational, programme and ecosystem partnership opportunities with Summit Valor.",
  ],
  "/resources": [
    "Business Resources & Summit Operations Blueprint | Summit Valor",
    "Explore practical business resources, the Summit Operations Blueprint sample report, and tools for aspiring entrepreneurs and growing businesses.",
  ],
  "/blog": [
    "Summit Valor Insights | Business and Entrepreneurial Growth",
    "Explore practical insights on business strategy, entrepreneurship, operations, systems, and sustainable growth.",
  ],
  "/blog/you-dont-have-to-build-your-business-alone": [
    "You Don't Have to Build Your Business Alone | Summit Valor",
    "Finding direction, support and community as a founder, and why the right connections can improve the entrepreneurial journey.",
  ],
  "/blog/why-your-business-feels-chaotic": [
    "Why Your Business Feels Chaotic | Summit Valor",
    "Why chaos happens in growth-stage businesses and how strong operations, systems, and documentation restore scale.",
  ],
  "/blog/smart-founder-delegation-playbook": [
    "Smart Founder Delegation Playbook | Summit Valor",
    "Learn a founder delegation framework that frees time, improves consistency, and helps teams execute with clarity.",
  ],
  "/blog/sop-starter-kit": [
    "SOP Starter Kit | Summit Valor",
    "Download ready-to-use SOP templates and build repeatable processes for client onboarding, quality control, and team handoffs.",
  ],
  "/venturelab": [
    "The Business Builder Cohort | Summit Valor VentureLab",
    "Join Summit Valor VentureLab's four-week Business Builder programme, January 31 to February 28, 2027. Early-bird fee ₦75,000; reserve through Nestuge.",
  ],
  "/events": [
    "2027 Events & Training Calendar | Summit Valor Enterprises",
    "Explore Summit Valor's 2027 Venture Lab training cohort, The Founder Experience Virtual Pitchathon, The Business Table, and upcoming professional open classes.",
  ],
  "/founderexperience": [
    "The Founder Experience Virtual Pitchathon | Summit Valor",
    "Join The Founder Experience on March 20, 2027. Review ticket categories, event details, and the separate founder pitch application process.",
  ],
  "/thebusinesstable": [
    "The Business Table | Summit Valor",
    "Get updates about The Business Table, Summit Valor's in-person business networking and engagement event planned for April 2027.",
  ],
  "/consultation-request/standard": [
    "Book a Strategy & Clarity Consultation | Summit Valor",
    "Request a 60-minute strategy and clarity consultation with Summit Valor for immediate direction on your startup or business.",
  ],
  "/consultation-request/in-depth": [
    "Book an Operations & Funding-Readiness Diagnostic | Summit Valor",
    "Request a two-hour operations and funding-readiness diagnostic with a written Operational & Readiness Scorecard.",
  ],
  "/privacy-policy": [
    "Privacy Policy | Summit Valor",
    "Read how Summit Valor handles personal information when you use our website, resources, and services.",
  ],
  "/terms-and-conditions": [
    "Terms and Conditions | Summit Valor",
    "Review the terms for using the Summit Valor website, resources, community, VentureLab, and consulting services.",
  ],
  "/thank-you": [
    "Thank You | Summit Valor",
    "Thank you for connecting with Summit Valor. Explore our resources, Founder Community, and VentureLab.",
  ],
};

const siteUrl = "https://www.summitvalor.com.ng";
const socialImage = `${siteUrl}/hero-image-home.jpg`;

function setMetaTag(selector, attribute, value, content) {
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, value);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = pageMeta[pathname] || pageMeta["/"];
    const pageUrl = `${siteUrl}${pathname === "/" ? "/" : pathname}`;

    document.title = title;

    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:type"]', "property", "og:type", "website");
    setMetaTag(
      'meta[property="og:site_name"]',
      "property",
      "og:site_name",
      "Summit Valor"
    );
    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description
    );
    setMetaTag('meta[property="og:url"]', "property", "og:url", pageUrl);
    setMetaTag('meta[property="og:image"]', "property", "og:image", socialImage);
    setMetaTag(
      'meta[property="og:image:alt"]',
      "property",
      "og:image:alt",
      "Business professionals reviewing a strategy together"
    );
    setMetaTag(
      'meta[name="twitter:card"]',
      "name",
      "twitter:card",
      "summary_large_image"
    );
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description
    );
    setMetaTag(
      'meta[name="twitter:image"]',
      "name",
      "twitter:image",
      socialImage
    );

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    const structuredDataId = "venturelab-structured-data";
    let structuredData = document.getElementById(structuredDataId);
    if (pathname === "/venturelab") {
      if (!structuredData) {
        structuredData = document.createElement("script");
        structuredData.id = structuredDataId;
        structuredData.type = "application/ld+json";
        document.head.appendChild(structuredData);
      }
      structuredData.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: pageMeta["/venturelab"][0],
        description: pageMeta["/venturelab"][1],
        url: pageUrl,
        keywords:
          "business fundamentals, business structuring, business operations, business strategy, business leadership, financial management, business masterclasses, business experiments",
        about: [
          "Business fundamentals",
          "Business structuring",
          "Business operations",
          "Business strategy",
          "Business leadership",
          "Financial management",
          "Business masterclasses",
          "Business experiments",
        ].map((name) => ({ "@type": "Thing", name })),
        publisher: {
          "@type": "Organization",
          name: "Summit Valor",
          url: siteUrl,
        },
      });
    } else {
      structuredData?.remove();
    }
  }, [pathname]);
  return null;
}
