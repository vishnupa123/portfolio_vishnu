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
      "A MERN real-time chat app with direct and group messaging, online status, and user profiles.",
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
      "Real-time messaging with Socket.io.",
      "Online status, user discovery, and custom profiles."
    ]
  },
  {
    id: 8,
    title: "Movie Ticket Booking Platform",
    image: movieBookingHome,
    liveUrl: "https://movie-booking-frontend-pi.vercel.app/",
    featured: true,
    description:
      "A MERN movie booking platform for theatre owners, customers, and admins to manage shows and seat reservations.",
    imageCollection: [movieBookingHome],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth", "Tailwind CSS"],
    features: [
      "Theatre owners manage movies, screens, and showtimes.",
      "Customers book seats online with role-based dashboards."
    ]
  },
  {
    id: 2,
    title: "Job Application Portal",
    image: jobhome1,
    featured: true,
    description:
      "A MERN job portal with an AI assistant for job search, applications, and recruiter management.",
    imageCollection: [joblist, ai, searchfilter, optionfilter, reclog, manage, post],
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "OpenAI API"],
    features: [
      "Job search with filters and AI guidance.",
      "Recruiter dashboard for jobs and applications."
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
