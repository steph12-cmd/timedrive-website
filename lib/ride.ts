/**
 * CONTENT FOR THE "RIDE" (E-HAILING) PAGE.
 * Facts come from the existing timedrive.net site (features, vehicle classes, cities, phones, address).
 * Anything marked PLACEHOLDER is wording I added and should be confirmed by the client.
 */

export const ride = {
  title: "Book a ride with TimeDrive",
  intro:
    "TimeDrive is an on-demand taxi e-hailing service in Nigeria. We connect drivers with riders, with attention to safety, timeliness, comfort and affordability.",

  // Office and ride-line contacts from the existing timedrive.net site
  address: "54/56 Opebi Road, Salvation Bus Stop, Opebi, Ikeja, Lagos",
  phones: [
    { display: "0702 609 2111", tel: "+2347026092111" },
    { display: "0702 609 2112", tel: "+2347026092112" },
    { display: "0702 609 2113", tel: "+2347026092113" },
  ],
  email: "contact@timedrive.net",

  // App download links. Paste the real links here and the download buttons appear.
  // Leave them empty ("") and the buttons stay hidden.
  playStoreUrl: "",
  appStoreUrl: "",

  // Photos for the page. Download them from the old site, put them in /public/ride/
  // and set the path, e.g. heroImage: "/ride/td-taxi.jpg". Empty = styled placeholder.
  heroImage: "/ride/td-taxi.jpg",

  // Names are from the old site. PLACEHOLDER: the short descriptions are my wording.
  vehicles: [
    { name: "TD-Basic", icon: "car", text: "Affordable everyday rides for getting around the city." },
    { name: "TD-Classy", icon: "sparkles", text: "A more comfortable, stylish ride for when it matters." },
    { name: "TD-Space Bus", icon: "bus", text: "Extra room for groups, families and luggage." },
  ],

  // The seven features listed on the old site
  features: [
    { icon: "armchair", title: "Comfort", text: "Comfortable rides, with drivers rated by the riders they serve." },
    { icon: "navigation", title: "Any Address Pick-up", text: "Book a ride from any location to any destination." },
    { icon: "bell", title: "Instant Alerts", text: "Get an alert for every financial transaction." },
    { icon: "card", title: "Payment", text: "A secure in-app payment system." },
    { icon: "star", title: "Trip Rating", text: "Riders and drivers rate each other after every trip." },
    { icon: "receipt", title: "Instant Reports", text: "Receive a trip report and receipt for every ride." },
    { icon: "gift", title: "Ride & Earn", text: "Earn a discount on your next ride for every completed ride." },
  ],

  // PLACEHOLDER: simple steps built from the features above. Confirm with the client.
  steps: [
    { title: "Download the app", text: "Get the free TimeDrive app on your phone." },
    { title: "Book your ride", text: "Choose your pick-up address, destination and vehicle." },
    { title: "Ride and pay securely", text: "Pay in the app and get an alert for the transaction." },
    { title: "Rate and earn", text: "Rate your trip, get your receipt and earn a discount on your next ride." },
  ],

  cities: ["Lagos", "Abuja"],
  citiesNote: "More cities coming soon.",

  enquiryGeneral: "E-hailing / Ride",
  enquiryDriver: "Become a TimeDrive Driver",
};