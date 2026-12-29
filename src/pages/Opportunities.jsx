import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiCalendar, FiMapPin, FiUsers } from "react-icons/fi";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const founderCommunityUrl = "https://t.me/+mXTyUmzyOrQ2ZjY0";
const allSectors = [
  "food",
  "technology",
  "climate",
  "health",
  "women-led",
  "general",
];

const sectorOptions = [
  { value: "all", label: "All industries and sectors" },
  { value: "food", label: "Food, agribusiness and manufacturing" },
  { value: "technology", label: "Technology and deep tech" },
  { value: "climate", label: "Climate, clean energy and environment" },
  { value: "health", label: "Health and food security" },
  { value: "women-led", label: "Women-led businesses" },
  { value: "general", label: "Other / general business" },
];

const opportunities = [
  {
    title: "SMEDAN × Zoho Digital Business Credits",
    sectors: allSectors,
    category: "Digital business support",
    location: "Nigeria · MSMEs",
    deadline: "Ongoing onboarding; confirm current availability with SMEDAN.",
    status: "Ongoing — availability may change",
    statusType: "available",
    description:
      "A digital-support offer that helps eligible Nigerian MSMEs access Zoho business software credits. This is software support, not a cash grant.",
    eligibility:
      "Nigerian MSMEs with a valid 16-digit SMEDAN ID. Review the current onboarding steps and programme terms on SMEDAN's official page.",
    benefit:
      "Potential credits for business software, subject to eligibility and availability. Confirm included products and credit terms before applying.",
    url: "https://smedan.gov.ng/zoho/",
    cta: "Check SMEDAN eligibility",
    sourceUrl: "https://smedan.gov.ng/zoho/",
    sourceLabel: "SMEDAN programme page",
  },
  {
    title: "Bank of Industry · MyBOI Financing Portal",
    sectors: allSectors,
    category: "Business financing",
    location: "Nigeria",
    deadline: "Facility-specific; no single programme deadline is listed on the portal.",
    status: "Portal available — check facility terms",
    statusType: "available",
    description:
      "BOI's official portal lets businesses apply for financing, submit supporting documents and track applications through the assessment process.",
    eligibility:
      "Requirements, business stages, financing amounts and repayment terms vary by facility. Complete onboarding and check the relevant product requirements before applying.",
    benefit:
      "Access to potential BOI financing. This is repayable financing, not a grant; approval and terms depend on BOI assessment.",
    url: "https://onlineportal.boi.ng/",
    cta: "Explore BOI financing",
    sourceUrl: "https://onlineportal.boi.ng/",
    sourceLabel: "MyBOI official portal",
  },
  {
    title: "Africa Tech Summit Nairobi 2027",
    sectors: ["technology"],
    category: "Technology event & ecosystem networking",
    location: "Nairobi, Kenya",
    deadline: "Event dates: 10–11 February 2027. Check the official site for passes.",
    status: "2027 dates announced",
    statusType: "event",
    description:
      "A gathering for Africa's technology ecosystem, including founders, investors, corporates and other operators. Early-bird passes are listed by the organisers.",
    eligibility:
      "Relevant to technology founders, startups, investors and ecosystem professionals. Confirm pass options, costs and travel requirements.",
    benefit:
      "Industry learning and networking; this is an event, not a grant or confirmed funding award.",
    url: "https://www.africatechsummit.com/nairobi/",
    cta: "View summit details",
    sourceUrl: "https://www.africatechsummit.com/nairobi/",
    sourceLabel: "Official event page",
  },
  {
    title: "agrofood Nigeria 2027",
    sectors: ["food"],
    category: "Agriculture, food & beverage trade fair",
    location: "Lagos, Nigeria · 2027 edition; confirm dates with organisers.",
    deadline: "2027 dates and exhibitor costs not confirmed on the event information reviewed.",
    status: "2027 edition — details to be confirmed",
    statusType: "event",
    description:
      "A trade fair for agriculture, food and beverage technology, ingredients, processing, packaging and hospitality businesses.",
    eligibility:
      "Relevant to food producers and processors, agribusinesses, ingredient and packaging suppliers, and related service providers.",
    benefit:
      "Potential commercial and supplier networking. This is a trade event, not a grant; confirm dates, stand availability and costs before making plans.",
    url: "https://www.agrofood-nigeria.com/",
    cta: "Check 2027 event updates",
    sourceUrl: "https://www.agrofood-nigeria.com/",
    sourceLabel: "Official event site",
  },
  {
    title: "GETAccelerated Cohort 5: DeepTech for Impact",
    sectors: ["technology", "climate", "health", "food"],
    category: "Deep-tech accelerator & funding",
    location: "Nigeria",
    deadline: "17 January 2027",
    status: "Closes 17 Jan 2027",
    statusType: "upcoming",
    description:
      "A six-month accelerator for early-stage deep-tech ventures developing mission-driven, commercially viable businesses.",
    eligibility:
      "For Nigerian-founded or Nigeria-based ventures with a validated proof of concept, relevant technical expertise, and a credible route to market. Check the programme page for full requirements.",
    benefit:
      "Five selected ventures receive a ₦1 million non-equity bootcamp grant each. Two showcase awards of ₦30 million and ₦20 million form part of the ₦55 million pool; technical, commercial, and prototyping support is also listed.",
    url: "https://youthempowermentnigeria.org/index.php/getaccelerated-55-million-startup-funding",
    cta: "View programme details",
    sourceUrl:
      "https://youthempowermentnigeria.org/index.php/getaccelerated-55-million-startup-funding",
    sourceLabel: "GETAccelerated programme listing",
    secondarySourceUrl:
      "https://dadani.buildwithori.com/opportunity/getaccelerated-cohort-5-deeptech-for-impact-mic-075",
    secondarySourceLabel: "Eligibility cross-check (10 Dec 2026)",
  },
  {
    title: "Qualcomm Make in Africa Startup Mentorship Program 2027",
    sectors: ["technology"],
    category: "Technology mentorship & support",
    location: "Africa · Nigeria eligible",
    deadline: "24 January 2027",
    status: "Closes 24 Jan 2027",
    statusType: "upcoming",
    description:
      "Qualcomm's equity-free programme supports early-stage African startups using advanced connectivity and processing technologies in end-to-end products.",
    eligibility:
      "For early-stage startups registered and operating in Africa, with solutions using areas such as AI, edge computing, IoT, or related advanced technologies. Review the official programme requirements.",
    benefit:
      "Includes expert mentorship, technical and business training, and hardware development platforms. Eligible participants may receive a USD $5,000 completion stipend; one startup may receive a Social Impact Fund grant. Patent filing incentives reimburse up to USD $5,000, subject to programme terms.",
    url: "https://forms.cloud.microsoft/r/c8aRttMY52",
    cta: "Apply through Qualcomm",
    sourceUrl:
      "https://www.qualcomm.com/company/locations/africa/qualcomm-make-in-africa",
    sourceLabel: "Official programme details",
  },
  {
    title: "Bayer Foundation Women Entrepreneurs Award 2027",
    sectors: ["women-led", "health", "food"],
    category: "Women-led venture award",
    location: "Africa, Asia, Latin America & Middle East · Nigeria eligible",
    deadline: "25 January 2027 · 23:59 CET",
    status: "Closes 25 Jan 2027",
    statusType: "upcoming",
    description:
      "An award and accelerator opportunity for women leaders building operating ventures in health or food security.",
    eligibility:
      "For women founders, co-founders, or senior decision-makers in eligible health or food-security ventures beyond the idea stage. Incorporation date, revenue limits, and entity requirements apply; review the full criteria before applying.",
    benefit:
      "The listing describes a €25,000 non-dilutive award and six months of tailored accelerator support. Confirm the full award terms with Bayer Foundation.",
    url: "https://www.bayer-foundation.com/",
    cta: "Review Bayer Foundation details",
    sourceUrl: "https://www.bayer-foundation.com/",
    sourceLabel: "Bayer Foundation",
    secondarySourceUrl:
      "https://dadani.buildwithori.com/opportunity/bayer-foundation-women-entrepreneurs-award-2027-mic-088",
    secondarySourceLabel: "Eligibility cross-check (15 Dec 2026)",
  },
  {
    title: "NiWE-MA: Nigerian Women in Enterprise – Expanding Market Access",
    sectors: ["women-led", "general"],
    category: "Free women-led business growth programme",
    location:
      "Nigeria · 2026 call lists Akwa Ibom, Anambra, Cross River, Delta, Enugu, Lagos, Kaduna, and Kano",
    deadline:
      "No current cohort deadline is published. Check the programme portal for intake availability.",
    status: "Registration portal available — verify current intake",
    statusType: "available",
    description:
      "A five-year business growth initiative for women aged 18–35, designed to strengthen enterprises through practical learning, business growth planning, advisory support, and market connections.",
    eligibility:
      "The 2026 call is for women aged 18–35 who own or co-own an operational nano or micro business in one of the eight listed states and have a valid NIN. Applicants must not have previously participated in the Transforming Nigerian Youths (TNY) programme. Eligibility is verified; account creation does not guarantee acceptance.",
    benefit:
      "The 2026 call describes free business training and mentorship. The programme site also lists practical exercises, growth plans, business advisory, digital and physical learning, and market connections. This is not a cash grant; confirm current intake and any participant costs before registering.",
    url: "https://niwema.com/create-account",
    cta: "Check NiWE-MA registration",
    sourceUrl: "https://niwema.com/",
    sourceLabel: "NiWE-MA official programme site",
    secondarySourceUrl:
      "https://msmeafricaonline.com/call-for-applications-niwe-ma-business-growth-programme-2026-for-nigerian-women-entrepreneursfree-business-trainingmentorship/",
    secondarySourceLabel: "2026 call details & eligibility (MSME Africa)",
  },
  {
    title: "develoPPP Ventures",
    sectors: allSectors,
    category: "Matching grant / growth funding",
    location: "Nigeria and selected African markets",
    deadline: "31 December 2026",
    status: "Closes 31 Dec 2026",
    statusType: "closing",
    description:
      "A BMZ-backed funding programme for privately owned, profit-oriented startups with initial revenue, a proven concept, development impact and growth potential. The current call includes Nigeria.",
    eligibility:
      "For privately owned, profit-oriented startups registered in a current target country or planning to register there before investment. Applicants need a technical proof of concept, initial revenue, an annual financial statement and a viable plan to secure matching funds of at least the grant amount.",
    benefit:
      "The programme offers up to €100,000 in catalytic funding through a matching-funds model, subject to selection and programme conditions. At least an equal amount of matching capital must be secured before disbursement.",
    url: "https://oap.developpp.de/",
    cta: "Apply on the official portal",
    sourceUrl: "https://www.developpp.de/en/application/ventures/",
    sourceLabel: "Current call & eligibility (verified 26 Dec 2026)",
  },
  {
    title: "Africa Youth Climate Fund",
    sectors: ["climate"],
    category: "Youth-led climate grant",
    location: "Africa · Nigeria eligible",
    deadline: "15 January 2027 · 21:59 Nigeria time",
    status: "Closes 15 Jan 2027",
    statusType: "upcoming",
    description:
      "A funding call for youth-led climate action by African groups, organisations, and green enterprises.",
    eligibility:
      "Youth-led climate groups or organisations based in an African country. Unregistered groups may need to apply through a registered fiscal sponsor; check the application guidance.",
    benefit:
      "The current listing describes grant options of USD $5,000, $10,000, or $20,000, with project support. Verify the budget rules and final eligibility with the programme before applying.",
    url: "https://dadani.buildwithori.com/opportunity/africa-youth-climate-fund-funding-for-youth-led-climate-action-mic-086",
    cta: "Review current opportunity listing",
    sourceUrl:
      "https://dadani.buildwithori.com/opportunity/africa-youth-climate-fund-funding-for-youth-led-climate-action-mic-086",
    sourceLabel: "Opportunity listing (checked 15 Dec 2026)",
  },
  {
    title: "16VC Founder Grants 2027",
    sectors: allSectors,
    category: "Early-stage founder grant",
    location: "Worldwide · Nigeria eligible",
    deadline: "4 January 2027 · May close earlier",
    status: "Closes 4 Jan 2027",
    statusType: "upcoming",
    description:
      "A grant opportunity for early-stage founders validating an idea, building a product, or winning their first customers.",
    eligibility:
      "Open to solo founders and founding teams worldwide. Review the application questions and any reporting requirements in the current listing.",
    benefit:
      "The listing describes equity-free, non-repayable grant tiers up to USD $10,000. Awards and availability are subject to the organiser's selection process.",
    url: "https://dadani.buildwithori.com/opportunity/16vc-founder-grants-2027-mic-100",
    cta: "Review listing & application guidance",
    sourceUrl:
      "https://dadani.buildwithori.com/opportunity/16vc-founder-grants-2027-mic-100",
    sourceLabel: "Opportunity listing (checked 21 Dec 2026)",
  },
  {
    title: "Tony Elumelu Foundation Entrepreneurship Programme 2027",
    sectors: allSectors,
    category: "Entrepreneurship grant & training",
    location: "Africa-wide",
    deadline:
      "1 January–1 March 2027, ending at midnight (timezone not specified by TEF).",
    status: "Opens 1 Jan 2027",
    statusType: "upcoming",
    description:
      "The Tony Elumelu Foundation Entrepreneurship Programme supports African entrepreneurs through business training, mentorship and seed funding.",
    eligibility:
      "Applicants must be African, at least 18, reside in Africa, and have a business idea or a business no older than five years. Previous beneficiaries of TEF programmes are not eligible; check TEFConnect for the 2027 application requirements.",
    benefit:
      "Selected participants who complete the required training, investment-readiness steps and verification may receive US$5,000 non-refundable seed capital, alongside training and mentorship. Funding is competitive and not guaranteed.",
    url: "https://tefconnect.com/",
    cta: "Visit TEFConnect",
    sourceUrl:
      "https://www.tonyelumelufoundation.org/tef-entrepreneurship-programme",
    sourceLabel: "Programme terms & annual dates (verified 26 Dec 2026)",
  },
  {
    title: "Development Innovation Ventures (DIV) Fund",
    sectors: allSectors,
    category: "Development impact grant",
    location: "Low- and middle-income countries · Nigeria eligible",
    deadline: "Rolling applications; no fixed deadline.",
    status: "Rolling applications",
    statusType: "available",
    description:
      "The DIV Fund backs evidence-driven innovations with the potential to improve lives cost-effectively and scale sustainably in low- and middle-income countries.",
    eligibility:
      "Organizations such as nonprofits, social enterprises, startups, private companies, universities and consortia may apply for projects in eligible low- or middle-income countries. Individuals without a legally incorporated entity and projects implemented exclusively in high-income countries are not eligible.",
    benefit:
      "Competitive grants are available in three stages: up to US$300,000 for pilots, up to US$1 million to test impact and scale readiness, and up to US$4 million for scaling validated innovations. Funding is not guaranteed; applicants must meet the stage-specific evidence, cost-effectiveness and scale criteria.",
    url: "https://div.fund/apply/form",
    cta: "Review criteria and apply",
    sourceUrl: "https://div.fund/apply",
    sourceLabel: "Official DIV application & funding stages (verified 26 Dec 2026)",
  },
  {
    title: "EF Hult Prize 2027",
    sectors: allSectors,
    category: "Student startup competition",
    location: "Global · international student teams",
    deadline:
      "No registration closing date is published on the official registration page. Qualifiers run September–February.",
    status: "2027 registration available",
    statusType: "available",
    description:
      "A year-long global startup competition for university and college students developing for-profit businesses addressing global challenges.",
    eligibility:
      "Teams must have 2–4 members, all currently enrolled in a degree-seeking university or college programme. Every member must be at least 18 by 28 February 2027. Confirm country and full terms during registration.",
    benefit:
      "The winning team can receive US$1 million in seed funding. Competition stages also include mentorship and a digital incubator; advancement and funding are competitive.",
    url: "https://www.hultprize.org/register",
    cta: "Register your team",
    sourceUrl: "https://www.hultprize.org/competition",
    sourceLabel: "Official competition journey & terms (verified 26 Dec 2026)",
  },
  {
    title: "DBN BizAid Entrepreneurship Training",
    sectors: allSectors,
    category: "Free business training",
    location: "Nigeria",
    deadline: "Self-paced courses; no application deadline listed.",
    status: "Online learning available",
    statusType: "available",
    description:
      "The Development Bank of Nigeria's BizAid Academy provides self-paced online business courses, including bookkeeping, marketing and sales, access to finance, and sustainability.",
    eligibility:
      "The BizAid platform is open to aspiring entrepreneurs and MSMEs in Nigeria. Account registration is required to access courses; workshop and pitch programme requirements are cohort-specific.",
    benefit:
      "Free online learning and business resources. DBN says selected top-performing businesses may be invited to in-person training and pitch opportunities; any grant funding is competitive, not guaranteed, and 2027 cohort dates have not been confirmed.",
    url: "https://learning.devbankng.com/register",
    cta: "Register for BizAid",
    sourceUrl: "https://bizaid.devbankng.com/",
    sourceLabel: "Official BizAid platform (verified 26 Dec 2026)",
  },
  {
    title: "SMEsabi Free Entrepreneurship & Financial Literacy Courses",
    sectors: allSectors,
    category: "Free business training",
    location: "Nigeria",
    deadline: "Self-paced online courses; no application deadline.",
    status: "Courses available",
    statusType: "available",
    description:
      "SMEsabi offers self-paced online courses in basic and advanced financial literacy and entrepreneurship fundamentals for people starting or growing a business.",
    eligibility:
      "Courses are available online to Nigerian learners and entrepreneurs. Create an account on the SMEsabi learning platform to enrol.",
    benefit:
      "The courses are free. Learners who successfully complete the assessments can receive a certificate endorsed by FUT Minna and GIZ; course completion does not guarantee financing.",
    url: "https://www.smesabi.com/lms/login/signup.php",
    cta: "Create a free course account",
    sourceUrl: "https://www.smesabi.com/",
    sourceLabel: "Official SMEsabi course page (verified 26 Dec 2026)",
  },
  {
    title: "Google Skilling Africa",
    sectors: allSectors,
    category: "Free digital and AI skills training",
    location: "Africa",
    deadline: "Online learning available; no application deadline.",
    status: "Free learning available",
    statusType: "available",
    description:
      "Google's Skilling Africa offers bite-sized digital and AI learning resources for people developing their careers or growing a business.",
    eligibility:
      "The official page presents the learning resources for African learners, professionals and business owners; choose a learning path on the platform.",
    benefit:
      "The Skilling Africa courses are described by Google as free and available for self-paced learning, including offline access. No grant or business funding is offered.",
    url: "https://skillingafrica.withgoogle.com/",
    cta: "Start learning with Google",
    sourceUrl: "https://grow.google/intl/ssa-en/",
    sourceLabel: "Official Google Africa learning page (verified 26 Dec 2026)",
  },
  {
    title: "AWEC Entrepreneur Essentials 2.0",
    sectors: ["women-led", "general"],
    category: "Free women-led business training",
    location: "Africa",
    deadline: "Always-on, self-paced course; no application deadline.",
    status: "Free course available",
    statusType: "available",
    description:
      "The African Women Entrepreneurship Cooperative's online mini-course helps women entrepreneurs assess and strengthen their businesses through practical modules.",
    eligibility:
      "Open to African women entrepreneurs at any business stage, including aspiring and established founders.",
    benefit:
      "The self-paced course is free and offers an AWEC digital badge after successful completion of all ten modules. It is a training programme, not a cash grant.",
    url: "https://awecentrepreneuressentials.mykajabi.com/opt-in",
    cta: "Sign up for the free course",
    sourceUrl: "https://www.weareawec.org/awec-entrepreneur-essentials",
    sourceLabel: "Official AWEC course page (verified 26 Dec 2026)",
  },
  {
    title: "Rotary Means Business Youth Business Innovation Challenge",
    sectors: ["food", "technology", "climate", "health", "general"],
    category: "Business challenge & accelerator",
    location: "Nigeria",
    deadline:
      "No application deadline is published. The official page says applications and inquiries are open.",
    status: "Applications / inquiries open",
    statusType: "available",
    description:
      "The Rotary Means Business Fellowship Nigeria initiative combines business training, mentorship and pitching for Nigerian entrepreneurs with viable business or community solutions.",
    eligibility:
      "The official page identifies Nigerian RMBians and Rotarians as eligible participants. It lists agribusiness, technology, clean energy, creative industries, health, education and light manufacturing. Confirm eligibility with the organisers before applying.",
    benefit:
      "Top finalists may receive non-equity grants and investor connections; grant amounts and any application or participation fees are not specified on the official page.",
    url: "https://www.rmbnigeria.com/contact",
    cta: "Contact the organisers to apply",
    sourceUrl: "https://www.rmbnigeria.com/activities/ybic",
    sourceLabel: "Official challenge details (verified 26 Dec 2026)",
  },
  {
    title: "NLBS 2027 Startup Pitch Arena",
    sectors: allSectors,
    category: "Startup pitch arena & investor access",
    location: "Lagos, Nigeria · in person",
    deadline:
      "Applications close 28 February 2027 at 11:59 PM WAT. The live pitch is 15 March 2027.",
    status: "Applications open — closes 28 Feb 2027",
    statusType: "available",
    description:
      "An investor-access pitch arena at the Nigeria 2.0 Leadership Business Summit. It is an investment marketplace, not a cash-prize competition.",
    eligibility:
      "For CAC-registered Nigerian startups at least six months old, no more than five years old, at pre-seed or seed stage, with a working product or prototype and evidence of traction. The founder or CEO must pitch in person in Lagos and be seeking ₦10 million–₦100 million. Regulated businesses need the required licence.",
    benefit:
      "Applications are free. Selected Top 50 startups must pay a ₦250,000 exhibition fee by 10 March 2027. Top 50 receive exhibition and investor networking; the Top 10 pitch live and receive national recognition and investor access. There are no cash prizes.",
    url: "https://www.nlbs.com.ng/startup-pitch/",
    cta: "Review criteria and apply",
    sourceUrl: "https://www.nlbs.com.ng/startup-pitch/",
    sourceLabel: "Official NLBS 2027 Pitch Arena page (verified 29 Dec 2026)",
  },
  {
    title: "Nigeria 2.0 Talent Fund · 2027 Intake",
    sectors: allSectors,
    category: "Youth skills, jobs & capital programme",
    location: "Nigeria · all 36 states and the FCT",
    deadline: "Applications run 1–31 January 2027.",
    status: "Opens 1 Jan 2027",
    statusType: "upcoming",
    description:
      "A youth talent programme selecting applicants for skills, jobs and capital pathways. It is not advertised as a guaranteed cash grant or job placement.",
    eligibility:
      "Nigerians aged 18–35 may apply, including open applicants. Beneficiaries must commit five hours per week for 12 weeks. This intake also accepts referrals from FUNAAB, NITDA or BOI; NYSC referrals are not included.",
    benefit:
      "Applying is free, and training is free for beneficiaries. The organizer does not specify guaranteed employment or a cash award amount. Prepare a one-minute video; applicants to the jobs track also need a CV PDF.",
    url: "https://www.nlbs.com.ng/talentnigeria20/",
    cta: "Apply for the Talent Fund",
    sourceUrl: "https://www.nlbs.com.ng/talentnigeria20/",
    sourceLabel: "Official Nigeria 2.0 2027 intake page (verified 29 Dec 2026)",
  },
];

const monitoredOpportunities = [
  {
    title: "SheAscends Growth Capital Fund 2027 · Funke Jones Foundation",
    sectors: ["women-led", "general"],
    category: "Women-led growth capital & accelerator",
    location: "Nigeria · women entrepreneurs",
    deadline:
      "Applications announced to open in January 2027; exact opening day and closing date are not yet confirmed.",
    status: "Expected January 2027 — monitor for application details",
    statusType: "upcoming",
    description:
      "The Funke Jones Foundation says its SheAscends Growth Capital Fund is returning in 2027. The programme supports growth-stage women entrepreneurs through mentorship, business learning, community, and pathways to growth capital.",
    eligibility:
      "The Foundation has not yet published 2027 eligibility or selection criteria. Check its official updates before applying; do not assume earlier cohort requirements will carry forward.",
    benefit:
      "The Foundation website currently cites a ₦100 million growth-capital commitment and a target of 100 women-led businesses. Confirm whether those figures apply to the 2027 cycle; no individual award amount is confirmed, and funding is not guaranteed.",
    url: "https://funkejonesfoundation.org/programmes#sheascends",
    cta: "View Foundation programme updates",
    sourceUrl: "https://funkejonesfoundation.org/programmes#sheascends",
    sourceLabel: "Funke Jones Foundation programme page",
    secondarySourceUrl:
      "https://www.instagram.com/funkejones_foundation/p/Dg0W8SqSMYN/",
    secondarySourceLabel: "Official January 2027 announcement",
  },
  {
    title: "SII 774 Women's Grants",
    sectors: ["women-led", "general", "food", "technology", "climate", "health"],
    category: "Women-led grant programme",
    location: "Nigeria · all 774 LGAs",
    deadline:
      "No application opening date or closing deadline has been published. The official registration page says the portal is still being prepared.",
    status: "Monitor — registration portal not open",
    statusType: "upcoming",
    description:
      "SII 774 is a Federal Ministry of Women Affairs programme that provides non-repayable grants to Nigerian women to start or grow businesses, equip cooperatives or switch to clean cooking gas.",
    eligibility:
      "The programme is for female Nigerian citizens aged 18 or older with a valid NIN and BVN and an active Nigerian bank account in their legal name. Category-specific requirements may apply, including CAC or cooperative documents.",
    benefit:
      "Non-repayable grants range from ₦50,000 to ₦10 million across seven business tiers and special pathways for women-led agro-cooperatives and clean cooking support. Applications are free.",
    url: "https://sii774.womenaffairs.gov.ng/grants?utm_source=chatgpt.com",
    cta: "View official grant portal",
    sourceUrl: "https://womenaffairs.gov.ng/sii774.php",
    sourceLabel: "Federal Ministry of Women Affairs · official programme",
    secondarySourceUrl:
      "https://sii774.womenaffairs.gov.ng/grants",
    secondarySourceLabel: "Official SII 774 grant portal",
  },
  {
    title: "Bet9ja Foundation ScaleUp Accelerator",
    sectors: allSectors,
    category: "Nigerian business accelerator & grant",
    location: "Nigeria",
    deadline:
      "No next-cohort deadline is published. The Foundation describes ScaleUp 2.0 as completed and says new-cycle announcements will be shared through its channels.",
    status: "Monitor — next cohort not announced",
    statusType: "upcoming",
    description:
      "The Bet9ja Foundation ScaleUp Accelerator supports selected Nigerian founders with business development, mentorship, networks and non-dilutive grant funding. The official page reports its first two cohorts as completed.",
    eligibility:
      "Past cohort requirements included a Nigerian founder aged 22–40 and a registered Nigerian business operating for at least six months, with demonstrable traction. Confirm the next cohort's criteria when announced.",
    benefit:
      "The Foundation reports grant funding of ₦3 million or more per selected startup and an additional pitch award; amounts and terms for a future cohort are not confirmed.",
    url: "https://www.bet9jafoundation.org/scaleup",
    cta: "Monitor Foundation programme updates",
    sourceUrl: "https://www.bet9jafoundation.org/scaleup",
    sourceLabel: "Official ScaleUp page (verified 26 Dec 2026)",
  },
  {
    title: "Africa's Business Heroes — 2027 watchlist",
    sectors: allSectors,
    category: "Pan-African business competition",
    location: "Africa-wide",
    deadline:
      "The 2027 application window has not been confirmed. Check the official site for announcements.",
    status: "Monitor — 2027 call not confirmed",
    statusType: "upcoming",
    description:
      "A pan-African initiative that spotlights entrepreneurs and their businesses. Check the organiser's site for an announcement of the next cycle.",
    eligibility:
      "The 2027 application guide is not available yet. Confirm country, business-stage, ownership, and registration requirements with the organisers when the call opens.",
    benefit:
      "No 2027 award terms, funding amounts, or participant benefits have been confirmed.",
    url: "https://africabusinessheroes.org/",
    cta: "Check official competition updates",
    sourceUrl: "https://africabusinessheroes.org/",
    sourceLabel: "Africa's Business Heroes official site",
  },
  {
    title: "RFLD Africa Grant Portfolio",
    sectors: allSectors,
    category: "Funding & development support",
    location: "Africa",
    deadline: "No active call or deadline verified as of 22 December 2026.",
    status: "Monitor — not confirmed open",
    statusType: "upcoming",
    description:
      "RFLD describes a portfolio of funding and support for eligible African organisations and initiatives. Its website could not be reached during this review, so no current call has been verified.",
    eligibility:
      "Eligibility will depend on the specific call. Confirm the organiser's criteria and application status before preparing an application.",
    benefit:
      "No funding amount or benefit is confirmed for an active call at this time.",
    url: null,
    cta: "Official website could not be reached",
    sourceUrl: null,
    sourceLabel: null,
  },
];

function OpportunityCard({ item, index }) {
  const statusClass =
    item.statusType === "available"
      ? "bg-emerald-50 text-emerald-700"
      : item.statusType === "upcoming"
        ? "bg-amber-50 text-amber-800"
        : item.statusType === "closing"
          ? "bg-red-50 text-red-800"
          : "bg-purple-50 text-purple-800";

  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
      className="flex h-fit flex-col self-start rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800">
          {item.category}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}>
          {item.status}
        </span>
      </div>
      <h2 className="mt-5 text-xl font-bold leading-snug text-gray-900 sm:text-2xl">
        {item.title}
      </h2>
      <p className="mt-4 leading-7 text-gray-600">{item.description}</p>
      <div className="mt-6 space-y-4 border-t border-gray-100 pt-5 text-sm">
        <div className="flex items-start gap-3">
          <FiMapPin className="mt-1 shrink-0 text-purple-700" aria-hidden="true" />
          <p className="leading-6 text-gray-700">{item.location}</p>
        </div>
        <div className="flex items-start gap-3">
          <FiCalendar className="mt-1 shrink-0 text-purple-700" aria-hidden="true" />
          <p className="leading-6 text-gray-700">
            <strong>Deadline / date:</strong> {item.deadline}
          </p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Who can apply?</p>
          <p className="mt-1 leading-6 text-gray-600">{item.eligibility}</p>
        </div>
        <div>
          <p className="font-semibold text-gray-900">Benefit</p>
          <p className="mt-1 leading-6 text-gray-600">{item.benefit}</p>
        </div>
      </div>
      {item.url ? (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-5 py-3 font-semibold text-white transition hover:bg-[#4C1D95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B21B6]"
        >
          {item.cta}
          <FiArrowUpRight aria-hidden="true" />
        </a>
      ) : (
        <p className="mt-7 rounded-xl bg-gray-100 px-5 py-3 text-center text-sm font-semibold text-gray-600">
          {item.cta}
        </p>
      )}
      {item.sourceUrl && (
        <p className="mt-3 text-sm text-gray-600">
          Source:{" "}
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-purple-700 underline"
          >
            {item.sourceLabel}
          </a>
          {item.secondarySourceUrl && (
            <>
              {" · "}
              <a
                href={item.secondarySourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-purple-700 underline"
              >
                {item.secondarySourceLabel}
              </a>
            </>
          )}
        </p>
      )}
    </motion.article>
  );
}

function OpportunityCardList({ items }) {
  const columns = [
    items.filter((_, index) => index % 2 === 0),
    items.filter((_, index) => index % 2 === 1),
  ];

  return (
    <>
      <div className="space-y-6 lg:hidden">
        {items.map((item, index) => (
          <OpportunityCard key={item.title} item={item} index={index} />
        ))}
      </div>
      <div className="hidden gap-6 lg:grid lg:grid-cols-2">
        {columns.map((column, columnIndex) => (
          <div className="flex flex-col gap-6" key={columnIndex}>
            {column.map((item, index) => (
              <OpportunityCard
                key={item.title}
                item={item}
                index={index * 2 + columnIndex}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default function Opportunities() {
  const [selectedSector, setSelectedSector] = useState("all");
  const selectedSectorLabel =
    sectorOptions.find((option) => option.value === selectedSector)?.label ??
    "All industries and sectors";
  const filteredOpportunities =
    selectedSector === "all"
      ? opportunities
      : opportunities.filter((item) => item.sectors.includes(selectedSector));
  const filteredMonitoredOpportunities =
    selectedSector === "all"
      ? monitoredOpportunities
      : monitoredOpportunities.filter((item) =>
          item.sectors.includes(selectedSector),
        );

  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#211735] pb-20 pt-36 text-white sm:pb-24 sm:pt-40">
          <div className="absolute -right-40 top-0 h-[460px] w-[460px] rounded-full bg-purple-600/20 blur-[160px]" />
          <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-300">
              2027 BUSINESS OPPORTUNITIES · CURATED BY SUMMIT VALOR ENTERPRISES
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Discover your next growth opportunity.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-purple-100 sm:text-xl">
              Discover grants, startup funding, accelerators, business
              competitions, fellowships, and development programmes for
              entrepreneurs in Nigeria, across Africa, and worldwide. Where
              available, listings link to organiser sources; verify current
              eligibility, deadlines, costs, and availability before
              applying.
            </p>
            <p className="mt-5 text-sm text-purple-200">
              Researched and refreshed 29 December 2026. Expired 2026 calls have
              been removed. Dates and programme availability can change; confirm
              details directly with each organiser.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/founder-room"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-800 transition hover:bg-purple-50"
              >
                Explore The Founder Room <FiUsers aria-hidden="true" />
              </Link>
              <a
                href="#opportunities-list"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Browse opportunities <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="opportunities-list" className="bg-[#faf8f5] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5B21B6]">
                  Current &amp; upcoming opportunities
                </p>
                <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                  Opportunities to explore
                </h2>
              </div>
              <p className="max-w-xl leading-7 text-gray-600">
                Funding is not guaranteed. Some listings are repayable financing
                or business events rather than grants; read each item carefully.
              </p>
            </div>

            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="w-full max-w-md">
                <label
                  htmlFor="opportunity-sector"
                  className="mb-2 block font-semibold text-gray-900"
                >
                  Choose an industry or sector
                </label>
                <select
                  id="opportunity-sector"
                  value={selectedSector}
                  onChange={(event) => setSelectedSector(event.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-purple-700 focus:ring-2 focus:ring-purple-100"
                >
                  {sectorOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-sm font-medium text-gray-600" aria-live="polite">
                Showing {filteredOpportunities.length}{" "}
                {filteredOpportunities.length === 1
                  ? "opportunity"
                  : "opportunities"}{" "}
                for {selectedSectorLabel}
              </p>
            </div>

            <OpportunityCardList items={filteredOpportunities} />
            {filteredOpportunities.length === 0 && (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
                <p className="font-semibold text-gray-900">
                  No current opportunities match this sector.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedSector("all")}
                  className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl border border-purple-700 px-5 py-3 font-semibold text-purple-800 transition hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
                >
                  Show all opportunities
                </button>
              </div>
            )}

            <p className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
              <strong>Important:</strong> Summit Valor shares these
              opportunities for informational purposes. Funding amounts,
              eligibility requirements, and deadlines are set by the respective
              organisers and may change. Verify details through the organiser
              before applying. Summit Valor does not guarantee funding,
              selection, or acceptance.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
            <div className="mb-9">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5B21B6]">
                WATCHLIST
              </p>
              <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                Opportunities to monitor
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                These programmes may be worth checking, but an active
                application window has not been confirmed.
              </p>
            </div>
            <OpportunityCardList items={filteredMonitoredOpportunities} />
            {filteredMonitoredOpportunities.length === 0 && (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-[#faf8f5] p-8 text-center">
                <p className="font-semibold text-gray-900">
                  No watchlist opportunities match {selectedSectorLabel}.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="rounded-2xl bg-[#211735] p-6 text-white sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple-200">
                  Funding-readiness support
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
                  Applying for a grant, accelerator, or investment round?
                </h2>
                <p className="mt-4 leading-7 text-purple-100">
                  Strengthen your application with a 2-Hour Funding-Readiness
                  Diagnostic or our Investor &amp; Lender Readiness Pack (Pitch
                  Deck + Business Plan).
                </p>
              </div>
              <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row lg:mt-0 lg:w-auto lg:shrink-0 lg:flex-col">
                <Link
                  to="/consultation-request/in-depth"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-center font-semibold text-[#5B21B6] transition hover:bg-purple-50"
                >
                  Book a Funding-Readiness Diagnostic
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
                <Link
                  to="/consultation-request/in-depth"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-5 py-3 text-center font-semibold text-white transition hover:bg-white/10"
                >
                  Discuss the Pitch Deck + Business Plan Pack
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#211735] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-200">
              <FiUsers size={28} aria-hidden="true" />
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-purple-300">
              The Founder Room
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Opportunities are easier to act on when you don&apos;t build alone.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-300">
              Join Summit Valor&apos;s curated founder community for monthly
              roundtables, peer connections, practical business resources, and
              updates on grants and funding opportunities.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/founder-room"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
              >
                Explore The Founder Room <FiArrowUpRight aria-hidden="true" />
              </Link>
              <a
                href={founderCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Join the Telegram group <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
