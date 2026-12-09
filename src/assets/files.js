// ✅ Main Images
import jobhome1 from '../assets/jobapp/home2.png'
import gemini from '../assets/gemini/gemini.png'
import movie1 from '../assets/moiveapp/movie1.png'
import spotyfy from '../assets/spotyfy/spotyfy.png'
import shopsite from '../assets/shopsite/shop3.png'
import allj from '../assets/simple/all.jpg'
import movieBookingHome from '../assets/moviebooking/home.png'

// ✅ PingUp Images
import pingupHome from '../assets/pingup/home.png'
import pingupHome2 from '../assets/pingup/home2.png'
import pingupLogin from '../assets/pingup/login.png'
import pingupSignup from '../assets/pingup/signpu.png'
import pingupChat from '../assets/pingup/chat.png'
import pingupConnection from '../assets/pingup/connection.png'
import pingupDiscover from '../assets/pingup/discover.png'
import pingupMsg from '../assets/pingup/msg.png'
import pingupProfile from '../assets/pingup/profile.png'

// ✅ Job App Images
import joblist from '../assets/jobapp/joblist.png'
import searchfilter from '../assets/jobapp/searchfiler.png'
import optionfilter from '../assets/jobapp/optionfilter.png'
import reclog from '../assets/jobapp/recruiter.png'
import manage from '../assets/jobapp/manage.png'
import post from '../assets/jobapp/postjob.png'
import action from '../assets/jobapp/action.png'
import ai from '../assets/jobapp/ai.png'

// ✅ Movie App Images
import movie2 from '../assets/moiveapp/movie2.png'
import movie3 from '../assets/moiveapp/movie3.png'
import moviesearch from '../assets/moiveapp/moviesearch.png'

// ✅ Shop Website Images
import shophome from '../assets/shopsite/shop3.png'
import shop2 from '../assets/shopsite/shop2.png'
import shop3 from '../assets/shopsite/shop4.png'

// ✅ Simple projects Images
import passgen from './simple/passgen.png'
import calcu from './simple/calculator.png'
import agecal from './simple/agecalculator.png'
import bmi from './simple/bmi.png'
import weather from './simple/weather.png'

// ✅ Assets Object
export const assets = {
  // main
  jobhome1,
  gemini,
  movie1,
  spotyfy,
  shopsite,
  allj,
  movieBookingHome,
  
  // pingup
  pingupHome,
  pingupHome2,
  pingupLogin,
  pingupSignup,
  pingupChat,
  pingupConnection,
  pingupDiscover,
  pingupMsg,
  pingupProfile,

  // job app
  joblist,
  searchfilter,
  optionfilter,
  reclog,
  manage,
  post,
  action,
  ai,

  // movie app
  movie2,
  movie3,
  moviesearch,

  // shop
  shophome,
  shop2,
  shop3,

  // simple projects
  passgen,
  calcu,
  agecal,
  bmi,
  weather
}

// ✅ Main Project Array
export const mainproject = [
  {
    id: 1,
    title: "PingUp - Realtime Chat App",
    image: pingupHome,
    liveUrl: "https://pingup-frontend-mu.vercel.app/login",
    description:
      "A MERN stack real-time chat application featuring direct messaging, group conversations, online/offline indicators, custom user profiles, and active user discovery.",
    imageCollection: [
      pingupHome,
      pingupHome2,
      pingupLogin,
      pingupSignup,
      pingupChat,
      pingupConnection,
      pingupDiscover,
      pingupMsg,
      pingupProfile
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "Tailwind CSS"],
    features: [
      "Real-time instant messaging using Socket.io web sockets.",
      "Online/offline status indicators for active connections.",
      "Dynamic search and connection options to discover users.",
      "Sleek and responsive chat panel layout with rich media supports.",
      "Custom profiles with profile picture uploads and credentials editing."
    ]
  },
  {
    id: 8,
    title: "Movie Ticket Booking Platform",
    image: movieBookingHome,
    liveUrl: "https://movie-booking-frontend-pi.vercel.app/",
    featured: true,
    description:
      "A MERN stack movie booking platform where theatre owners publish movies and showtimes, customers reserve seats, and a super admin manages every user and merchant.",
    imageCollection: [movieBookingHome],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth", "Tailwind CSS"],
    features: [
      "Theatre owners add movies, screens, showtimes, and seat inventory.",
      "Customers browse shows, choose seats, and book tickets online.",
      "A super admin manages users, merchants, and platform-wide activity.",
      "Separate role-based dashboards for admins, theatre owners, and customers.",
      "Secure authentication with booking history and merchant approvals."
    ]
  },
  {
    id: 2,
    title: "Job Application Portal",
    image: jobhome1,
    featured: true,
    description:
      "A full-stack MERN job portal integrated with an AI assistant that allows users to ask job-related questions and get instant responses.",
    imageCollection: [joblist, ai, searchfilter, optionfilter, reclog, manage, post],
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "OpenAI API"],
    features: [
      "Job listings with advanced multi-category filters.",
      "AI-powered interview guidance chatbot integration.",
      "Recruiter dashboard to manage candidates, post jobs, and track applications.",
      "Candidate profile creator with PDF resume upload features."
    ]
  },
  {
    id: 3,
    title: "Movie App",
    image: movie1,
    description:
      "A ReactJS-based movie review and filter app that fetches trending movies from an API, displays ratings, and provides detailed movie information.",
    imageCollection: [movie2, movie3, moviesearch],
    techStack: ["React.js", "Tailwind CSS", "TMDB API", "Context API"],
    features: [
      "Live API integration to fetch real-time trending movies.",
      "Search, sort, and categorise systems for film reviews.",
      "Detailed film descriptions with trailers and cast lists."
    ]
  },
  {
    id: 4,
    title: "Electronic Shop Website",
    image: shopsite,
    description:
      "An electronic shopping website built with ReactJS, featuring product listings, category filters, and a modern responsive layout.",
    imageCollection: [shophome, shop2, shop3],
    techStack: ["React.js", "CSS Modules", "Redux Toolkit"],
    features: [
      "Fully interactive shopping cart and checkout pipeline.",
      "Product categorization with dynamic price sliders.",
      "Fully responsive and touch-optimized layout for mobile shopping."
    ]
  },
  {
    id: 5,
    title: "Spotify Clone",
    image: spotyfy,
    description:
      "A Spotify-inspired music player built with ReactJS, offering smooth UI design and interactive playback functionality.",
    imageCollection: [spotyfy],
    techStack: ["React.js", "Tailwind CSS", "HTML5 Audio API"],
    features: [
      "Custom audio player controls (play, pause, next, volume control).",
      "Interactive playlist viewer and music categorisation panels.",
      "Fluid glassmorphic animations sync'd to audio states."
    ]
  },
  {
    id: 6,
    title: "Gemini AI Assistant",
    image: gemini,
    description:
      "An AI-powered assistant built using the Gemini API with React and CSS, designed to deliver intelligent conversational responses.",
    imageCollection: [gemini],
    techStack: ["React.js", "CSS", "Google Gemini API"],
    features: [
      "Real-time text generation based on natural language commands.",
      "Chat history management with local persistence support.",
      "Syntax-highlighting for code responses."
    ]
  },
  {
    id: 7,
    title: "Simple Utility Works",
    image: allj,
    description:
      "A collection of lightweight React.js utility projects including password generators, interactive calculators, weather dashboards, and BMI track tools.",
    imageCollection: [passgen, calcu, agecal, bmi, weather],
    techStack: ["React.js", "Vite", "Tailwind CSS"],
    features: [
      "Password generator with custom complexity and length limits.",
      "Live weather tracker fetching atmospheric conditions based on city names.",
      "BMI index scale and nutritional tips output."
    ]
  }
]
