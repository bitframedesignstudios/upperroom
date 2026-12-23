// Edit your church's details here. Everything below is placeholder text.
export const church = {
  name: "Upper Room Int'L Church",
  tagline: "A place to belong, believe, and serve.",
  address: "23890 Alessandro Blvd Ste F2, Moreno Valley, CA 92553",
  phone: "(951) 208-2251",
  email: "Jesussolutionmv@gmail.com",
  services: ["Sunday Bible study, 10:30 AM", "Sunday service, 11:00 AM–1:00 PM"],
};

export const recurringEvents = [
  { day: "Monday", name: "Bible study", time: "7:00–9:00 PM" },
  { day: "Thursday", name: "Redemption service", time: "7:00–9:00 PM" },
  { day: "Sunday", name: "Bible study", time: "10:30–11:00 AM" },
  { day: "Sunday", name: "Sunday service", time: "11:00 AM–1:00 PM" },
  { day: "Last Saturday of every month", name: "Prayer meeting", time: "8:00 AM–12:00 PM" },
];

export const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/mission", label: "Mission" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

// To use a photo, put it in /public and add: image: "/your-photo.jpg"
export const slides = [
  { title: "Welcome home", text: "Come as you are. There is a seat for you.", href: "/about", cta: "Meet our church", image: "/assets/hero1.png" },
  { title: "Worship with us", text: "Sunday Bible study at 10:30 AM; service at 11:00 AM.", href: "/contact", cta: "Plan your visit", image: "/assets/hero2.png" },
  { title: "Solutions Center", text: "Faith at work in our city.", href: "/mission", cta: "Read our mission", image: "/assets/hero3.png" },
];

export const photos = [
  { caption: "Sunday worship" }, { caption: "Youth ministry" }, { caption: "Choir" },
  { caption: "Baptism Sunday" }, { caption: "Community meal" }, { caption: "Outreach day" },
];
