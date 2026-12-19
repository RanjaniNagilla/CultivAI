
import {
  Leaf,
  Sprout,
  CloudSun,
  ScanSearch,
  Droplets,
  MessageCircle,
  ArrowRight
} from "lucide-react";

const features = [
  {
    title: "Crop Recommendation",
    description: "Discover suitable crops using soil and environmental information.",
    icon: Sprout
  },
  {
    title: "Plant Disease Detection",
    description: "Upload plant images to identify possible diseases.",
    icon: ScanSearch
  },
  {
    title: "Soil Health Analysis",
    description: "Understand your soil parameters and nutrient information.",
    icon: Leaf
  },
  {
    title: "Weather Insights",
    description: "Explore weather conditions and agricultural considerations.",
    icon: CloudSun
  },
  {
    title: "Smart Irrigation",
    description: "Get guidance on water management for your crops.",
    icon: Droplets
  },
  {
    title: "AI Farming Assistant",
    description: "Ask agricultural questions and receive AI-powered answers.",
    icon: MessageCircle
  }
];

function App() {
  return (
    <div className="min-h-screen bg-[#f7faf7] text-[#18352a]">

      <nav className="flex items-center justify-between px-8 md:px-16 py-5 bg-white border-b border-green-100">
        <div className="flex items-center gap-2">
          <Leaf className="text-green-700" size={30} />
          <span className="text-2xl font-bold text-green-800">
            CultivAI
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <button className="bg-green-700 text-white px-5 py-2.5 rounded-lg hover:bg-green-800">
          Get Started
        </button>
      </nav>

      <main>
        <section id="home" className="px-8 md:px-16 py-20 md:py-28">
          <div className="max-w-4xl">
            <p className="text-green-700 font-semibold mb-5">
              INTELLIGENCE FOR BETTER AGRICULTURE
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Grow Smarter.
              <span className="text-green-700"> Farm Better.</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-2xl leading-8">
              Make informed farming decisions with intelligent crop
              recommendations, plant disease detection, soil insights,
              and personalised agricultural assistance.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <button className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800">
                Explore CultivAI <ArrowRight size={18} />
              </button>

              <a href="#features" className="border border-green-700 text-green-800 px-6 py-3 rounded-lg">
                Discover Features
              </a>
            </div>
          </div>
        </section>

        <section id="features" className="px-8 md:px-16 py-16 bg-white">
          <div className="text-center mb-12">
            <p className="text-green-700 font-semibold">OUR CAPABILITIES</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Everything Your Farm Needs
            </h2>
            <p className="text-gray-500 mt-4">
              Intelligent tools for smarter agricultural decisions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="p-7 border border-green-100 rounded-2xl hover:shadow-lg transition bg-[#fbfdfb]"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-5">
                    <Icon className="text-green-700" size={25} />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 leading-7">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="about" className="px-8 md:px-16 py-20 text-center">
          <h2 className="text-3xl font-bold">About CultivAI</h2>
          <p className="max-w-2xl mx-auto text-gray-600 mt-5 leading-8">
            CultivAI brings agricultural information and intelligent
            digital tools together to support better farming decisions.
          </p>
        </section>
      </main>

      <footer className="bg-[#153b2b] text-white text-center p-8">
        <h2 className="text-xl font-bold">CultivAI</h2>
        <p className="text-green-100 mt-2">
          Grow Smarter. Farm Better.
        </p>
        <p className="text-green-200 text-sm mt-5">
          © 2026 CultivAI. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
