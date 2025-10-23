export const menuItems = [
  { name: "Home", href: "/" },
  {
    name: "About us",
    href: "/about",
    submenu: [
      { name: "Company Profile", href: "/about/company-profile" },
      { name: "Board of Directors", href: "/about/board-of-directors" },
      { name: "Professional Team", href: "/about/professional-team" },
    ],
  },
  {
    name: "Student Visa",
    href: "/student-visa",
    submenu: [
      { name: "Visa Counselling", href: "/student-visa/counselling" },
      { name: "Admission Assistance", href: "/student-visa/admission-assistance" },
      { name: "Embassy", href: "/student-visa/embassy" },
      { name: "Air Ticket", href: "/student-visa/air-ticket" },
      { name: "Pre & Post Departure Support", href: "/student-visa/pre-post-departure" },
    ],
  },
  {
    name: "Hajj & Umrah",
    href: "/hajj-umrah",
    submenu: [
      { name: "Hajj", href: "/hajj-umrah/hajj" },
      { name: "Umrah", href: "/hajj-umrah/umrah" },
      { name: "Economy Package", href: "/hajj-umrah/economy-hajj-package" },
      { name: "Standard Package", href: "/hajj-umrah/standard-hajj-package" },
      { name: "Deluxe Package", href: "/hajj-umrah/deluxe-hajj-package" },
    ],
  },
  {
    name: "Tours & Travels",
    href: "/tours-travels",
    submenu: [
      { name: "Tourist Visa", href: "/tours-travels/tourist-visa" },
      { name: "Schengen Visit Visa", href: "/tours-travels/schengen-visa" },
      { name: "Asia Tours", href: "/tours-travels/asia-tours" },
      { name: "Tour Package", href: "/tours-travels/tour-package" }
    ],
  },
  {
    name: "Air Ticketing",
    href: "/air-ticketing",
  },
  { name: "Contact", href: "/contact" },
];
























export const company = {
  name: "TRADELIZ LIMITED.",
  status: "Company (Private Limited)",
  chairman: "Mrs. Bhithika Parvin Hoque",
  managingDirector: "Mohammad Anamul Hoque",
  directors: ["Eng Abu Bakkar Siddique", "Mr. Omar Faruk"],
  businessNature: "Manpower Placement",
  license: "RL-1537",
  office: "56, Kamal Ataturk Avenue, Banani, Dhaka, Bangladesh",
  telephone: ["+88 02 41082691", "02 41082690"],
  facsimile: "+88 02 41082691",
  mobile: "+88 01671 777774",
  email: "info@tradeliz.com",
  website: "www.tradeliz.com",
  bankers: ["Eastern Bank Limited (EBL)", "Social Islami Bank (SIBL)"],
  membership: [
    "Bangladesh Association of International Recruiting Agents (BAIRA)",
    "The Dhaka Chamber of Commerce & Industries (DCCI)",
    "Association of Travel Agents of Bangladesh (ATAB)",
  ],
};


export const TravelFeatures = [
  {
    title: "Extensive Network",
    description: "Access a wide range of airlines and hotels.",
  },
  {
    title: "Competitive Prices",
    description: "Get the best deals for your travel needs.",
  },
  {
    title: "Customized Itineraries",
    description: "Tailored travel plans to suit your preferences.",
  },
];

export const EducationalFeatures = [
  {
    title: "Personalized Consultation",
    description: "Tailored advice to match your academic goals.",
  },
  {
    title: "Visa Assistance",
    description: "Expert guidance through the visa application process.",
  },
  {
    title: "Pre-Departure Support",
    description: "Comprehensive preparation for your journey abroad.",
  },
];

export const packages = [
  {
    id: 1,
    title: "Economy Package",
    description:
      "Our Economy Package offers affordable options without compromising on comfort and convenience. Includes essential services and accommodations for a fulfilling pilgrimage.",
    image: "/baitul-haram.webp",
    buttonText: "Learn More",
  },
  {
    id: 2,
    title: "Standard Package",
    description:
      "The Standard Package provides a balanced blend of comfort and affordability. Enjoy comfortable accommodations and comprehensive support throughout your journey.",
    image: "/standard-package.webp",
    buttonText: "Learn More",
  },
  {
    id: 3,
    title: "Deluxe Package",
    description:
      "Experience unparalleled luxury and convenience with our Deluxe Package. Enjoy premium accommodations, personalized services, and exclusive access to amenities.",
    image: "/deluxe-package.webp",
    buttonText: "Learn More",
  },
];

export const review = [
  {
    id: 1,
    name: "Amina Rahman",
    review:
      "  Participating in the Hajj with Tradeliz Limited was a life-changing experience. Their team was supportive and professional throughout, making our pilgrimage smooth and memorable. Highly recommended for anyone seeking a reliable service provider.",
    image: "/women.png",
    company: "Bangladesh Hajj Group",
    designation: "Travel Enthusiast",
  },
  {
    id: 3,
    name: "Fatima Begum",
    review:
      "Thanks to Tradeliz Limited, our Umrah trip was seamless and spiritually enriching. Their team’s attention to detail and personalized care made all the difference. We will definitely choose their services again for future pilgrimages.",
    image: "/baitul-haram.webp",
    company: "Bangladesh Umrah Group",
    designation: "Devoted Muslim",
  },
  {
    id: 2,
    name: "Mohammad Karim",
    review:
      "Our experience with Tradeliz Limited was exceptional. From visa processing to accommodation, everything was handled efficiently. Their dedication ensured our spiritual journey was peaceful and fulfilling. We are grateful for their excellent service.",
    image: "/men.jpg",
    company: "Dhaka Hajj Committee",
    designation: "Pilgrim",
  },
];


export const destinations = [
  {
    name: "China",
    img: "/new-version/china.jpg",
    desc: "China is a land of ancient wonders and modern marvels. From the breathtaking Great Wall stretching across thousands of kilometers, to the majestic Forbidden City in Beijing and the Terracotta Army in Xi’an, China offers travelers a unique blend of history, culture, and tradition. Beyond its heritage, cities like Shanghai and Shenzhen showcase the country's rapid modernization and futuristic skyline. Our visa support ensures that your journey to China is smooth and worry-free, helping you explore tea plantations, vibrant local markets, and UNESCO World Heritage Sites. Whether you seek cultural immersion or natural beauty like the Yellow Mountains, we make your Chinese adventure unforgettable.",
  },
  {
    name: "Malaysia",
    img: "/new-version/malaysia.jpg",
    desc: "Malaysia is a multicultural paradise offering diverse travel experiences. The capital city Kuala Lumpur is famous for the iconic Petronas Twin Towers, while Penang is known as the food capital of Asia with a rich colonial history. Langkawi and the Perhentian Islands are perfect for beach lovers, offering crystal-clear waters and marine life. Nature enthusiasts can explore the rainforests of Borneo and spot exotic wildlife like orangutans. Our Malaysia visa service ensures a hassle-free experience, giving you the chance to immerse yourself in the fusion of Malay, Chinese, and Indian cultures, stunning landscapes, and warm hospitality that Malaysia is famous for.",
  },
  {
    name: "Singapore",
    img: "/new-version/singapore.jpg",
    desc: "Singapore is a world-class destination that perfectly balances urban sophistication with natural beauty. From the futuristic Gardens by the Bay and the stunning Marina Bay Sands to the family-friendly Sentosa Island, Singapore offers endless attractions for travelers. Shoppers will love Orchard Road, while foodies can indulge in hawker centers that serve affordable yet delicious global cuisines. With a safe, clean, and efficient transport system, exploring Singapore is a breeze. Our visa experts help you secure approval quickly, ensuring you don’t miss must-see attractions like the Singapore Flyer, Chinatown, Little India, and the incredible Night Safari.",
  },
  {
    name: "Dubai",
    img: "/new-version/dubai.webp",
    desc: "Dubai is the ultimate destination for luxury, adventure, and cultural exploration. Known for its record-breaking skyscrapers like the Burj Khalifa, Dubai Mall’s endless shopping experiences, and the luxurious Palm Jumeirah, this city is a modern marvel. But Dubai is more than just glamour; you can enjoy thrilling desert safaris, dhow cruises on Dubai Creek, and explore traditional souks full of gold and spices. Dubai’s hospitality, world-class resorts, and exciting nightlife make it one of the most visited cities in the world. Our visa assistance makes the process quick and easy, so you can focus on experiencing the best of Dubai.",
  },
  {
    name: "Thailand",
    img: "/new-version/thailand.jpg",
    desc: "Thailand, often called the Land of Smiles, is a favorite among tourists worldwide. Bangkok offers a vibrant mix of nightlife, street markets, and ornate temples like Wat Arun and the Grand Palace. For beach lovers, Phuket, Krabi, and Koh Samui provide pristine sandy shores and clear waters. Chiang Mai, in the north, is known for its mountainous beauty, night bazaars, and spiritual retreats. Thailand also offers unique cultural festivals, delicious street food, and affordable luxury experiences. With our visa guidance, you can enjoy a worry-free trip, exploring both the bustling cities and serene islands of Thailand.",
  },
  {
    name: "Maldives",
    img: "/new-version/maldives.jpg",
    desc: "The Maldives is a tropical paradise like no other. Famous for its overwater villas, turquoise lagoons, and white sandy beaches, it’s a dream destination for honeymooners and luxury seekers. Beyond relaxation, Maldives offers exciting water sports such as scuba diving, snorkeling, and dolphin watching. Each island resort is a world in itself, offering privacy, world-class spas, and unmatched hospitality. Our visa service makes planning your Maldives trip simple and convenient, giving you more time to focus on creating unforgettable memories in one of the most stunning destinations on Earth.",
  },
  {
    name: "Indonesia",
    img: "/new-version/indonesia.jpg",
    desc: "Indonesia is a vast and diverse country made up of over 17,000 islands, each offering unique experiences. Bali, the most popular destination, is known for its beaches, rice terraces, temples, and vibrant nightlife. Jakarta is a bustling capital full of modern skyscrapers and cultural landmarks. Yogyakarta and Borobudur give travelers a glimpse into ancient history and spirituality, while Komodo Island is home to the famous Komodo dragons. Whether you want adventure, relaxation, or cultural immersion, Indonesia has it all. With our visa support, your trip to this tropical paradise becomes easy and stress-free.",
  },
  {
    name: "Vietnam",
    img: "/new-version/vietnam.jpg",
    desc: "Vietnam is one of Asia’s most beautiful destinations, offering travelers a mix of natural wonders and rich culture. Halong Bay’s limestone karsts are a must-see, while Hanoi and Ho Chi Minh City provide vibrant street life, delicious local food, and historical attractions. Travelers can explore the ancient town of Hoi An, trek through Sapa’s rice fields, or relax on the beaches of Da Nang. Vietnam’s charm lies in its hospitality, scenic landscapes, and affordability. Our visa assistance ensures a smooth process, so you can fully enjoy the breathtaking beauty and cultural richness of Vietnam.",
  },
];