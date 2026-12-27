import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";

import CodeRev from "../assets/CodeRev.png";
import Mindscribe from "../assets/Mindscribe.png";
import QuickShop from "../assets/QuickShop.png";
import TexttoEmoji from "../assets/TexttoEmoji.png";
import RAGProject from "../assets/RAG.png";

export const LINKS = [
  { id: "home", name: "Home" },
  { id: "about", name: "About" },
  { id: "projects", name: "Projects" },
  { id: "experience", name: "Experience" },
  { id: "contact", name: "Contact" },
];

export const MARQUEE_TEXT =
  "JAVA,React,Node,MongoDB,Express,Redux,Tailwind,Postman,Framer-Motion,SQL,";

export const PROJECTS = [
  {
    id: 1,
    title: "RAG Assistant",
    description:
      "Built an enterprise-style **Agentic RAG AI assistant** using Next.js, FastAPI, LangChain, and LangGraph to answer queries from internal documents. Implemented document ingestion, recursive chunking, Gemini embeddings, and Pinecone vector search with **query rewriting, document grading, MMR retrieval, and metadata filtering**. Features conversational memory, conditional workflow routing, source attribution, and real-time streaming responses. Uses PostgreSQL for persistent document and conversation management, with Docker-based containerization and cloud deployment.",
    imgSrc: RAGProject,
    link: "https://rag-assistant-frontend-nine.vercel.app/",
  },
  {
    id: 2,
    title: "MindScribe",
    description:
      "MindScribe leverages AI with the MERN stack to revolutionize blogging—offering real-time writing assistance, intuitive content management, and a user-friendly platform for creators to share impactful ideas.",
    imgSrc: Mindscribe,
    link: "https://mindscribe-blogify.vercel.app/",
  },
  {
    id: 3,
    title: "AI-Code Rev",
    description:
      "AI CodeRev is an AI-powered code review tool that analyzes and provides insights on code quality, best practices, and optimizations.",
    imgSrc: CodeRev,
    link: "https://ai-code-reviewer-frontend.onrender.com/",
  },
  {
    id: 4,
    title: "Quick-Shop",
    description:
      "A modern e-commerce web app with debounced search, dynamic filtering, cart functionality, and an integrated payment flow — enhanced with smart product recommendations for a personalized user experience.",
    imgSrc: QuickShop,
    link: "https://quickk-shop.netlify.app/",
  },
  {
    id: 5,
    title: "Message-Encryption-Decryption",
    description:
      "It's a secure tool that converts text into emojis for encryption and decrypts them back to text using ASCII values.",
    imgSrc: TexttoEmoji,
    link: "https://parthsingh14.github.io/Text-to-Emoji/",
  },
];

export const SOCIAL_MEDIA_LINKS = [
  {
    href: "https://www.instagram.com/parth.sx?igsh=aGxvbDN6YmgwNGxm",
    icon: (
      <FaInstagram
        size={26}
        className="transition duration-300 hover:text-[var(--primary)] hover:opacity-80"
      />
    ),
  },
  {
    href: "https://github.com/Parthsingh14",
    icon: (
      <FaGithub
        size={26}
        className="transition duration-300 hover:text-[var(--primary)] hover:opacity-80"
      />
    ),
  },
  {
    href: "https://www.linkedin.com/in/parth-singh-5797a424a",
    icon: (
      <FaLinkedin
        size={26}
        className="transition duration-300 hover:text-[var(--primary)] hover:opacity-80"
      />
    ),
  },
];

export const CONTACT = {
  text: "Interested in collaborating, building scalable products, or discussing AI and full-stack development? Feel free to reach out. I’m always open to meaningful conversations, exciting ideas, and opportunities to create impactful solutions.",
  email: "parthsingh503@gmail.com",
  phone: "+91-6394057423",
};
