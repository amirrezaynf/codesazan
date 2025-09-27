import {
  Code,
  BookOpen,
  Zap,
  Shield,
  Database,
  Cpu,
  ChevronRight,
  Github,
  Twitter,
  Mail,
  Sparkles,
  ArrowRight,
  Play,
  Star,
  Users,
  Award,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 relative">
      {/* Clean Unified Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Simple Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/2 via-background/98 to-accent/2"></div>

        {/* Minimal Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 200">
            <defs>
              <pattern
                id="unifiedPattern"
                width="25"
                height="25"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="12.5"
                  cy="12.5"
                  r="1"
                  fill="currentColor"
                  opacity="0.3"
                />
                <circle
                  cx="12.5"
                  cy="12.5"
                  r="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.2"
                  opacity="0.2"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#unifiedPattern)" />
          </svg>
        </div>

        {/* Subtle Flow Line */}
        <div className="absolute inset-0 opacity-4">
          <svg className="w-full h-full" viewBox="0 0 1200 200">
            <path
              d="M0,100 Q300,80 600,100 T1200,100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
              className="animate-pulse delay-1000"
            />
          </svg>
        </div>

        {/* Few Strategic Elements */}
        <div className="absolute top-1/4 right-1/4 w-20 h-20 border border-primary/10 rotate-45 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-accent/8 rounded-full animate-bounce delay-2000"></div>
      </div>

      {/* Enhanced Header */}
      <header className="relative border-b border-secondary/20 bg-gradient-to-r from-background/98 via-background/95 to-background/98 backdrop-blur-2xl sticky top-0 z-50 shadow-2xl shadow-black/20 overflow-hidden">
        {/* Exceptional Header Background */}
        <div className="absolute inset-0">
          {/* Primary Gradient Base */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-background/95 to-accent/8"></div>

          {/* Intricate Geometric Pattern */}
          <div className="absolute inset-0 opacity-8">
            <svg
              className="w-full h-full"
              viewBox="0 0 200 80"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="headerMatrix"
                  width="25"
                  height="20"
                  patternUnits="userSpaceOnUse"
                  patternTransform="scale(0.8)"
                >
                  <rect
                    x="2"
                    y="2"
                    width="21"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.3"
                    opacity="0.4"
                    rx="2"
                  />
                  <circle
                    cx="12.5"
                    cy="10"
                    r="1.5"
                    fill="currentColor"
                    opacity="0.6"
                  />
                </pattern>

                <pattern
                  id="headerFlow"
                  width="40"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M5,15 Q20,5 35,15 Q20,25 5,15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.3"
                  />
                  <circle
                    cx="20"
                    cy="15"
                    r="2"
                    fill="currentColor"
                    opacity="0.4"
                  />
                </pattern>

                <radialGradient id="headerGlow" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.8"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>

              <rect width="100%" height="100%" fill="url(#headerMatrix)" />
              <rect width="100%" height="100%" fill="url(#headerFlow)" />
            </svg>
          </div>

          {/* Dynamic Light Beams */}
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-primary/40 via-primary/20 to-transparent animate-pulse delay-1000"></div>
          <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-accent/40 via-accent/20 to-transparent animate-pulse delay-2000"></div>

          {/* Floating Geometric Crystals */}
          <div className="absolute top-3 left-16 w-8 h-8 border border-primary/20 rotate-45 animate-pulse delay-500 shadow-lg shadow-primary/10"></div>
          <div className="absolute top-6 right-24 w-6 h-6 bg-accent/15 rounded-full animate-bounce delay-1000 shadow-md shadow-accent/20"></div>
          <div className="absolute bottom-4 left-1/4 w-10 h-10 border-2 border-secondary/15 rotate-12 animate-pulse delay-1500 shadow-lg shadow-secondary/10"></div>
          <div className="absolute bottom-2 right-1/4 w-7 h-7 bg-primary/10 rounded-lg rotate-45 animate-bounce delay-2000 shadow-md shadow-primary/15"></div>

          {/* Energy Orbs */}
          <div className="absolute top-8 left-8 w-3 h-3 bg-primary/60 rounded-full animate-pulse delay-300 shadow-lg shadow-primary/40 blur-sm"></div>
          <div className="absolute top-12 right-12 w-4 h-4 bg-accent/50 rounded-full animate-pulse delay-700 shadow-lg shadow-accent/30 blur-sm"></div>
          <div className="absolute bottom-6 left-12 w-2 h-2 bg-secondary/70 rounded-full animate-pulse delay-1200 shadow-md shadow-secondary/40 blur-sm"></div>

          {/* Neural Network Nodes */}
          <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-primary/60 rounded-full animate-ping delay-500"></div>
          <div className="absolute top-1/2 left-1/3 w-1 h-1 bg-accent/60 rounded-full animate-ping delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-secondary/60 rounded-full animate-ping delay-1500"></div>
          <div className="absolute top-1/2 left-2/3 w-1 h-1 bg-primary/60 rounded-full animate-ping delay-2000"></div>
          <div className="absolute top-1/2 left-5/6 w-1 h-1 bg-accent/60 rounded-full animate-ping delay-2500"></div>

          {/* Quantum Field Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-accent/3 animate-pulse delay-2000"></div>
        </div>

        <div className="container mx-auto px-6 py-6 relative z-10">
          <div className="flex items-center justify-between">
            {/* Enhanced Logo Section */}
            <div className="flex items-center space-x-6 group cursor-pointer">
              <div className="relative">
                {/* Animated Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent rounded-2xl blur-2xl opacity-60 group-hover:opacity-100 transition-all duration-700 scale-110 group-hover:scale-125"></div>
                <div className="absolute inset-0 bg-primary/20 rounded-2xl animate-pulse delay-500 group-hover:animate-none group-hover:bg-primary/40 transition-all duration-500"></div>

                {/* Main Logo Container */}
                <div className="relative bg-primary p-4 rounded-2xl shadow-2xl group-hover:shadow-3xl group-hover:shadow-primary/50 transition-all duration-700 transform group-hover:scale-110 group-hover:rotate-3 border border-primary/20 group-hover:border-primary/40">
                  <Code className="w-8 h-8 text-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 drop-shadow-lg group-hover:drop-shadow-2xl" />
                  {/* Inner Glow Effect */}
                  <div className="absolute inset-2 bg-white/10 rounded-xl animate-pulse delay-1000 group-hover:bg-white/20 group-hover:animate-pulse"></div>
                </div>

                {/* Floating Particles */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-bounce delay-300 shadow-lg group-hover:shadow-accent/50 group-hover:animate-ping"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-primary-light rounded-full animate-ping delay-1500 group-hover:bg-accent group-hover:animate-bounce"></div>
              </div>

              <div className="flex flex-col">
                <h1 className="text-4xl font-black text-foreground group-hover:text-primary transition-all duration-700 drop-shadow-2xl group-hover:drop-shadow-primary/50 relative">
                  <span className="relative z-10">کدسازان</span>
                  {/* Elegant Glow Effect */}
                  <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
                  {/* Subtle Border Effect */}
                  <div className="absolute inset-0 border border-primary/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700 scale-110"></div>
                </h1>
                <div className="flex items-center space-x-2">
                  <p className="text-sm text-foreground/60 font-semibold tracking-wider uppercase group-hover:text-primary/80 transition-colors duration-500">
                    CodeSazan
                  </p>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse group-hover:animate-bounce"></div>
                </div>
              </div>
            </div>

            {/* Enhanced Navigation */}
            <nav className="hidden lg:flex items-center space-x-12">
              <div className="flex items-center space-x-8">
                <a
                  href="#products"
                  className="group relative px-4 py-2 rounded-xl text-foreground/80 hover:text-primary transition-all duration-500 font-semibold text-lg overflow-hidden transform hover:scale-105"
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <Zap className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-300" />
                    <span>محصولات</span>
                  </span>
                  {/* Animated Underline */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500 rounded-full"></span>
                  {/* Background Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-95 group-hover:scale-100"></div>
                  {/* Ripple Effect */}
                  <div className="absolute inset-0 bg-primary/10 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-500 opacity-0 group-hover:opacity-50"></div>
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </a>

                <a
                  href="#tutorials"
                  className="group relative px-4 py-2 rounded-xl text-foreground/80 hover:text-primary transition-all duration-500 font-semibold text-lg overflow-hidden transform hover:scale-105"
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-300" />
                    <span>آموزش‌ها</span>
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500 rounded-full"></span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-95 group-hover:scale-100"></div>
                  <div className="absolute inset-0 bg-primary/10 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-500 opacity-0 group-hover:opacity-50"></div>
                  <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </a>

                <a
                  href="#contact"
                  className="group relative px-4 py-2 rounded-xl text-foreground/80 hover:text-primary transition-all duration-500 font-semibold text-lg overflow-hidden transform hover:scale-105"
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <Mail className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-300" />
                    <span>تماس با ما</span>
                  </span>
                  <span className="absolute bottom-0 left-0 w-0 h-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500 rounded-full h-0.5"></span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-95 group-hover:scale-100"></div>
                  <div className="absolute inset-0 bg-primary/10 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-500 opacity-0 group-hover:opacity-50"></div>
                  <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                </a>
              </div>

              {/* Search Bar */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-secondary/10 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex items-center bg-secondary/10 border border-secondary/20 rounded-2xl px-4 py-2 focus-within:border-primary/50 focus-within:bg-secondary/20 transition-all duration-300 backdrop-blur-sm">
                  <svg
                    className="w-5 h-5 text-foreground/40 group-focus-within:text-primary transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="جستجو..."
                    className="bg-transparent border-none outline-none text-foreground/80 placeholder-foreground/40 ml-3 w-32 focus:w-40 transition-all duration-300 text-sm"
                  />
                </div>
              </div>

              {/* CTA Button */}
              <button className="group relative bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-500 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-primary/25 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 flex items-center space-x-2">
                  <span>شروع رایگان</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="lg:hidden relative p-3 rounded-xl bg-secondary/10 border border-secondary/20 hover:border-primary/50 transition-all duration-300 group">
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className="w-full h-0.5 bg-foreground/60 group-hover:bg-primary transition-colors duration-300"></span>
                <span className="w-full h-0.5 bg-foreground/60 group-hover:bg-primary transition-colors duration-300"></span>
                <span className="w-full h-0.5 bg-foreground/60 group-hover:bg-primary transition-colors duration-300"></span>
              </div>
              <div className="absolute inset-0 bg-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>

        {/* Bottom Border Gradient */}
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      </header>

      {/* Hero Section */}
      <section className="relative py-40 px-6 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-secondary/10">
        {/* Premium Background Effects */}
        <div className="absolute inset-0">
          {/* Enhanced Geometric Pattern Background */}
          <div className="absolute inset-0 opacity-8">
            <svg
              className="w-full h-full"
              viewBox="0 0 120 120"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="hexGrid"
                  width="20"
                  height="17.32"
                  patternUnits="userSpaceOnUse"
                  patternTransform="scale(0.8)"
                >
                  <polygon
                    points="10,0 20,5.77 20,11.55 10,17.32 0,11.55 0,5.77"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.3"
                    opacity="0.4"
                  />
                  <circle
                    cx="10"
                    cy="8.66"
                    r="1.5"
                    fill="currentColor"
                    opacity="0.2"
                  />
                </pattern>
                <pattern
                  id="circuit"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <rect
                    x="5"
                    y="5"
                    width="30"
                    height="30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="2"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <line
                    x1="20"
                    y1="5"
                    x2="20"
                    y2="15"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <line
                    x1="20"
                    y1="25"
                    x2="20"
                    y2="35"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <line
                    x1="5"
                    y1="20"
                    x2="15"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <line
                    x1="25"
                    y1="20"
                    x2="35"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                </pattern>
                <radialGradient id="particleGrad" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.6"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexGrid)" />
              <rect width="100%" height="100%" fill="url(#circuit)" />
              {/* Particle Effects */}
              <circle
                cx="20"
                cy="30"
                r="8"
                fill="url(#particleGrad)"
                opacity="0.4"
                className="animate-pulse"
              />
              <circle
                cx="80"
                cy="60"
                r="6"
                fill="url(#particleGrad)"
                opacity="0.3"
                className="animate-pulse delay-300"
              />
              <circle
                cx="50"
                cy="90"
                r="10"
                fill="url(#particleGrad)"
                opacity="0.2"
                className="animate-pulse delay-700"
              />
            </svg>
          </div>

          {/* Enhanced Floating Geometric Shapes */}
          <div className="absolute top-16 left-16 w-36 h-36 border-2 border-primary/15 rotate-45 animate-pulse shadow-lg shadow-primary/10"></div>
          <div className="absolute top-32 right-24 w-28 h-28 bg-gradient-to-br from-primary/8 to-primary/4 rounded-full animate-bounce delay-300 shadow-xl shadow-primary/5"></div>
          <div className="absolute bottom-28 left-32 w-44 h-44 border border-accent/20 rotate-12 animate-pulse delay-700 shadow-lg shadow-accent/10"></div>
          <div className="absolute bottom-16 right-16 w-32 h-32 bg-gradient-to-br from-accent/8 to-accent/4 rounded-lg rotate-45 animate-bounce delay-500 shadow-xl shadow-accent/5"></div>

          {/* Additional Geometric Elements */}
          <div
            className="absolute top-1/2 left-12 w-20 h-20 border border-primary/10 rotate-30 animate-spin delay-1000"
            style={{ animationDuration: "20s" }}
          ></div>
          <div className="absolute top-20 right-1/4 w-16 h-16 bg-secondary/10 rounded-full animate-ping delay-1500"></div>
          <div className="absolute bottom-1/4 right-12 w-24 h-24 border-2 border-secondary/15 rotate-60 animate-pulse delay-2000"></div>

          {/* Enhanced Gradient Overlays */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/8 via-transparent to-accent/6"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-transparent via-secondary/6 to-primary/8"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-primary/3 via-transparent to-transparent"></div>

          {/* Mesh Gradient Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/2 via-transparent to-accent/2 opacity-50"></div>
        </div>

        <div className="container mx-auto text-center relative z-10">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-full px-6 py-3 mb-12 animate-fade-in shadow-lg backdrop-blur-sm">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-primary font-bold text-lg tracking-wide">
              پلتفرم آموزشی پیشرو در ایران
            </span>
            <div className="w-2 h-2 bg-primary-light rounded-full animate-pulse delay-300"></div>
          </div>

          {/* Main Heading with Premium Typography */}
          <h1 className="text-5xl md:text-7xl font-black text-foreground mb-12 leading-[0.9] animate-slide-up">
            ساخت آینده با
            <span className="block text-primary animate-gradient drop-shadow-2xl mt-2">
              کد و خلاقیت
            </span>
          </h1>

          {/* Enhanced Description */}
          <p className="text-xl md:text-2xl text-foreground/80 mb-16 max-w-4xl mx-auto leading-relaxed animate-slide-up delay-200 font-light">
            پلتفرم جامع کدسازان برای یادگیری برنامه‌نویسی، توسعه نرم‌افزارهای
            حرفه‌ای و آموزش‌های تخصصی در سطح جهانی با کیفیت بین‌المللی
          </p>

          {/* Hero Image Section */}
          <div className="flex justify-center mb-16 animate-slide-up delay-300">
            <div className="relative group">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-3xl blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700 scale-110"></div>

              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-background/95 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 shadow-2xl overflow-hidden">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 to-accent/20"></div>
                  <div className="absolute top-1/4 right-1/4 w-32 h-32 border border-primary/30 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-1/4 left-1/4 w-24 h-24 border border-accent/30 rounded-full animate-pulse delay-300"></div>
                </div>

                {/* Hero SVG Illustration */}
                <div className="relative z-10 w-96 h-64 mx-auto">
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 400 260"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="heroGrad1"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="rgb(59, 130, 246)"
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="100%"
                          stopColor="rgb(147, 51, 234)"
                          stopOpacity="0.6"
                        />
                      </linearGradient>
                      <linearGradient
                        id="heroGrad2"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="rgb(16, 185, 129)"
                          stopOpacity="0.7"
                        />
                        <stop
                          offset="100%"
                          stopColor="rgb(59, 130, 246)"
                          stopOpacity="0.5"
                        />
                      </linearGradient>
                      <linearGradient
                        id="heroGrad3"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="rgb(245, 158, 11)"
                          stopOpacity="0.6"
                        />
                        <stop
                          offset="100%"
                          stopColor="rgb(239, 68, 68)"
                          stopOpacity="0.4"
                        />
                      </linearGradient>
                    </defs>

                    {/* Background Elements */}
                    <circle
                      cx="80"
                      cy="60"
                      r="40"
                      fill="url(#heroGrad1)"
                      opacity="0.3"
                      className="animate-pulse delay-500"
                    />
                    <circle
                      cx="320"
                      cy="80"
                      r="35"
                      fill="url(#heroGrad2)"
                      opacity="0.25"
                      className="animate-pulse delay-1000"
                    />
                    <circle
                      cx="200"
                      cy="200"
                      r="30"
                      fill="url(#heroGrad3)"
                      opacity="0.2"
                      className="animate-pulse delay-1500"
                    />

                    {/* Main Laptop/Computer */}
                    <rect
                      x="120"
                      y="120"
                      width="160"
                      height="100"
                      rx="8"
                      fill="url(#heroGrad1)"
                      opacity="0.8"
                    />
                    <rect
                      x="130"
                      y="130"
                      width="140"
                      height="80"
                      rx="4"
                      fill="rgb(15, 23, 42)"
                    />

                    {/* Screen Content - Code Lines */}
                    <rect
                      x="140"
                      y="140"
                      width="60"
                      height="3"
                      rx="1"
                      fill="rgb(34, 197, 94)"
                      opacity="0.8"
                    />
                    <rect
                      x="140"
                      y="150"
                      width="80"
                      height="3"
                      rx="1"
                      fill="rgb(59, 130, 246)"
                      opacity="0.7"
                    />
                    <rect
                      x="140"
                      y="160"
                      width="45"
                      height="3"
                      rx="1"
                      fill="rgb(245, 158, 11)"
                      opacity="0.6"
                    />
                    <rect
                      x="140"
                      y="170"
                      width="70"
                      height="3"
                      rx="1"
                      fill="rgb(168, 85, 247)"
                      opacity="0.7"
                    />
                    <rect
                      x="140"
                      y="180"
                      width="55"
                      height="3"
                      rx="1"
                      fill="rgb(239, 68, 68)"
                      opacity="0.6"
                    />
                    <rect
                      x="140"
                      y="190"
                      width="85"
                      height="3"
                      rx="1"
                      fill="rgb(16, 185, 129)"
                      opacity="0.8"
                    />

                    {/* Laptop Base */}
                    <ellipse
                      cx="200"
                      cy="220"
                      rx="80"
                      ry="8"
                      fill="url(#heroGrad1)"
                      opacity="0.4"
                    />

                    {/* Floating Code Symbols */}
                    <text
                      x="60"
                      y="40"
                      fontSize="24"
                      fill="url(#heroGrad2)"
                      opacity="0.6"
                      fontFamily="monospace"
                      className="animate-bounce delay-300"
                    >
                      {"{ }"}
                    </text>
                    <text
                      x="320"
                      y="50"
                      fontSize="20"
                      fill="url(#heroGrad3)"
                      opacity="0.5"
                      fontFamily="monospace"
                      className="animate-bounce delay-700"
                    >
                      {"<>"}
                    </text>
                    <text
                      x="50"
                      y="180"
                      fontSize="18"
                      fill="url(#heroGrad1)"
                      opacity="0.4"
                      fontFamily="monospace"
                      className="animate-bounce delay-1100"
                    >
                      {"[]"}
                    </text>
                    <text
                      x="340"
                      y="200"
                      fontSize="16"
                      fill="url(#heroGrad2)"
                      opacity="0.6"
                      fontFamily="monospace"
                      className="animate-bounce delay-1500"
                    >
                      {"//"}
                    </text>

                    {/* Connecting Lines */}
                    <path
                      d="M80,100 Q150,80 200,100"
                      stroke="url(#heroGrad1)"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.4"
                      className="animate-pulse delay-800"
                    />
                    <path
                      d="M200,100 Q250,120 320,115"
                      stroke="url(#heroGrad2)"
                      strokeWidth="2"
                      fill="none"
                      opacity="0.3"
                      className="animate-pulse delay-1200"
                    />

                    {/* Data Particles */}
                    <circle
                      cx="100"
                      cy="90"
                      r="3"
                      fill="rgb(34, 197, 94)"
                      opacity="0.8"
                      className="animate-ping delay-400"
                    />
                    <circle
                      cx="300"
                      cy="110"
                      r="2.5"
                      fill="rgb(59, 130, 246)"
                      opacity="0.7"
                      className="animate-ping delay-800"
                    />
                    <circle
                      cx="180"
                      cy="80"
                      r="2"
                      fill="rgb(245, 158, 11)"
                      opacity="0.6"
                      className="animate-ping delay-1200"
                    />
                    <circle
                      cx="250"
                      cy="140"
                      r="2.5"
                      fill="rgb(168, 85, 247)"
                      opacity="0.8"
                      className="animate-ping delay-1600"
                    />

                    {/* Innovation Symbols */}
                    <g
                      transform="translate(320, 160)"
                      className="animate-pulse delay-2000"
                    >
                      <circle r="15" fill="url(#heroGrad3)" opacity="0.3" />
                      <path
                        d="M-6,-6 L6,6 M6,-6 L-6,6"
                        stroke="white"
                        strokeWidth="2"
                        opacity="0.8"
                      />
                    </g>

                    <g
                      transform="translate(70, 140)"
                      className="animate-pulse delay-2400"
                    >
                      <circle r="12" fill="url(#heroGrad2)" opacity="0.4" />
                      <circle r="4" fill="white" opacity="0.9" />
                    </g>
                  </svg>
                </div>

                {/* Floating Tech Icons */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center animate-bounce delay-1000">
                  <Code className="w-4 h-4 text-primary" />
                </div>
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center animate-pulse delay-1500">
                  <Zap className="w-3 h-3 text-accent" />
                </div>
                <div className="absolute top-1/2 left-2 w-4 h-4 bg-secondary/30 rounded-full animate-ping delay-2000"></div>
                <div className="absolute top-8 left-1/3 w-3 h-3 bg-primary/40 rounded-full animate-pulse delay-2500"></div>
              </div>
            </div>
          </div>

          {/* Premium CTA Buttons */}
          <div className="flex justify-center mb-24 animate-slide-up delay-400">
            <button className="group relative bg-primary hover:bg-primary-dark text-white px-12 py-5 rounded-3xl font-black text-xl transition-all duration-700 transform hover:scale-110 hover:shadow-2xl hover:shadow-primary/50 flex items-center justify-center gap-4 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="relative z-10">شروع یادگیری رایگان</span>
              <ArrowRight className="w-7 h-7 relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>

          {/* Premium Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto animate-slide-up delay-600">
            <div className="group relative bg-gradient-to-br from-background/90 to-secondary/10 backdrop-blur-2xl border border-secondary/30 rounded-3xl p-10 hover:border-primary/50 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500">
                    <Users className="w-9 h-9 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div className="text-5xl font-black text-foreground mb-3 group-hover:text-primary transition-colors duration-500">
                  ۱۰,۰۰۰+
                </div>
                <div className="text-foreground/70 text-xl font-medium">
                  دانشجو فعال
                </div>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-background/90 to-secondary/10 backdrop-blur-2xl border border-secondary/30 rounded-3xl p-10 hover:border-primary/50 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500">
                    <BookOpen className="w-9 h-9 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div className="text-5xl font-black text-foreground mb-3 group-hover:text-primary transition-colors duration-500">
                  ۵۰+
                </div>
                <div className="text-foreground/70 text-xl font-medium">
                  دوره آموزشی تخصصی
                </div>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-background/90 to-secondary/10 backdrop-blur-2xl border border-secondary/30 rounded-3xl p-10 hover:border-primary/50 transition-all duration-700 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500">
                    <Award className="w-9 h-9 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <div className="text-5xl font-black text-foreground mb-3 group-hover:text-primary transition-colors duration-500">
                  ۹۵%
                </div>
                <div className="text-foreground/70 text-xl font-medium">
                  رضایت دانشجویان
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="relative py-32 px-6 overflow-hidden bg-gradient-to-br from-background via-secondary/8 to-primary/8">
        {/* Premium Background Effects - Matching Hero Section */}
        <div className="absolute inset-0">
          {/* Enhanced Geometric Pattern Background */}
          <div className="absolute inset-0 opacity-8">
            <svg
              className="w-full h-full"
              viewBox="0 0 120 120"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="brandsHexGrid"
                  width="20"
                  height="17.32"
                  patternUnits="userSpaceOnUse"
                  patternTransform="scale(0.8)"
                >
                  <polygon
                    points="10,0 20,5.77 20,11.55 10,17.32 0,11.55 0,5.77"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.3"
                    opacity="0.4"
                  />
                  <circle
                    cx="10"
                    cy="8.66"
                    r="1.5"
                    fill="currentColor"
                    opacity="0.2"
                  />
                </pattern>
                <pattern
                  id="brandsCircuit"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <rect
                    x="5"
                    y="5"
                    width="30"
                    height="30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="2"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <line
                    x1="20"
                    y1="5"
                    x2="20"
                    y2="15"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <line
                    x1="20"
                    y1="25"
                    x2="20"
                    y2="35"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <line
                    x1="5"
                    y1="20"
                    x2="15"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                  <line
                    x1="25"
                    y1="20"
                    x2="35"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                </pattern>
                <radialGradient
                  id="brandsParticleGrad"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.6"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#brandsHexGrid)" />
              <rect width="100%" height="100%" fill="url(#brandsCircuit)" />
              {/* Particle Effects */}
              <circle
                cx="20"
                cy="30"
                r="8"
                fill="url(#brandsParticleGrad)"
                opacity="0.4"
                className="animate-pulse"
              />
              <circle
                cx="80"
                cy="60"
                r="6"
                fill="url(#brandsParticleGrad)"
                opacity="0.3"
                className="animate-pulse delay-300"
              />
              <circle
                cx="50"
                cy="90"
                r="10"
                fill="url(#brandsParticleGrad)"
                opacity="0.2"
                className="animate-pulse delay-700"
              />
            </svg>
          </div>

          {/* Enhanced Floating Geometric Shapes */}
          <div className="absolute top-16 left-16 w-36 h-36 border-2 border-primary/15 rotate-45 animate-pulse shadow-lg shadow-primary/10"></div>
          <div className="absolute top-32 right-24 w-28 h-28 bg-gradient-to-br from-primary/8 to-primary/4 rounded-full animate-bounce delay-300 shadow-xl shadow-primary/5"></div>
          <div className="absolute bottom-28 left-32 w-44 h-44 border border-accent/20 rotate-12 animate-pulse delay-700 shadow-lg shadow-accent/10"></div>
          <div className="absolute bottom-16 right-16 w-32 h-32 bg-gradient-to-br from-accent/8 to-accent/4 rounded-lg rotate-45 animate-bounce delay-500 shadow-xl shadow-accent/5"></div>

          {/* Additional Geometric Elements */}
          <div
            className="absolute top-1/2 left-12 w-20 h-20 border border-primary/10 rotate-30 animate-spin delay-1000"
            style={{ animationDuration: "20s" }}
          ></div>
          <div className="absolute top-20 right-1/4 w-16 h-16 bg-secondary/10 rounded-full animate-ping delay-1500"></div>
          <div className="absolute bottom-1/4 right-12 w-24 h-24 border-2 border-secondary/15 rotate-60 animate-pulse delay-2000"></div>

          {/* Enhanced Gradient Overlays */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/8 via-transparent to-accent/6"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-transparent via-secondary/6 to-primary/8"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-primary/3 via-transparent to-transparent"></div>

          {/* Mesh Gradient Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/2 via-transparent to-accent/2 opacity-50"></div>
        </div>

        <div className="container mx-auto relative z-10">
          {/* Enhanced 360-Degree Rotating Brands Carousel */}
          <div className="relative flex items-center justify-center">
            {/* Outer Ring */}
            <div className="relative w-[28rem] h-[28rem] md:w-[32rem] md:h-[32rem]">
              {/* Rotating Container */}
              <div
                className="absolute inset-0 animate-spin"
                style={{ animationDuration: "45s" }}
              >
                {/* Google - Top */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-3xl border border-blue-400/30 hover:border-blue-400/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">G</span>
                    </div>
                  </div>
                </div>

                {/* Microsoft - Top Right */}
                <div className="absolute top-1/4 right-0 transform translate-x-1/2 -translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600/20 to-blue-700/10 backdrop-blur-xl rounded-3xl border border-blue-500/30 hover:border-blue-500/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-blue-600/20 hover:shadow-blue-600/40">
                    <div className="grid grid-cols-2 gap-1">
                      <div className="w-4 h-4 bg-red-500 rounded"></div>
                      <div className="w-4 h-4 bg-green-500 rounded"></div>
                      <div className="w-4 h-4 bg-blue-500 rounded"></div>
                      <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    </div>
                  </div>
                </div>

                {/* Apple - Right */}
                <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gray-800/20 to-gray-900/10 backdrop-blur-xl rounded-3xl border border-gray-600/30 hover:border-gray-600/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-gray-800/20 hover:shadow-gray-800/40">
                    <svg
                      className="w-12 h-12 text-gray-800"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                  </div>
                </div>

                {/* Amazon - Bottom Right */}
                <div className="absolute bottom-1/4 right-0 transform translate-x-1/2 translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-xl rounded-3xl border border-orange-400/30 hover:border-orange-400/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-orange-500/20 hover:shadow-orange-500/40">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">AWS</span>
                    </div>
                  </div>
                </div>

                {/* Meta - Bottom */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-600/20 to-blue-700/10 backdrop-blur-xl rounded-3xl border border-blue-500/30 hover:border-blue-500/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-blue-600/20 hover:shadow-blue-600/40">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">f</span>
                    </div>
                  </div>
                </div>

                {/* Adobe - Bottom Left */}
                <div className="absolute bottom-1/4 left-0 transform -translate-x-1/2 translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-red-500/20 to-red-600/10 backdrop-blur-xl rounded-3xl border border-red-400/30 hover:border-red-400/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-red-500/20 hover:shadow-red-500/40">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">Ai</span>
                    </div>
                  </div>
                </div>

                {/* GitHub - Left */}
                <div className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gray-800/20 to-gray-900/10 backdrop-blur-xl rounded-3xl border border-gray-600/30 hover:border-gray-600/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-gray-800/20 hover:shadow-gray-800/40">
                    <Github className="w-12 h-12 text-gray-800" />
                  </div>
                </div>

                {/* Vercel - Top Left */}
                <div className="absolute top-1/4 left-0 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="group flex items-center justify-center w-24 h-24 bg-gradient-to-br from-black/20 to-gray-900/10 backdrop-blur-xl rounded-3xl border border-gray-600/30 hover:border-gray-600/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-black/20 hover:shadow-black/40">
                    <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">▲</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inner Ring - Counter Rotating */}
              <div
                className="absolute inset-0 animate-spin"
                style={{
                  animationDuration: "40s",
                  animationDirection: "reverse",
                }}
              >
                {/* Netflix - Top Right Inner */}
                <div className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2">
                  <div className="group flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-600/20 to-red-700/10 backdrop-blur-xl rounded-2xl border border-red-500/30 hover:border-red-500/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-red-600/20 hover:shadow-red-600/40">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xs">N</span>
                    </div>
                  </div>
                </div>

                {/* Spotify - Bottom Right Inner */}
                <div className="absolute bottom-1/3 right-1/4 transform translate-x-1/2 translate-y-1/2">
                  <div className="group flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-xl rounded-2xl border border-green-400/30 hover:border-green-400/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-green-500/20 hover:shadow-green-500/40">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xs">♪</span>
                    </div>
                  </div>
                </div>

                {/* Tesla - Bottom Left Inner */}
                <div className="absolute bottom-1/3 left-1/4 transform -translate-x-1/2 translate-y-1/2">
                  <div className="group flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gray-700/20 to-gray-800/10 backdrop-blur-xl rounded-2xl border border-gray-600/30 hover:border-gray-600/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-gray-700/20 hover:shadow-gray-700/40">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-800 rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xs">⚡</span>
                    </div>
                  </div>
                </div>

                {/* Uber - Top Left Inner */}
                <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="group flex items-center justify-center w-20 h-20 bg-gradient-to-br from-black/20 to-gray-900/10 backdrop-blur-xl rounded-2xl border border-gray-600/30 hover:border-gray-600/60 transition-all duration-500 hover:scale-125 shadow-2xl shadow-black/20 hover:shadow-black/40">
                    <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xs">U</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 bg-primary rounded-3xl flex items-center justify-center shadow-2xl backdrop-blur-sm border border-primary/30 group hover:scale-125 transition-transform duration-700 shadow-primary/30 hover:shadow-primary/50">
                  <Code className="w-14 h-14 text-white group-hover:rotate-12 transition-transform duration-500 drop-shadow-lg" />
                </div>
              </div>
            </div>

            {/* Enhanced Floating Particles */}
            <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary/40 rounded-full animate-bounce delay-300 shadow-lg shadow-primary/30"></div>
            <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-accent/40 rounded-full animate-ping delay-700 shadow-lg shadow-accent/30"></div>
            <div className="absolute top-3/4 left-1/3 w-5 h-5 bg-secondary/30 rounded-full animate-pulse delay-1000 shadow-lg shadow-secondary/20"></div>
            <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-primary/50 rounded-full animate-pulse delay-1500 shadow-md shadow-primary/40"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-32 px-6 overflow-hidden bg-gradient-to-br from-background via-primary/5 to-accent/5">
        {/* Enhanced Background Effects */}
        <div className="absolute inset-0">
          {/* Premium Geometric Pattern Background */}
          <div className="absolute inset-0 opacity-6">
            <svg
              className="w-full h-full"
              viewBox="0 0 120 120"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="servicesHexGrid"
                  width="15"
                  height="13"
                  patternUnits="userSpaceOnUse"
                  patternTransform="scale(0.9)"
                >
                  <polygon
                    points="7.5,0 15,4.33 15,8.66 7.5,13 0,8.66 0,4.33"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.3"
                  />
                  <circle
                    cx="7.5"
                    cy="6.5"
                    r="2"
                    fill="currentColor"
                    opacity="0.2"
                  />
                </pattern>
                <pattern
                  id="servicesCircuit"
                  width="30"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <rect
                    x="3"
                    y="3"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    opacity="0.25"
                  />
                  <circle
                    cx="15"
                    cy="15"
                    r="1.8"
                    fill="currentColor"
                    opacity="0.35"
                  />
                  <line
                    x1="15"
                    y1="3"
                    x2="15"
                    y2="11"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.25"
                  />
                  <line
                    x1="15"
                    y1="19"
                    x2="15"
                    y2="27"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.25"
                  />
                  <line
                    x1="3"
                    y1="15"
                    x2="11"
                    y2="15"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.25"
                  />
                  <line
                    x1="19"
                    y1="15"
                    x2="27"
                    y2="15"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.25"
                  />
                </pattern>
                <radialGradient
                  id="servicesParticleGrad"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.5"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#servicesHexGrid)" />
              <rect width="100%" height="100%" fill="url(#servicesCircuit)" />
              {/* Particle Effects */}
              <circle
                cx="25"
                cy="35"
                r="6"
                fill="url(#servicesParticleGrad)"
                opacity="0.3"
                className="animate-pulse"
              />
              <circle
                cx="85"
                cy="70"
                r="5"
                fill="url(#servicesParticleGrad)"
                opacity="0.4"
                className="animate-pulse delay-300"
              />
              <circle
                cx="60"
                cy="20"
                r="7"
                fill="url(#servicesParticleGrad)"
                opacity="0.2"
                className="animate-pulse delay-700"
              />
            </svg>
          </div>

          {/* Enhanced Floating Geometric Shapes */}
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-primary/12 rotate-45 animate-pulse shadow-lg shadow-primary/8"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-primary/6 to-primary/3 rounded-full animate-bounce delay-300 shadow-xl shadow-primary/4"></div>
          <div className="absolute bottom-32 left-40 w-36 h-36 border border-accent/15 rotate-12 animate-pulse delay-700 shadow-lg shadow-accent/8"></div>
          <div className="absolute bottom-20 right-20 w-28 h-28 bg-gradient-to-br from-accent/6 to-accent/3 rounded-lg rotate-45 animate-bounce delay-500 shadow-xl shadow-accent/4"></div>

          {/* Additional Geometric Elements */}
          <div
            className="absolute top-1/3 left-16 w-16 h-16 border border-primary/8 rotate-30 animate-spin delay-1000"
            style={{ animationDuration: "25s" }}
          ></div>
          <div className="absolute top-24 right-1/3 w-12 h-12 bg-secondary/8 rounded-full animate-ping delay-1500"></div>
          <div className="absolute bottom-1/3 right-16 w-20 h-20 border-2 border-secondary/12 rotate-60 animate-pulse delay-2000"></div>

          {/* Enhanced Gradient Overlays */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/6 via-transparent to-accent/4"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-transparent via-secondary/4 to-primary/6"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-primary/2 via-transparent to-transparent"></div>

          {/* Mesh Gradient Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/1 via-transparent to-accent/1 opacity-60"></div>
        </div>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-40 h-40 border border-primary/20 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-32 h-32 border border-accent/20 rounded-full animate-pulse delay-300"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-secondary/10 rounded-full animate-ping delay-700"></div>
        </div>

        {/* Floating Background Image */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-full blur-3xl animate-pulse delay-1500"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-6 py-3 mb-8">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-primary font-medium">
                خدمات منحصر به فرد
              </span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-foreground mb-6">
              کدسازان چه خدماتی
              <span className="text-primary block">ارائه می‌دهد</span>
            </h3>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              مجموعه کاملی از خدمات آموزشی و توسعه نرم‌افزار با رویکردی نوین و
              فناوری‌های روز دنیا
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Services Content */}
            <div className="space-y-8" dir="rtl">
              {/* Service 1 */}
              <div className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative z-10 flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <BookOpen className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      آموزش‌های تخصصی برنامه‌نویسی
                    </h4>
                    <p className="text-foreground/70 leading-relaxed mb-4">
                      دوره‌های آموزشی جامع و کاربردی در زمینه‌های مختلف
                      برنامه‌نویسی از پایه تا پیشرفته با استفاده از جدیدترین
                      فناوری‌ها و متدولوژی‌های روز دنیا
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-primary font-medium text-sm">
                          ۱۵,۰۰۰+ دانش‌آموز
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-accent fill-current" />
                        <span className="text-accent font-medium text-sm">
                          ۴.۹ امتیاز
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service 2 */}
              <div className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative z-10 flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Code className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      توسعه نرم‌افزار سفارشی
                    </h4>
                    <p className="text-foreground/70 leading-relaxed mb-4">
                      طراحی و توسعه نرم‌افزارهای سفارشی مطابق با نیازهای
                      کسب‌وکار شما با استفاده از بهترین روش‌ها و فناوری‌های مدرن
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        <span className="text-primary font-medium text-sm">
                          پروژه‌های موفق: ۵۰۰+
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-accent" />
                        <span className="text-accent font-medium text-sm">
                          کیفیت تضمینی
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service 3 */}
              <div className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative z-10 flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      مشاوره و پشتیبانی فنی
                    </h4>
                    <p className="text-foreground/70 leading-relaxed mb-4">
                      ارائه خدمات مشاوره فنی، پشتیبانی مداوم و راهنمایی تخصصی
                      برای حل چالش‌های فنی و بهبود عملکرد سیستم‌های شما
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        <span className="text-primary font-medium text-sm">
                          پشتیبانی ۲۴/۷
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-accent" />
                        <span className="text-accent font-medium text-sm">
                          تیم متخصص
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service 4 */}
              <div className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                <div className="relative z-10 flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Cpu className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      فناوری‌های نوین و AI
                    </h4>
                    <p className="text-foreground/70 leading-relaxed mb-4">
                      پیاده‌سازی راهکارهای هوشمند مبتنی بر هوش مصنوعی، یادگیری
                      ماشین و فناوری‌های نوظهور برای بهبود فرایندهای کسب‌وکار
                      شما
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-primary font-medium text-sm">
                          AI پیشرفته
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-accent" />
                        <span className="text-accent font-medium text-sm">
                          کارایی بالا
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Image/Visual */}
            <div className="relative">
              {/* Main Visual Container */}
              <div className="relative group">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-700 scale-110"></div>

                {/* Main Image Container */}
                <div className="relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 shadow-2xl overflow-hidden">
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 to-accent/20"></div>
                    <div className="absolute top-1/4 right-1/4 w-32 h-32 border border-primary/30 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-1/4 left-1/4 w-24 h-24 border border-accent/30 rounded-full animate-pulse delay-300"></div>
                  </div>

                  {/* Central Visual Element */}
                  <div className="relative z-10 flex items-center justify-center h-96">
                    <div className="text-center">
                      {/* Large Icon */}
                      <div className="w-32 h-32 bg-gradient-to-br from-primary via-primary-light to-accent rounded-3xl flex items-center justify-center mb-8 shadow-2xl mx-auto group-hover:scale-110 transition-transform duration-700">
                        <Code className="w-16 h-16 text-white group-hover:rotate-12 transition-transform duration-500" />
                      </div>

                      {/* Floating Elements */}
                      <div className="relative">
                        {/* Orbiting Icons */}
                        <div className="absolute -top-8 -left-8 w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center shadow-lg animate-bounce delay-300">
                          <BookOpen className="w-6 h-6 text-accent" />
                        </div>
                        <div className="absolute -top-8 -right-8 w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center shadow-lg animate-bounce delay-700">
                          <Zap className="w-6 h-6 text-primary" />
                        </div>
                        <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-xl flex items-center justify-center shadow-lg animate-bounce delay-1000">
                          <Shield className="w-6 h-6 text-secondary" />
                        </div>
                        <div className="absolute -bottom-8 -right-8 w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center shadow-lg animate-bounce delay-500">
                          <Cpu className="w-6 h-6 text-accent" />
                        </div>

                        {/* Central Stats */}
                        <div className="bg-gradient-to-br from-background/95 to-secondary/10 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-secondary/20">
                          <div className="grid grid-cols-2 gap-6">
                            <div className="text-center">
                              <div className="text-3xl font-black text-primary mb-1">
                                ۱۰۰۰+
                              </div>
                              <div className="text-sm text-foreground/70">
                                پروژه موفق
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-3xl font-black text-accent mb-1">
                                ۵۰+
                              </div>
                              <div className="text-sm text-foreground/70">
                                متخصص
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-3xl font-black text-accent mb-1">
                                ۲۴/۷
                              </div>
                              <div className="text-sm text-foreground/70">
                                پشتیبانی
                              </div>
                            </div>
                            <div className="text-center">
                              <div className="text-3xl font-black text-primary mb-1">
                                ۵ سال
                              </div>
                              <div className="text-sm text-foreground/70">
                                تجربه
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-8 h-8 border border-primary/20 rounded-full animate-ping delay-2000"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 border border-accent/20 rounded-full animate-pulse delay-2500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section
        id="products"
        className="relative py-32 px-6 overflow-hidden bg-gradient-to-bl from-background via-primary/6 to-accent/8"
      >
        {/* Innovative Products Background Design */}
        <div className="absolute inset-0">
          {/* Tech Innovation Pattern */}
          <div className="absolute inset-0 opacity-9">
            <svg
              className="w-full h-full"
              viewBox="0 0 140 140"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="productsInnovation"
                  width="35"
                  height="35"
                  patternUnits="userSpaceOnUse"
                  patternTransform="scale(1.1)"
                >
                  <circle
                    cx="17.5"
                    cy="17.5"
                    r="8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                  <circle
                    cx="17.5"
                    cy="17.5"
                    r="3"
                    fill="currentColor"
                    opacity="0.25"
                  />
                  <path
                    d="M17.5,5 L17.5,12 M17.5,23 L17.5,30 M5,17.5 L12,17.5 M23,17.5 L30,17.5"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.35"
                  />
                  <circle
                    cx="8"
                    cy="8"
                    r="1.5"
                    fill="currentColor"
                    opacity="0.4"
                  />
                  <circle
                    cx="27"
                    cy="8"
                    r="1.2"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <circle
                    cx="8"
                    cy="27"
                    r="1.8"
                    fill="currentColor"
                    opacity="0.35"
                  />
                  <circle
                    cx="27"
                    cy="27"
                    r="1.3"
                    fill="currentColor"
                    opacity="0.4"
                  />
                </pattern>
                <pattern
                  id="productsNetwork"
                  width="45"
                  height="25"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M5,12.5 Q15,5 25,12.5 Q35,20 45,12.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    opacity="0.25"
                  />
                  <path
                    d="M0,8 Q10,15 20,8 Q30,1 40,8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.3"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="1.8"
                    fill="currentColor"
                    opacity="0.35"
                  />
                  <circle
                    cx="28"
                    cy="15"
                    r="1.5"
                    fill="currentColor"
                    opacity="0.4"
                  />
                  <circle
                    cx="38"
                    cy="8"
                    r="1.2"
                    fill="currentColor"
                    opacity="0.3"
                  />
                </pattern>
                <radialGradient
                  id="productsInnovationGlow"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.6"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill="url(#productsInnovation)"
              />
              <rect width="100%" height="100%" fill="url(#productsNetwork)" />
              {/* Innovation Particles */}
              <circle
                cx="35"
                cy="40"
                r="7"
                fill="url(#productsInnovationGlow)"
                opacity="0.4"
                className="animate-pulse delay-300"
              />
              <circle
                cx="90"
                cy="75"
                r="5"
                fill="url(#productsInnovationGlow)"
                opacity="0.35"
                className="animate-pulse delay-700"
              />
              <circle
                cx="65"
                cy="25"
                r="6"
                fill="url(#productsInnovationGlow)"
                opacity="0.3"
                className="animate-pulse delay-1100"
              />
            </svg>
          </div>

          {/* Floating Innovation Elements */}
          <div className="absolute top-20 left-28 w-28 h-28 border-2 border-primary/12 rounded-full rotate-45 animate-pulse delay-900 shadow-lg shadow-primary/8"></div>
          <div className="absolute top-36 right-32 w-22 h-22 bg-gradient-to-br from-primary/7 to-primary/4 rounded-lg rotate-12 animate-bounce delay-500 shadow-xl shadow-primary/5"></div>
          <div className="absolute bottom-28 left-40 w-32 h-32 border border-accent/16 rotate-30 animate-pulse delay-1300 shadow-lg shadow-accent/9"></div>
          <div className="absolute bottom-20 right-28 w-26 h-26 bg-gradient-to-br from-accent/7 to-accent/4 rounded-full rotate-60 animate-bounce delay-700 shadow-xl shadow-accent/6"></div>

          {/* Tech Innovation Symbols */}
          <div className="absolute top-1/6 left-1/7 text-primary/13 text-7xl font-mono animate-pulse delay-1400 drop-shadow-lg transform rotate-15">
            {"⚙️"}
          </div>
          <div className="absolute top-1/3 right-1/6 text-accent/11 text-6xl font-mono animate-pulse delay-2000 drop-shadow-lg transform -rotate-8">
            {"🚀"}
          </div>
          <div className="absolute bottom-1/4 left-1/4 text-primary/9 text-5xl font-mono animate-bounce delay-2600">
            {"💡"}
          </div>
          <div className="absolute top-2/3 right-1/4 text-accent/7 text-4xl font-mono animate-pulse delay-3200">
            {"🔧"}
          </div>
          <div className="absolute bottom-1/6 right-1/3 text-primary/5 text-3xl font-mono animate-pulse delay-3800">
            {"⭐"}
          </div>

          {/* Innovation Flow Lines */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 1400 120">
              <path
                d="M0,60 Q350,40 700,60 T1400,60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                opacity="0.35"
                className="animate-pulse delay-600"
              />
              <path
                d="M0,45 Q280,25 560,45 T1120,45"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.4"
                className="animate-pulse delay-1200"
              />
              <path
                d="M0,75 Q200,55 400,75 T800,75"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                opacity="0.3"
                className="animate-pulse delay-1800"
              />
            </svg>
          </div>

          {/* Innovation Gradient Overlays */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/6 via-transparent to-accent/8"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-transparent via-secondary/4 to-primary/7"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-primary/3 via-transparent to-transparent"></div>

          {/* Dynamic Mesh Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/2 via-transparent to-accent/2.5 opacity-80"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-6 py-3 mb-8">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-primary font-medium">محصولات نوآورانه</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-foreground mb-6">
              محصولات
              <span className="text-primary block">نرم‌افزاری</span>
            </h3>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              راهکارهای حرفه‌ای و نوآورانه برای نیازهای دیجیتال شما با استفاده
              از جدیدترین فناوری‌ها
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  سیستم مدیریت محتوا
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  پلتفرم قدرتمند مدیریت محتوا با قابلیت‌های پیشرفته و رابط
                  کاربری ساده و کاربرپسند
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="text-accent font-medium">۴.۹</span>
                  </div>
                  <button className="group/btn bg-primary/10 hover:bg-primary/20 text-primary px-6 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:gap-3">
                    مشاهده جزئیات
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  سیستم امنیتی
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  راهکارهای امنیتی پیشرفته برای محافظت از داده‌ها و سیستم‌های
                  شما در برابر تهدیدات
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="text-accent font-medium">۴.۸</span>
                  </div>
                  <button className="group/btn bg-primary/10 hover:bg-primary/20 text-primary px-6 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:gap-3">
                    مشاهده جزئیات
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Database className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  پایگاه داده هوشمند
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  سیستم مدیریت داده‌های پیشرفته با قابلیت‌های هوش مصنوعی و
                  اتوماسیون هوشمند
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="text-accent font-medium">۴.۹</span>
                  </div>
                  <button className="group/btn bg-primary/10 hover:bg-primary/20 text-primary px-6 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:gap-3">
                    مشاهده جزئیات
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product 4 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Cpu className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  پلتفرم تحلیل داده
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  ابزارهای پیشرفته تحلیل و پردازش داده با گزارش‌های هوشمند و
                  داشبورد‌های تعاملی
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="text-accent font-medium">۴.۷</span>
                  </div>
                  <button className="group/btn bg-primary/10 hover:bg-primary/20 text-primary px-6 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:gap-3">
                    مشاهده جزئیات
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product 5 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Code className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  ابزار توسعه
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  مجموعه ابزارهای توسعه حرفه‌ای برای برنامه‌نویسان و تیم‌های
                  توسعه نرم‌افزار
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="text-accent font-medium">۴.۸</span>
                  </div>
                  <button className="group/btn bg-primary/10 hover:bg-primary/20 text-primary px-6 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:gap-3">
                    مشاهده جزئیات
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product 6 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  پلتفرم آموزشی
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  سیستم یادگیری الکترونیکی با دوره‌های آموزشی جامع و کاربردی
                  برای همه سطوح
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="text-accent font-medium">۵.۰</span>
                  </div>
                  <button className="group/btn bg-primary/10 hover:bg-primary/20 text-primary px-6 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:gap-3">
                    مشاهده جزئیات
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tutorials Section */}
      <section
        id="tutorials"
        className="relative py-32 px-6 overflow-hidden bg-gradient-to-tr from-background via-accent/5 to-secondary/8"
      >
        {/* Unique Educational Background Design */}
        <div className="absolute inset-0">
          {/* Educational Grid Pattern */}
          <div className="absolute inset-0 opacity-7">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="tutorialsBookGrid"
                  width="25"
                  height="25"
                  patternUnits="userSpaceOnUse"
                  patternTransform="scale(0.9)"
                >
                  <rect
                    x="3"
                    y="3"
                    width="19"
                    height="19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.3"
                    rx="2"
                  />
                  <rect
                    x="6"
                    y="6"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.2"
                    opacity="0.4"
                    rx="1"
                  />
                  <circle
                    cx="12.5"
                    cy="12.5"
                    r="2.5"
                    fill="currentColor"
                    opacity="0.2"
                  />
                  <line
                    x1="8"
                    y1="10"
                    x2="17"
                    y2="10"
                    stroke="currentColor"
                    strokeWidth="0.3"
                    opacity="0.3"
                  />
                  <line
                    x1="8"
                    y1="15"
                    x2="17"
                    y2="15"
                    stroke="currentColor"
                    strokeWidth="0.3"
                    opacity="0.3"
                  />
                </pattern>
                <pattern
                  id="tutorialsFlow"
                  width="50"
                  height="30"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M5,15 Q15,5 25,15 Q35,25 45,15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    opacity="0.25"
                  />
                  <circle
                    cx="10"
                    cy="12"
                    r="1.5"
                    fill="currentColor"
                    opacity="0.3"
                  />
                  <circle
                    cx="25"
                    cy="15"
                    r="1.2"
                    fill="currentColor"
                    opacity="0.4"
                  />
                  <circle
                    cx="40"
                    cy="12"
                    r="1.8"
                    fill="currentColor"
                    opacity="0.25"
                  />
                </pattern>
                <radialGradient id="tutorialsGlow" cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.5"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#tutorialsBookGrid)" />
              <rect width="100%" height="100%" fill="url(#tutorialsFlow)" />
              {/* Learning Particles */}
              <circle
                cx="30"
                cy="25"
                r="5"
                fill="url(#tutorialsGlow)"
                opacity="0.4"
                className="animate-pulse delay-200"
              />
              <circle
                cx="70"
                cy="60"
                r="4"
                fill="url(#tutorialsGlow)"
                opacity="0.3"
                className="animate-pulse delay-600"
              />
              <circle
                cx="50"
                cy="80"
                r="6"
                fill="url(#tutorialsGlow)"
                opacity="0.25"
                className="animate-pulse delay-1000"
              />
            </svg>
          </div>

          {/* Floating Educational Elements */}
          <div className="absolute top-24 left-24 w-20 h-20 border-2 border-accent/15 rounded-lg rotate-12 animate-pulse delay-800 shadow-lg shadow-accent/8"></div>
          <div className="absolute top-40 right-28 w-16 h-16 bg-gradient-to-br from-accent/8 to-accent/4 rounded-full animate-bounce delay-400 shadow-xl shadow-accent/5"></div>
          <div className="absolute bottom-32 left-36 w-24 h-24 border border-primary/18 rotate-45 animate-pulse delay-1200 shadow-lg shadow-primary/10"></div>
          <div className="absolute bottom-24 right-24 w-18 h-18 bg-gradient-to-br from-primary/8 to-primary/4 rounded-xl rotate-30 animate-bounce delay-600 shadow-xl shadow-primary/6"></div>

          {/* Knowledge Symbols */}
          <div className="absolute top-1/5 left-1/6 text-accent/12 text-6xl font-mono animate-pulse delay-1200 drop-shadow-lg transform rotate-12">
            {"📚"}
          </div>
          <div className="absolute top-2/5 right-1/5 text-primary/10 text-5xl font-mono animate-pulse delay-1800 drop-shadow-lg transform -rotate-6">
            {"🎓"}
          </div>
          <div className="absolute bottom-1/3 left-1/3 text-accent/8 text-4xl font-mono animate-bounce delay-2200">
            {"💻"}
          </div>
          <div className="absolute top-3/4 right-1/3 text-primary/6 text-3xl font-mono animate-pulse delay-2800">
            {"⚡"}
          </div>

          {/* Learning Flow Lines */}
          <div className="absolute inset-0 opacity-8">
            <svg className="w-full h-full" viewBox="0 0 1200 100">
              <path
                d="M0,50 Q300,30 600,50 T1200,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.3"
                className="animate-pulse delay-400"
              />
              <path
                d="M0,60 Q250,40 500,60 T1000,60"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                opacity="0.4"
                className="animate-pulse delay-800"
              />
            </svg>
          </div>

          {/* Educational Gradient Overlays */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/5 via-transparent to-primary/7"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-transparent via-secondary/5 to-accent/6"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-accent/2 via-transparent to-transparent"></div>

          {/* Subtle Mesh Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/1.5 via-transparent to-primary/1.5 opacity-70"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-6 py-3 mb-8">
              <BookOpen className="w-5 h-5 text-primary" />
              <span className="text-primary font-medium">
                آموزش‌های حرفه‌ای
              </span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-foreground">
              آموزش‌های
              <span className="text-primary block">تخصصی</span>
            </h3>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              دوره‌های آموزشی جامع و کاربردی برای یادگیری برنامه‌نویسی از پایه
              تا پیشرفته با جدیدترین فناوری‌ها
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Tutorial 1 */}
            <div className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Code className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  آموزش React
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  یادگیری React از پایه تا ساخت اپلیکیشن‌های حرفه‌ای و پیشرفته
                  با Hooks و Context
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-sm">
                        ۲۵۰۰+
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-current" />
                      <span className="text-primary font-medium text-sm">
                        ۴.۹
                      </span>
                    </div>
                  </div>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    ۲۰ جلسه
                  </span>
                </div>
                <button className="group/btn w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3 shadow-lg">
                  شروع دوره رایگان
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Tutorial 2 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Database className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  آموزش Node.js
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  توسعه Backend با Node.js و Express، ساخت APIهای RESTful و
                  GraphQL پیشرفته
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-sm">
                        ۱۸۰۰+
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-current" />
                      <span className="text-primary font-medium text-sm">
                        ۴.۸
                      </span>
                    </div>
                  </div>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    ۱۸ جلسه
                  </span>
                </div>
                <button className="group/btn w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3 shadow-lg">
                  شروع دوره رایگان
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Tutorial 3 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  امنیت وب
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  آموزش امنیت وب و جلوگیری از حملات رایج، OWASP Top 10 و بهترین
                  روش‌های امنیتی
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-sm">
                        ۹۵۰+
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-current" />
                      <span className="text-primary font-medium text-sm">
                        ۴.۹
                      </span>
                    </div>
                  </div>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    ۱۵ جلسه
                  </span>
                </div>
                <button className="group/btn w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3 shadow-lg">
                  شروع دوره رایگان
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Tutorial 4 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Cpu className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  هوش مصنوعی
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  آموزش یادگیری ماشین و هوش مصنوعی کاربردی با TensorFlow و
                  PyTorch برای توسعه دهندگان
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-sm">
                        ۳۲۰۰+
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-current" />
                      <span className="text-primary font-medium text-sm">
                        ۴.۹
                      </span>
                    </div>
                  </div>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    ۲۵ جلسه
                  </span>
                </div>
                <button className="group/btn w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3 shadow-lg">
                  شروع دوره رایگان
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Tutorial 5 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  DevOps
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  آموزش استقرار و مدیریت زیرساخت‌های نرم‌افزاری با Docker،
                  Kubernetes و CI/CD
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-sm">
                        ۱۵۰۰+
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-current" />
                      <span className="text-primary font-medium text-sm">
                        ۴.۸
                      </span>
                    </div>
                  </div>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    ۲۲ جلسه
                  </span>
                </div>
                <button className="group/btn w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3 shadow-lg">
                  شروع دوره رایگان
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Tutorial 6 */}
            <div
              className="group relative bg-gradient-to-br from-background/90 to-secondary/20 backdrop-blur-xl rounded-3xl p-8 border border-secondary/30 hover:border-primary/40 transition-all duration-700 transform hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
              dir="rtl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  طراحی UI/UX
                </h4>
                <p className="text-foreground/70 mb-6 leading-relaxed">
                  آموزش طراحی رابط کاربری و تجربه کاربری با Figma، Adobe XD و
                  اصول طراحی مدرن
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-sm">
                        ۲۲۰۰+
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-current" />
                      <span className="text-primary font-medium text-sm">
                        ۴.۹
                      </span>
                    </div>
                  </div>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    ۱۶ جلسه
                  </span>
                </div>
                <button className="group/btn w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3 shadow-lg">
                  شروع دوره رایگان
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="relative py-32 px-6 overflow-hidden bg-gradient-to-br from-background via-secondary/10 to-primary/10 border-t border-secondary/30"
      >
        {/* Premium Footer Background Effects - Matching Hero Section */}
        <div className="absolute inset-0">
          {/* Enhanced Geometric Pattern Background */}
          <div className="absolute inset-0 opacity-6">
            <svg
              className="w-full h-full"
              viewBox="0 0 120 120"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="footerHexGrid"
                  width="20"
                  height="17.32"
                  patternUnits="userSpaceOnUse"
                  patternTransform="scale(0.7)"
                >
                  <polygon
                    points="10,0 20,5.77 20,11.55 10,17.32 0,11.55 0,5.77"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.3"
                    opacity="0.3"
                  />
                  <circle
                    cx="10"
                    cy="8.66"
                    r="1.2"
                    fill="currentColor"
                    opacity="0.15"
                  />
                </pattern>
                <pattern
                  id="footerCircuit"
                  width="35"
                  height="35"
                  patternUnits="userSpaceOnUse"
                >
                  <rect
                    x="4"
                    y="4"
                    width="27"
                    height="27"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.2"
                  />
                  <circle
                    cx="17.5"
                    cy="17.5"
                    r="1.8"
                    fill="currentColor"
                    opacity="0.25"
                  />
                  <line
                    x1="17.5"
                    y1="4"
                    x2="17.5"
                    y2="13"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.2"
                  />
                  <line
                    x1="17.5"
                    y1="22"
                    x2="17.5"
                    y2="31"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.2"
                  />
                  <line
                    x1="4"
                    y1="17.5"
                    x2="13"
                    y2="17.5"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.2"
                  />
                  <line
                    x1="22"
                    y1="17.5"
                    x2="31"
                    y2="17.5"
                    stroke="currentColor"
                    strokeWidth="0.4"
                    opacity="0.2"
                  />
                </pattern>
                <radialGradient
                  id="footerParticleGrad"
                  cx="50%"
                  cy="50%"
                  r="50%"
                >
                  <stop
                    offset="0%"
                    stopColor="currentColor"
                    stopOpacity="0.4"
                  />
                  <stop
                    offset="100%"
                    stopColor="currentColor"
                    stopOpacity="0"
                  />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#footerHexGrid)" />
              <rect width="100%" height="100%" fill="url(#footerCircuit)" />
              {/* Particle Effects */}
              <circle
                cx="25"
                cy="35"
                r="6"
                fill="url(#footerParticleGrad)"
                opacity="0.3"
                className="animate-pulse"
              />
              <circle
                cx="85"
                cy="70"
                r="5"
                fill="url(#footerParticleGrad)"
                opacity="0.25"
                className="animate-pulse delay-300"
              />
              <circle
                cx="60"
                cy="20"
                r="7"
                fill="url(#footerParticleGrad)"
                opacity="0.2"
                className="animate-pulse delay-700"
              />
            </svg>
          </div>

          {/* Enhanced Floating Geometric Shapes */}
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-primary/12 rotate-45 animate-pulse shadow-lg shadow-primary/8"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-primary/6 to-primary/3 rounded-full animate-bounce delay-300 shadow-xl shadow-primary/4"></div>
          <div className="absolute bottom-32 left-40 w-36 h-36 border border-accent/15 rotate-12 animate-pulse delay-700 shadow-lg shadow-accent/8"></div>
          <div className="absolute bottom-20 right-20 w-28 h-28 bg-gradient-to-br from-accent/6 to-accent/3 rounded-lg rotate-45 animate-bounce delay-500 shadow-xl shadow-accent/4"></div>

          {/* Additional Geometric Elements */}
          <div
            className="absolute top-1/3 left-16 w-16 h-16 border border-primary/8 rotate-30 animate-spin delay-1000"
            style={{ animationDuration: "25s" }}
          ></div>
          <div className="absolute top-24 right-1/3 w-12 h-12 bg-secondary/8 rounded-full animate-ping delay-1500"></div>
          <div className="absolute bottom-1/3 right-16 w-20 h-20 border-2 border-secondary/12 rotate-60 animate-pulse delay-2000"></div>

          {/* Enhanced Gradient Overlays */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/6 via-transparent to-accent/4"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-transparent via-secondary/4 to-primary/6"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-primary/2 via-transparent to-transparent"></div>

          {/* Mesh Gradient Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/1 via-transparent to-accent/1 opacity-60"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Enhanced Logo Section */}
            <div className="group">
              <div className="flex items-center space-x-4 mb-8">
                <div className="relative">
                  {/* Animated Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent rounded-xl blur-xl opacity-40 group-hover:opacity-70 transition-all duration-700 scale-110 group-hover:scale-125"></div>
                  <div className="absolute inset-0 bg-primary/15 rounded-xl animate-pulse delay-500 group-hover:animate-none group-hover:bg-primary/30 transition-all duration-500"></div>

                  {/* Main Logo Container */}
                  <div className="relative bg-primary p-3 rounded-xl shadow-xl group-hover:shadow-2xl group-hover:shadow-primary/40 transition-all duration-700 transform group-hover:scale-110 group-hover:rotate-2 border border-primary/20 group-hover:border-primary/40">
                    <Code className="w-6 h-6 text-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 drop-shadow-lg" />
                  </div>

                  {/* Floating Particles */}
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-bounce delay-300 shadow-lg group-hover:shadow-accent/50 group-hover:animate-ping"></div>
                  <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-primary-light rounded-full animate-ping delay-1500 group-hover:bg-accent group-hover:animate-bounce"></div>
                </div>

                <div className="flex flex-col">
                  <h4 className="text-2xl font-black bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent group-hover:from-accent group-hover:via-primary group-hover:to-primary-light transition-all duration-700 drop-shadow-sm">
                    کدسازان
                  </h4>
                  <div className="flex items-center space-x-2">
                    <p className="text-xs text-foreground/50 font-semibold tracking-wider uppercase group-hover:text-primary/70 transition-colors duration-500">
                      CodeSazan
                    </p>
                    <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse group-hover:animate-bounce"></div>
                  </div>
                </div>
              </div>
              <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/90 transition-colors duration-500">
                پلتفرم جامع آموزش برنامه‌نویسی و توسعه نرم‌افزار با کیفیت
                بین‌المللی و رویکردی نوآورانه
              </p>
            </div>

            {/* Enhanced Products Section */}
            <div className="group">
              <h5 className="text-foreground font-bold mb-6 text-lg group-hover:text-primary transition-colors duration-500 flex items-center gap-2">
                <Zap className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-300" />
                محصولات
              </h5>
              <ul className="space-y-3 text-foreground/70">
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    مدیریت محتوا
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    سیستم امنیتی
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    پایگاه داده هوشمند
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    ابزار توسعه حرفه‌ای
                  </a>
                </li>
              </ul>
            </div>

            {/* Enhanced Tutorials Section */}
            <div className="group">
              <h5 className="text-foreground font-bold mb-6 text-lg group-hover:text-primary transition-colors duration-500 flex items-center gap-2">
                <BookOpen className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-300" />
                آموزش‌ها
              </h5>
              <ul className="space-y-3 text-foreground/70">
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    React و Next.js
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    Node.js و Express
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    هوش مصنوعی و ML
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-primary transition-all duration-300 flex items-center gap-2 group/item"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all duration-300" />
                    DevOps و Cloud
                  </a>
                </li>
              </ul>
            </div>

            {/* Enhanced Contact Section */}
            <div className="group">
              <h5 className="text-foreground font-bold mb-6 text-lg group-hover:text-primary transition-colors duration-500 flex items-center gap-2">
                <Mail className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-300" />
                تماس با ما
              </h5>
              <div className="flex space-x-6">
                <a
                  href="#"
                  className="group/social relative p-3 rounded-xl bg-secondary/10 border border-secondary/20 hover:border-primary/40 text-foreground/70 hover:text-primary transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
                >
                  <div className="absolute inset-0 bg-primary/5 rounded-xl opacity-0 group-hover/social:opacity-100 transition-opacity duration-300"></div>
                  <Github className="w-5 h-5 relative z-10 group-hover/social:rotate-12 transition-transform duration-300" />
                </a>
                <a
                  href="#"
                  className="group/social relative p-3 rounded-xl bg-secondary/10 border border-secondary/20 hover:border-primary/40 text-foreground/70 hover:text-primary transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
                >
                  <div className="absolute inset-0 bg-primary/5 rounded-xl opacity-0 group-hover/social:opacity-100 transition-opacity duration-300"></div>
                  <Twitter className="w-5 h-5 relative z-10 group-hover/social:rotate-12 transition-transform duration-300" />
                </a>
                <a
                  href="#"
                  className="group/social relative p-3 rounded-xl bg-secondary/10 border border-secondary/20 hover:border-primary/40 text-foreground/70 hover:text-primary transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
                >
                  <div className="absolute inset-0 bg-primary/5 rounded-xl opacity-0 group-hover/social:opacity-100 transition-opacity duration-300"></div>
                  <Mail className="w-5 h-5 relative z-10 group-hover/social:rotate-12 transition-transform duration-300" />
                </a>
              </div>

              {/* Newsletter Signup */}
              <div className="mt-8">
                <p className="text-foreground/60 text-sm mb-4">
                  عضویت در خبرنامه
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="ایمیل شما..."
                    className="flex-1 bg-secondary/10 border border-secondary/20 rounded-xl px-4 py-2 text-sm text-foreground/80 placeholder-foreground/40 focus:border-primary/50 focus:bg-secondary/20 transition-all duration-300 outline-none"
                  />
                  <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-primary/30">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Footer Bottom */}
          <div className="relative border-t border-secondary/30 mt-16 pt-12">
            {/* Decorative Line */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-foreground/60 text-center md:text-right">
                &copy; ۱۴۰۳ کدسازان. تمامی حقوق محفوظ است.
              </p>
              <div className="flex items-center gap-6 text-sm text-foreground/50">
                <a
                  href="#"
                  className="hover:text-primary transition-colors duration-300"
                >
                  حریم خصوصی
                </a>
                <span className="w-1 h-1 bg-foreground/30 rounded-full"></span>
                <a
                  href="#"
                  className="hover:text-primary transition-colors duration-300"
                >
                  شرایط استفاده
                </a>
                <span className="w-1 h-1 bg-foreground/30 rounded-full"></span>
                <a
                  href="#"
                  className="hover:text-primary transition-colors duration-300"
                >
                  پشتیبانی
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
