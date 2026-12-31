import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesStepWashCards from "@/components/sections/features/FeaturesStepWashCards";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="AutoSkippy"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Nationwide new car concierge"
          title="Skip the Hassle. We'll Handle the Deal."
          description="You choose the car. We handle the search, dealership calls and negotiations, all for one flat $500 fee."
          primaryButton={{
            text: "Get Started",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/businessman-holding-tablet-hands_23-2148308611.jpg"
          imageAlt="hands holding digital tablet"
          introDelay={1.2}
          kpis={[
            {
              label: "Flat service fee",
              value: "$500"
            },
            {
              label: "Process steps",
              value: "6 steps"
            },
            {
              label: "Start window",
              value: "1–3 days"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="FeaturesStepWashCards" data-webild-section-id="FeaturesStepWashCards-1" data-section="process" data-tone="deep">
        <FeaturesStepWashCards
          className="bg-transparent"
          tag="How it works"
          title="From your choice to the dealership"
          description="A clear process that takes you from initial request to buying directly from the dealer."
          items={[
            {
              title: "Share your car and details",
              description: "Submit your vehicle and contact details, then finish the questionnaire after payment.",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-takeaway-coffee-car-s-hood-with-beautiful-natural-scenery-background_181624-59685.jpg",
              imageAlt: "Laptop and a takeaway coffee on the car's hood with beautiful natural scenery in the background"
            },
            {
              title: "We search and negotiate",
              description: "We begin 1 to 3 business days after consultation, negotiating with dealerships.",
              imageSrc: "https://img.b2bpic.net/free-photo/clipboard-near-laptop-glasses_23-2147768889.jpg",
              imageAlt: "Clipboard near laptop and glasses"
            },
            {
              title: "Buy directly from the dealer",
              description: "Approve the offer you want and buy directly from the dealership.",
              imageSrc: "https://img.b2bpic.net/free-photo/glass-tequila-shot-with-car-key-bar-counter_107420-65512.jpg",
              imageAlt: "Glass of tequila shot with car key in bar counter"
            }
          ]}
          cta={{
            text: "Get Started",
            href: "#contact-dark-form-card"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Pricing"
          title="One flat"
          highlight="$500 fee"
          description="One fee for the full concierge service. AutoSkippy does not arrange financing or negotiate loan terms."
          items={[
            {
              name: "New car concierge",
              description: "Search, calls and negotiations handled for one transparent fee.",
              price: "$500",
              period: "flat fee",
              note: "One-time service fee",
              highlighted: true,
              features: [
                "Detailed preference questionnaire",
                "Phone consultation",
                "Nationwide dealership calls and search",
                "Offer negotiation and review support",
                "Free vehicle changes before work begins",
                "Purchase directly from the dealership"
              ],
              cta: {
                text: "Get Started",
                href: "#contact-dark-form-card"
              }
            }
          ]}
          enterprise={{
            label: "Service scope",
            title: "Want to review the policies first?",
            description: "See how timing, availability, vehicle changes and work commencement work before submitting your vehicle details.",
            cta: {
              text: "Read the FAQ",
              href: "#faq-tray-accordion-1"
            }
          }}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          linkLabel="Start your search"
          title="Vehicles and buying options we cover"
          items={[
            {
              title: "SUVs and family crossovers",
              tag: "Vehicle type",
              description: "Finding the right trim, seating layout, safety packages and interior colors for daily driving.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/cropped-photo-particle-view-modern-luxury-white-car-parked-indoors-daytime_146671-16498.jpg",
              imageAlt: "Cropped photo. Particle view of modern luxury white car parked indoors at daytime"
            },
            {
              title: "Sedans and daily commuters",
              tag: "Vehicle type",
              description: "Comparing available and incoming sedans against your required options and maximum budget.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/young-couple-choosing-car-car-show-room_1303-15114.jpg",
              imageAlt: "Young couple choosing a car in a car show room"
            },
            {
              title: "Trucks and utility builds",
              tag: "Vehicle type",
              description: "Locating specific drivetrain, cab and package setups so you skip dealership phone calls.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-elegant-man-car-salon_1157-38928.jpg",
              imageAlt: "Handsome and elegant man in a car salon"
            },
            {
              title: "Incoming stock and factory orders",
              tag: "Sourcing",
              description: "Checking incoming dealer inventory and custom factory order options when local lots fall short.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/blurred-expensive-cars_1203-829.jpg",
              imageAlt: "Blurred expensive cars"
            },
            {
              title: "Nationwide and out-of-state search",
              tag: "Coverage",
              description: "Expanding beyond nearby dealerships based on your preferred travel distance, pickup or delivery choice.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/look-from-white-car-white-house_8353-1201.jpg",
              imageAlt: "Look from behind white car at the white house"
            },
            {
              title: "Trade-ins and prior dealer quotes",
              tag: "Deal review",
              description: "Factoring in your trade-in details, existing offers and dealership outreach before negotiations begin.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/husband-wife-deliberating-car-showroom-deciding-price-pay_482257-123988.jpg",
              imageAlt: "Husband and wife deliberating in car showroom deciding on price to pay"
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="FAQ"
          title="Before"
          highlight="you start"
          items={[
            {
              title: "What does the $500 fee cover?",
              description: "It covers our search, dealership calls and negotiations for your chosen new car. We do not guarantee savings, availability or completion dates."
            },
            {
              title: "Do you arrange financing?",
              description: "No. AutoSkippy does not arrange financing or negotiate loan terms."
            },
            {
              title: "How soon do you begin?",
              description: "Work begins within 1 to 3 business days after your questionnaire is complete and your phone consultation takes place."
            },
            {
              title: "Can I change my vehicle choice?",
              description: "Vehicle changes are free before work begins. After work starts, changes require approval and customer cancellations are nonrefundable, subject to applicable law."
            },
            {
              title: "Do I buy the car from AutoSkippy?",
              description: "No. Once we search and negotiate, you purchase your new car directly from the dealership."
            }
          ]}
          help={{
            label: "Support",
            title: "Still have questions?",
            description: "Olivia Fletcher, Concierge Specialist, can answer your questions about our service before you apply.",
            cta: {
              text: "Contact us",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/close-up-picture-serious-beautiful-elderly-european-female-retirement-with-short-gray-hair-wrinkles-natural-make-up-standing-by-window-daylight-dressed-stylish-formal-clothes_344912-2130.jpg",
            imageAlt: "Close up picture of serious beautiful elderly European female on retirement with short gray hair, wrinkles and natural make up standing by window at daylight dressed in stylish formal clothes"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          submitText="Get started"
          successText="Thanks, we received your details and will follow up."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          fields={{
            name: "Full name",
            email: "Email address",
            company: "Target vehicle",
            message: "Phone, ZIP, and timeframe"
          }}
          placeholders={{
            name: "Your full name",
            email: "you@email.com",
            company: "Year, make, and model",
            message: "Share your phone, ZIP code, and purchase timeframe."
          }}
          title="Ready to skip the dealership calls?"
        />
      </div>
    </>
  );
}
