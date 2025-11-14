"use client";

import Image from "next/image";
import { 
  FaHome, 
  FaSearch, 
  FaHeart, 
  FaMapMarkerAlt, 
  FaInfoCircle, 
  FaPalette,
  FaDownload,
  FaCheck,
  FaBuilding,
  FaBed,
  FaCrown
} from "react-icons/fa";

export default function Home() {
  const downloadUrl = "https://github.com/allano0/keja_3d_page/releases/download/v1.0.0/keja_3d.apk";

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-3">
              <Image
                src="/keja.png"
                alt="Keja 3D Logo"
                width={48}
                height={48}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg"
                priority
              />
              <span className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                Keja 3D
              </span>
            </div>
            <a
              href={downloadUrl}
              download
              className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-medium text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg transition-colors"
            >
              <FaDownload className="w-4 h-4" />
              <span className="hidden sm:inline">Download</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center mb-6">
              <Image
                src="/keja.png"
                alt="Keja 3D Logo"
                width={96}
                height={96}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl shadow-md"
                priority
              />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-zinc-900 dark:text-zinc-50">
              Keja 3D
            </h1>
            <p className="text-xl sm:text-2xl text-zinc-700 dark:text-zinc-300 mb-3 max-w-2xl mx-auto font-medium">
              Your Dream Space, Reimagined
            </p>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Discover your perfect home with immersive 3D tours. Browse curated listings and find your dream space—all from the palm of your hand.
            </p>
          </div>

          {/* Download Section */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6 sm:p-10 mb-12 sm:mb-16 border border-zinc-200 dark:border-zinc-800">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-zinc-900 dark:text-zinc-50">
                Download Keja 3D
              </h2>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mb-6 max-w-xl mx-auto">
                Get started today and explore properties like never before
              </p>
              <a
                href={downloadUrl}
                download
                className="inline-flex items-center justify-center gap-2 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-medium text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
              >
                <FaDownload className="w-5 h-5" />
                Download for Android
              </a>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-500 mt-4">
                APK file • Version 1.0.0
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 hover:border-violet-300 dark:hover:border-violet-700 transition-colors">
              <div className="w-12 h-12 bg-violet-50 dark:bg-violet-950 rounded-lg flex items-center justify-center mb-4">
                <FaHome className="w-6 h-6 text-violet-600 dark:text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
                Immersive 3D Tours
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Explore properties with Matterport-powered 3D walkthroughs. See every corner before you visit.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-lg p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 hover:border-amber-300 dark:hover:border-amber-700 transition-colors">
              <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950 rounded-lg flex items-center justify-center mb-4">
                <FaSearch className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
                Smart Search
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Advanced filters by category, price range, amenities, and location to find your perfect match.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-lg p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 hover:border-pink-300 dark:hover:border-pink-700 transition-colors">
              <div className="w-12 h-12 bg-pink-50 dark:bg-pink-950 rounded-lg flex items-center justify-center mb-4">
                <FaHeart className="w-6 h-6 text-pink-600 dark:text-pink-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
                Save Favorites
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Build your personal collection of dream homes and access them anytime.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-lg p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950 rounded-lg flex items-center justify-center mb-4">
                <FaMapMarkerAlt className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
                Interactive Maps
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Explore neighborhoods with embedded Google Maps and discover local insights.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-lg p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center mb-4">
                <FaInfoCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
                Detailed Information
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Comprehensive property details including amenities, features, and pricing.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-lg p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950 rounded-lg flex items-center justify-center mb-4">
                <FaPalette className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
                Modern UI
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Beautiful, intuitive interface with smooth animations and dark mode support.
              </p>
            </div>
          </div>

          {/* Property Categories */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm p-6 sm:p-10 mb-12 sm:mb-16 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-zinc-900 dark:text-zinc-50">
              Property Categories
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {[
                { icon: FaBuilding, name: "Studio", iconColor: "text-slate-600 dark:text-slate-400", hoverBg: "hover:bg-slate-50 dark:hover:bg-slate-800", hoverBorder: "hover:border-slate-200 dark:hover:border-slate-700" },
                { icon: FaHome, name: "Bedsitter", iconColor: "text-orange-600 dark:text-orange-400", hoverBg: "hover:bg-orange-50 dark:hover:bg-orange-950", hoverBorder: "hover:border-orange-200 dark:hover:border-orange-800" },
                { icon: FaBed, name: "1 Bedroom", iconColor: "text-teal-600 dark:text-teal-400", hoverBg: "hover:bg-teal-50 dark:hover:bg-teal-950", hoverBorder: "hover:border-teal-200 dark:hover:border-teal-800" },
                { icon: FaBed, name: "2 Bedroom", iconColor: "text-cyan-600 dark:text-cyan-400", hoverBg: "hover:bg-cyan-50 dark:hover:bg-cyan-950", hoverBorder: "hover:border-cyan-200 dark:hover:border-cyan-800" },
                { icon: FaBed, name: "3 Bedroom", iconColor: "text-sky-600 dark:text-sky-400", hoverBg: "hover:bg-sky-50 dark:hover:bg-sky-950", hoverBorder: "hover:border-sky-200 dark:hover:border-sky-800" },
                { icon: FaCrown, name: "Penthouse", iconColor: "text-yellow-600 dark:text-yellow-400", hoverBg: "hover:bg-yellow-50 dark:hover:bg-yellow-950", hoverBorder: "hover:border-yellow-200 dark:hover:border-yellow-800" },
              ].map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <div
                    key={index}
                    className={`text-center p-4 rounded-lg bg-zinc-50 dark:bg-zinc-800 transition-colors border border-transparent ${category.hoverBg} ${category.hoverBorder}`}
                  >
                    <div className="flex justify-center mb-2">
                      <IconComponent className={`w-6 h-6 ${category.iconColor}`} />
                    </div>
                    <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {category.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6 sm:p-10 mb-12 sm:mb-16 border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center text-zinc-900 dark:text-zinc-50">
              Why Choose Keja 3D?
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl mx-auto">
              {[
                "Time-Saving: Filter and explore properties efficiently",
                "Remote Viewing: 3D tours let you explore without leaving home",
                "Informed Decisions: Comprehensive property details at your fingertips",
                "Personalized: Save and organize properties you love",
                "Modern Experience: Beautiful, intuitive interface",
                "Always Updated: Receive new features automatically",
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 sm:p-4 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700"
                >
                  <FaCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-zinc-900 dark:text-zinc-50">
              Ready to Find Your Dream Home?
            </h2>
            <a
              href={downloadUrl}
              download
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-medium text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
            >
              <FaDownload className="w-5 h-5" />
              Download Now
            </a>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-500 mt-5 sm:mt-6">
              Made by{" "}
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                <a href="https://forouverse.solutions" target="_blank" rel="noopener noreferrer">Forouverse Solutions</a> 
              </span>
          </p>
        </div>
        </div>
      </main>
    </div>
  );
}
