// Portfolio Data
import profileImage from "./assets/photo_2026-04-02_22-24-10.jpg";

export const portfolioData = {
  hero: {
    greeting: "Hi I am",
    name: "Ejara Worku",
    role: "Software Engineer",
    description: "A passionate Software Engineer with expertise in Fullstack Development, Software Testing, Network Engineering, Graphics Design, and Video Editing. Aspiring to be a prominent Cybersecurity Engineer.",
    resumeUrl: "#", // User needs to provide their own CV link here later
    photoUrl: profileImage,
  },
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "15+", label: "Projects Done" },
    { value: "10+", label: "Happy Clients" },
  ],
  services: [
    { title: "Fullstack Development", description: "Building robust modern web applications." },
    { title: "Networking & Security", description: "Designing secure and scalable network solutions." },
    { title: "Software Testing", description: "Ensuring high-quality and reliable software delivery." },
    { title: "Graphics & Video Editing", description: "Creating stunning visual assets and video content." }
  ],
  projects: [
    {
      title: "Secure E-Voting System",
      category: "Fullstack / Security",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "https://secure-digital-voting-platform.vercel.app/"
    },
    {
      title: "Network Infrastructure Design",
      category: "Network Engineering",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "#"
    },
    {
      title: "Modern E-Commerce App",
      category: "Fullstack Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "#"
    }
  ],
  socials: [
    { platform: "LinkedIn", link: "#" },
    { platform: "GitHub", link: "#" },
    { platform: "Twitter", link: "#" },
  ],
  contact: {
    email: "ejarawo@gmail.com",
    phone: "+251937161675",
    address: "Addis Ababa, Ethiopia",
    web3formsKey: "1bc7d873-e8cf-448e-975f-04723e2ad07f", // Get your free access key from https://web3forms.com/
  }
};
