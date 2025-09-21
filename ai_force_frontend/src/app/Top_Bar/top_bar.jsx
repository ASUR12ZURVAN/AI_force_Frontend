import "@/app/Top_Bar/top_bar.css";

export default function Top_bar() {
  return (
    <div className="Hero_section">
      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/videos/6209572-uhd_4096_2160_25fps.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay (optional to make text more readable) */}
      <div className="overlay"></div>

      {/* Foreground Content */}
      <div className="hero-content">
        <h1>Welcome to AI_FORCE Student Solutions</h1>
      </div>
    </div>
  );
}
