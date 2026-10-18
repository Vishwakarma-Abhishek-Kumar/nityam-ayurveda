// Editable clinic content. Replace placeholders in [brackets] with verified details.
export const clinic = {
  name: "Nityam Ayurveda",
  visitName: "Nityam Ayurveda Panchkarma Clinic",
  vaidya: "Vaidya Nidhi Pandya",
  address: "[Clinic address]",
  phone: "[Phone number]",
  whatsapp: "[WhatsApp number]", // digits only for wa.me link, e.g. 919800000000
  email: "[Email address]",
  hours: "[Opening hours]",
  mapsUrl: "https://maps.google.com",
  instagram: "https://www.instagram.com/_nityam_ayurveda",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Conditions", href: "#conditions" },
  { label: "Panchkarma", href: "#panchkarma" },
  { label: "Vaidya", href: "#vaidya" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const conditions = [
  {
    title: "Gut Health",
    text: "Support for digestive wellness and healthier daily routines.",
    icon: "Sprout",
  },
  {
    title: "Acne & Pigmentation",
    text: "Personalized Ayurvedic approaches for skin wellness.",
    icon: "Sparkles",
  },
  { title: "Skin Diseases", text: "Holistic assessment and individualized care.", icon: "Leaf" },
  {
    title: "Joint Pain",
    text: "Ayurvedic approaches focused on mobility and wellbeing.",
    icon: "Bone",
  },
  {
    title: "Menstrual Disorders",
    text: "Personalized support for women's menstrual wellness.",
    icon: "Moon",
  },
  {
    title: "Obesity & Weight Management",
    text: "Lifestyle-focused Ayurvedic guidance for healthier habits.",
    icon: "Scale",
  },
  {
    title: "Thyroid",
    text: "Individualized wellness support alongside appropriate medical care.",
    icon: "Activity",
  },
  {
    title: "Diabetes",
    text: "Lifestyle and Ayurvedic wellness guidance alongside conventional care.",
    icon: "Droplet",
  },
  {
    title: "Hair Loss & Hair Growth",
    text: "Approaches focused on scalp, hair and overall wellbeing.",
    icon: "Flower2",
  },
  {
    title: "Mental Health & Stress",
    text: "Holistic support for stress, lifestyle and emotional wellbeing.",
    icon: "Brain",
  },
] as const;

export const journey = [
  {
    n: "01",
    title: "Consultation",
    text: "Understanding your concerns, lifestyle and individual needs.",
  },
  { n: "02", title: "Assessment", text: "Developing an individualized Ayurvedic approach." },
  { n: "03", title: "Preparation", text: "Preparing the body according to the personalized plan." },
  { n: "04", title: "Panchkarma", text: "Therapies selected according to individual assessment." },
  {
    n: "05",
    title: "Post-Therapy Care",
    text: "Lifestyle and wellness guidance following treatment.",
  },
];

export const approach = [
  {
    title: "Personalized Care",
    text: "Every plan begins with you — your constitution, history and daily life.",
  },
  {
    title: "Ayurvedic Approach",
    text: "Guided by classical Ayurvedic principles, applied thoughtfully today.",
  },
  {
    title: "Panchkarma Therapies",
    text: "Therapies chosen only after careful individual assessment.",
  },
  {
    title: "Lifestyle Guidance",
    text: "Practical advice on diet, routine and rest that fits your life.",
  },
  {
    title: "One-on-One Attention",
    text: "Unhurried consultations with time to listen and explain.",
  },
  { title: "Holistic Wellness", text: "Care that considers body, mind and daily habits together." },
];

export const steps = [
  "Book Consultation",
  "Meet Vaidya",
  "Personalized Assessment",
  "Begin Your Wellness Plan",
];

// Add verified testimonials here: { quote, name, detail }
export const testimonials = [
  {
    quote: "Verified patient testimonial will be added here.",
    name: "[Patient name]",
    detail: "[Area of care]",
  },
  {
    quote: "Verified patient testimonial will be added here.",
    name: "[Patient name]",
    detail: "[Area of care]",
  },
  {
    quote: "Verified patient testimonial will be added here.",
    name: "[Patient name]",
    detail: "[Area of care]",
  },
];

export const faqs = [
  {
    q: "What is Panchkarma?",
    a: "Panchkarma is a set of classical Ayurvedic therapies traditionally used as part of a personalized care plan. Which therapies are suitable — if any — is decided only after an individual consultation and assessment.",
  },
  {
    q: "How does an Ayurvedic consultation work?",
    a: "The Vaidya takes time to understand your concerns, health history, lifestyle, diet, sleep and routine. Based on this, an individualized Ayurvedic approach is discussed with you.",
  },
  {
    q: "Do I need a consultation before Panchkarma?",
    a: "Yes. A consultation is essential so that therapies can be considered according to your individual health, needs and suitability.",
  },
  {
    q: "How long does Panchkarma take?",
    a: "Duration varies from person to person and depends on the individual assessment and plan. The Vaidya will discuss an appropriate timeline with you during consultation.",
  },
  {
    q: "What happens during the first consultation?",
    a: "You'll discuss your concerns, history and lifestyle. You may receive initial dietary and lifestyle guidance and a discussion of possible next steps.",
  },
  {
    q: "Can Ayurveda be used alongside conventional healthcare?",
    a: "Ayurvedic care can often be considered alongside conventional medical care. Please do not stop or change any prescribed medication without speaking to your doctor, and share all current treatments with the Vaidya.",
  },
  {
    q: "How should I prepare for my consultation?",
    a: "Bring any recent reports, a list of current medicines or supplements, and notes on your symptoms, diet and daily routine.",
  },
];
