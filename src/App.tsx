import { WaModalProvider } from "./lib/WaModalContext";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import TravelFinder from "./components/TravelFinder";
import DestinationCards from "./components/DestinationCards";
import PromoPackages from "./components/PromoPackages";
import Services from "./components/Services";
import FeatureVideo from "./components/FeatureVideo";
import About from "./components/About";
import Partners from "./components/Partners";
import RateUs from "./components/RateUs";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <WaModalProvider>
      <Hero />
      <TrustBar />
      <TravelFinder />
      <DestinationCards />
      <PromoPackages />
      <Services />
      <FeatureVideo />
      <About />
      <Partners />
      <RateUs />
      <Footer />
      <WhatsAppFloat />
    </WaModalProvider>
  );
}
