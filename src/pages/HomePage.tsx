import HeroGlassCube from "@/components/sections/hero/HeroGlassCube";
import TeamRisingPortraits from "@/components/sections/team/TeamRisingPortraits";
import PricingGlassColumns from "@/components/sections/pricing/PricingGlassColumns";
import GalleryGlassRail from "@/components/sections/gallery/GalleryGlassRail";
import TestimonialGlassQuotes from "@/components/sections/testimonial/TestimonialGlassQuotes";
import FaqCrossAccordion from "@/components/sections/faq/FaqCrossAccordion";
import ContactGlassForm from "@/components/sections/contact/ContactGlassForm";
import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import LoaderGlowRise from "@/components/loaders/LoaderGlowRise";

export default function HomePage() {
  return (
    <>
      <FacetGlowBackdrop

      />

      <LoaderGlowRise
        wordmark={[
          "MAISON GHAZZI"
        ]}
        introDelay={1.3}
      />

      <div id="home" data-webild-section="HeroGlassCube" data-webild-section-id="HeroGlassCube-1" data-section="home">
        <HeroGlassCube
          titleLines={[
            {
              text: "Notes of"
            },
            {
              text: "the originals."
            }
          ]}
          primaryButton={{
            text: "Add to bag",
            href: "#pricing"
          }}
          tag="Moroccan extrait"
          statement="The soul of Maison Ghazzi parfums."
          label="Maison Ghazzi"
          description="Moroccan craftsmanship distilled into intense, lingering extrait de parfum."
          shape="pill"
          introDelay={1.3}
        />
      </div>

      <div id="team" data-webild-section="TeamRisingPortraits" data-webild-section-id="TeamRisingPortraits-1" data-section="team">
        <TeamRisingPortraits
          tag="Artisanry"
          title="From raw wood to bottle"
          description="Our master artisans balance rare botanicals and Moroccan oud to create Extrait de Parfum."
          items={[
            {
              name: "Kevin Foster",
              role: "Master Perfumer",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-male-scientist-holding-samples-solution-white-background-coronavirus-health-lab-covid_140725-77852.jpg",
              imageAlt: "Front view male scientist holding samples and solution on white background coronavirus health lab covid-"
            },
            {
              name: "Lauren Hayes",
              role: "Botanical Evaluator",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-holding-bright-flowers-park_23-2148029681.jpg",
              imageAlt: "Girl holding bright flowers in park"
            },
            {
              name: "Jacob Coleman",
              role: "Oud Distiller",
              imageSrc: "https://img.b2bpic.net/free-photo/funny-bearded-male-chinese-tea-ceremony_613910-8152.jpg",
              imageAlt: "Funny bearded male at Chinese tea ceremony."
            },
            {
              name: "Chloe Bennett",
              role: "Lead Formulator",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-girl-sitting-with-cream_1157-31106.jpg",
              imageAlt: "Beautiful girl sitting with cream"
            },
            {
              name: "Owen Walsh",
              role: "Maceration Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/male-car-mechanic-using-tablet-device-car-repair-shop_23-2150367538.jpg",
              imageAlt: "Male car mechanic using tablet device in the car repair shop"
            },
            {
              name: "Megan Shaw",
              role: "Glassware Artisan",
              imageSrc: "https://img.b2bpic.net/free-photo/professional-artisan-job-workshop_23-2148801597.jpg",
              imageAlt: "Professional artisan job at the workshop"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassColumns" data-webild-section-id="PricingGlassColumns-1" data-section="pricing">
        <PricingGlassColumns
          tag="Sizing"
          title="Select your volume"
          description="Every extrait arrives in custom dark glass with gold accents."
          items={[
            {
              title: "Essentials",
              price: "650 MAD",
              period: "30ml travel size",
              description: "Compact size ideal for journey and daily refresh.",
              features: [
                "30ml extrait spray",
                "Dark glass bottle",
                "Gold monogram cap",
                "Complimentary sample"
              ],
              button: {
                text: "Order via WhatsApp",
                href: "#contact"
              }
            },
            {
              title: "Signature",
              price: "1200 MAD",
              period: "50ml classic size",
              description: "Our standard volume crafted for daily indulgence.",
              features: [
                "50ml extrait spray",
                "Dark glass bottle",
                "Gold monogram cap",
                "Complimentary sample",
                "Insured shipping"
              ],
              button: {
                text: "Order via WhatsApp",
                href: "#contact"
              }
            },
            {
              title: "Connoisseur",
              price: "1800 MAD",
              period: "100ml full size",
              description: "Generous full size bottle for deep fragrance lovers.",
              features: [
                "100ml extrait spray",
                "Dark glass bottle",
                "Gold monogram cap",
                "Two sample vials",
                "Insured shipping"
              ],
              button: {
                text: "Order via WhatsApp",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="shop" data-webild-section="GalleryGlassRail" data-webild-section-id="GalleryGlassRail-1" data-section="shop">
        <GalleryGlassRail
          tag="Les Extraits"
          title="Signature Extrait de Parfum Collection"
          description="Discover handcrafted extraits woven with precious Moroccan oud, rare florals, and rich warm amber."
          items={[
            {
              title: "Ghazal Extrait",
              meta: "Apple & Iris",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mt18bmntHHcAOWdv7N7PLvqxgu/uploaded-1796502739184-mjs5wsea.jpg",
              imageAlt: "Ghazal Extrait",
              href: "#pricing"
            },
            {
              title: "Layl Extrait",
              meta: "Rose & Oud",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mt18bmntHHcAOWdv7N7PLvqxgu/uploaded-1796502739301-49tt76h1.jpg",
              imageAlt: "Layl Extrait",
              href: "#pricing"
            },
            {
              title: "Zahra Extrait",
              meta: "Floral & Vanilla",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Mt18bmntHHcAOWdv7N7PLvqxgu/uploaded-1796502739110-a7fx6a71.jpg",
              imageAlt: "Zahra Extrait",
              href: "#pricing"
            },
            {
              title: "Sahara Extrait",
              meta: "Spices & Tobacco",
              imageSrc: "https://img.b2bpic.net/free-photo/rendering-minimalist-podium-soft-colours_23-2150704128.jpg",
              imageAlt: "Rendering of minimalist podium in soft colours",
              href: "#pricing"
            },
            {
              title: "Ambar Extrait",
              meta: "Amber & Vanilla",
              imageSrc: "https://img.b2bpic.net/free-photo/dreamy-aesthetic-cosmetic-product-with-fresh-background_23-2151382792.jpg",
              imageAlt: "Dreamy aesthetic cosmetic product with fresh background",
              href: "#pricing"
            },
            {
              title: "Layali Extrait",
              meta: "Oud & Caramel",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-mulled-wine-glass-decorative-bottle-wooden-board_140725-12821.jpg",
              imageAlt: "Side view of mulled wine in a glass decorative bottle on a wooden board",
              href: "#pricing"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag="Reviews"
          title="Whispers from our clientele"
          items={[
            {
              quote: "The oud in Layl is transformative. It develops into the most velvety rose and wood notes on skin.",
              name: "Chloe Bennett",
              role: "Extrait Collector",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-portrait-teenager-woman_23-2149453354.jpg",
              imageAlt: "Beautiful portrait of teenager woman"
            },
            {
              quote: "Ghazal captures the rich soul of autumn with its warmth of spiced apple and tonka bean.",
              name: "Kevin Foster",
              role: "Perfume Collector",
              imageSrc: "https://img.b2bpic.net/free-photo/studio-portrait-stylish-blond-male-dressed-blue-suit_613910-12746.jpg",
              imageAlt: "Studio portrait of stylish blond male dressed in a blue suit."
            },
            {
              quote: "Zahra is subtle yet enduringly elegant. The white floral notes radiate sophistication all evening.",
              name: "Lauren Hayes",
              role: "Fragrance Lover",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-girl-dark-sweater-standing-near-lamps_114579-81884.jpg",
              imageAlt: "Portrait of a beautiful girl in dark sweater standing near lamps ."
            },
            {
              quote: "Saffran leather notes are sublime. It has quickly become my signature fragrance for formal evenings.",
              name: "Jacob Coleman",
              role: "Scent Enthusiast",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-young-man-white-suit-with-embroidery-sits-windowsill-before-bright-window_8353-8275.jpg",
              imageAlt: "Handsome young man in white suit with embroidery sits on a windowsill before bright window"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag="Help"
          title="Before you order"
          description="Details on shipping across Morocco, discovery sets, and direct ordering."
          items={[
            {
              title: "What is the delivery time across Morocco?",
              description: "Deliveries within Morocco arrive within 2 to 4 business days via express courier."
            },
            {
              title: "Can I request a sample kit before purchasing?",
              description: "Yes, our discovery set includes samples of all 10 Extrait de Parfum creations in our collection."
            },
            {
              title: "How does ordering via WhatsApp work?",
              description: "Select your volume and click Add to Bag to send your order details directly to our WhatsApp concierge at +212 620-370870."
            },
            {
              title: "Where is Maison Ghazzi based?",
              description: "Maison Ghazzi is an artisanal perfume atelier rooted in Morocco, crafting high-concentration Extrait de Parfum."
            },
            {
              title: "How do I inquire about returns or support?",
              description: "Connect with our atelier support directly via WhatsApp for dedicated assistance with returns or exchanges."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title="Order Directly on WhatsApp"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Enter your full name"
            },
            {
              name: "phone",
              label: "WhatsApp Number",
              type: "tel",
              placeholder: "+212 620-370870"
            },
            {
              name: "address",
              label: "Delivery Address",
              type: "text",
              placeholder: "City and street address"
            },
            {
              name: "details",
              label: "Order Details",
              type: "textarea",
              placeholder: "Fragrance choice and bottle size"
            }
          ]}
          buttonText="Order on WhatsApp"
          successText="Your concierge request has been prepared for WhatsApp checkout."
          imageSrc="https://img.b2bpic.net/free-photo/retro-theatre-scene-celebrate-world-theatre-day_23-2151211473.jpg"
          imageAlt="Retro theatre scene to celebrate world theatre day"
          sendingText="Connecting..."
          errorText="Unable to process. Please try again."
        />
      </div>
    </>
  );
}
