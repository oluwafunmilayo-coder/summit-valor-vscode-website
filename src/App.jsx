import { MotionConfig } from "framer-motion";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Academy from "./pages/Academy";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import FounderCommunity from "./pages/FounderCommunity";
import Opportunities from "./pages/Opportunities";
import Partnerships from "./pages/Partnerships";
import ConsultationRequest from "./pages/ConsultationRequest";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Industries from "./pages/Industries";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Reviews from "./pages/Reviews";
import Resources from "./pages/Resources";
import DigitalStore from "./pages/DigitalStore";
import WhyYourBusinessFeelsChaotic from "./pages/WhyYourBusinessFeelsChaotic";
import SmartFounderDelegationPlaybook from "./pages/SmartFounderDelegationPlaybook";
import Blog from "./pages/Blog";
import SOPStarterKit from "./pages/SOPStarterKit";
import YouDontHaveToBuildAlone from "./pages/YouDontHaveToBuildAlone";
import ThankYou from "./pages/ThankYou";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";

import Seo from "./components/Seo";
import {
  RouteTransitions,
  ScrollProgress,
  ScrollReveals,
} from "./components/MotionEffects";


function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Seo />
      <ScrollProgress />
      <ScrollReveals />

      <RouteTransitions>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/venturelab" element={<Academy />} />
          <Route path="/academy" element={<Navigate to="/venturelab" replace />} />
          <Route
            path="/founderexperience"
            element={<EventDetail eventId="founder-experience" />}
          />
          <Route
            path="/thebusinesstable"
            element={<EventDetail eventId="the-business-table" />}
          />
          <Route path="/podcast" element={<Navigate to="/blog" replace />} />
          <Route path="/founder-room" element={<FounderCommunity />} />
          <Route
            path="/community"
            element={<Navigate to="/founder-room" replace />}
          />
          <Route path="/opportunityboard" element={<Opportunities />} />
          <Route
            path="/opportunities"
            element={<Navigate to="/opportunityboard" replace />}
          />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceSlug" element={<ServiceDetail />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route
            path="/valor-talent"
            element={<Navigate to="/services" replace />}
          />
          <Route path="/industries" element={<Industries />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/store" element={<DigitalStore />} />
          <Route path="/blog" element={<Blog />} />
          <Route
            path="/blog/you-dont-have-to-build-your-business-alone"
            element={<YouDontHaveToBuildAlone />}
          />
          <Route
            path="/blog/why-your-business-feels-chaotic"
            element={<WhyYourBusinessFeelsChaotic />}
          />
          <Route
            path="/blog/smart-founder-delegation-playbook"
            element={<SmartFounderDelegationPlaybook />}
          />
          <Route path="/blog/sop-starter-kit" element={<SOPStarterKit />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/consultation-request/:packageId"
            element={<ConsultationRequest />}
          />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </RouteTransitions>
    </MotionConfig>
  );
}

export default App;