export default function Features() {
  const features = [
    { title: "🌐 Multilingual Support", desc: "Understands Hindi, English, and multiple regional languages." },
    { title: "🧠 Smart Conversations", desc: "Recognises intent and maintains context across multiple turns." },
    { title: "👩‍🎓 Student-Friendly", desc: "Embedded on college website & popular messaging platforms." },
    { title: "⏱️ Always Available", desc: "24x7 access to institutional FAQs." },
    { title: "🔄 Human Fallback", desc: "Escalates to staff when needed." },
    { title: "📊 Analytics & Logs", desc: "Daily conversation logs for improvement." },
  ];

  return (
    <section className="relative bg-gray-100 py-16">
      {/* Curved line in background */}
      <svg
        className="absolute left-1/2 top-0 h-full w-64 -translate-x-1/2 pointer-events-none"
        fill="none"
        viewBox="0 0 200 1200"
        preserveAspectRatio="none"
      >
        <path
          d="M100 0 
             C 140 100, 60 200, 100 300 
             C 140 400, 60 500, 100 600 
             C 140 700, 60 800, 100 900
             C 140 1000, 60 1100, 100 1200"
          stroke="#9ca3af"
          strokeWidth="4"
          strokeLinecap="round"
          className="animate-path"
        />
      </svg>

      {/* Features */}
      <div className="relative max-w-6xl mx-auto px-6 space-y-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Content Box */}
            <div
              className={`md:w-1/2 bg-gray-200 rounded-2xl shadow-lg p-8 ${
                index % 2 === 0 ? "appear-left" : "appear-right"
              }`}
            >
              <h1 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h1>
              <h2 className="text-lg text-gray-600">{feature.desc}</h2>
            </div>

            {/* Circle */}
            <div className="hidden md:flex w-12 h-12 rounded-full bg-gray-400 mx-6 shadow-lg z-10"></div>

            {/* Balance */}
            <div className="md:w-1/2"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
