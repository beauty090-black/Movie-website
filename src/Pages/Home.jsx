import React, { useState } from "react";

const containerStyle = {
  backgroundColor: "#141414",
  color: "white",
  minHeight: "100vh",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  paddingBottom: "60px",
};

const heroStyle = {
  backgroundImage:
    "url('https://assets.nflxext.com/ffe/siteui/vlv3/8ccfffd8-038d-431a-b54f-8ab9b11f7e91/91ccfeab-2149-4063-bd19-3822f32b12db/IN-en-20230731-popsignuptwoweeks-perspective_alpha_website_small.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center center",
  padding: "120px 40px 140px 40px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  maxWidth: "100%",
};

const heroTitle = {
  fontSize: "3.8rem",
  fontWeight: "900",
  marginBottom: "20px",
  textShadow: "3px 3px 10px rgba(0,0,0,0.8)",
};

const heroSubtitle = {
  fontSize: "1.6rem",
  maxWidth: "600px",
  fontWeight: "500",
  marginBottom: "30px",
  textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
};

const ctaButton = {
  backgroundColor: "#e50914",
  color: "white",
  border: "none",
  padding: "18px 36px",
  fontSize: "1.3rem",
  fontWeight: "700",
  borderRadius: "4px",
  cursor: "pointer",
  width: "fit-content",
  boxShadow: "0 0 20px #e50914",
  transition: "background-color 0.3s ease",
};

const sectionStyle = {
  marginTop: "40px",
  paddingLeft: "40px",
};

const sectionTitle = {
  fontSize: "1.8rem", 
  fontWeight: "700",
  marginBottom: "15px",
};

const videoPreviewContainer = {
  display: "flex",
  justifyContent: "center",
  marginTop: "20px",
};

const videoStyle = {
  width: "90%",
  maxWidth: "720px",
  borderRadius: "10px",
  boxShadow: "0 0 30px rgba(0,0,0,0.8)",
};

const thumbnailsContainer = {
  display: "flex",
  gap: "15px",
  overflowX: "auto",
  paddingBottom: "20px",
  scrollbarWidth: "none", // Firefox
  msOverflowStyle: "none", // IE 10+
};

const thumbnailStyle = {
  minWidth: "200px",
  height: "120px",
  borderRadius: "6px",
  objectFit: "cover",
  cursor: "pointer",
  boxShadow: "0 0 8px rgba(0,0,0,0.6)",
  transition: "transform 0.3s ease",
};

const thumbnailHover = {
  transform: "scale(1.05)",
  boxShadow: "0 0 20px #e50914",
};

const featuresContainer = {
  display: "flex",
  justifyContent: "space-around",
  marginTop: "50px",
  padding: "0 40px",
  flexWrap: "wrap",
  gap: "40px",
};

const featureBox = {
  flex: "1 1 250px",
  backgroundColor: "#222",
  borderRadius: "8px",
  padding: "25px",
  textAlign: "center",
  boxShadow: "0 0 20px rgba(229, 9, 20, 0.4)",
};

const featureIcon = {
  fontSize: "40px",
  marginBottom: "15px",
  color: "#e50914",
};

const featureTitle = {
  fontSize: "1.4rem",
  fontWeight: "700",
  marginBottom: "10px",
};

const featureDesc = {
  fontSize: "1rem",
  color: "#bbb",
  lineHeight: "1.4",
};

const faqSection = {
  padding: "40px",
  backgroundColor: "#1c1c1c",
  marginTop: "50px",
};

const questionStyle = {
  fontWeight: "700",
  fontSize: "1.2rem",
  marginBottom: "10px",
};

const answerStyle = {
  color: "#ccc",
  marginBottom: "20px",
  lineHeight: "1.5",
};

const footerStyle = {
  backgroundColor: "#111",
  color: "#888",
  textAlign: "center",
  padding: "30px",
  marginTop: "60px",
  fontSize: "0.9rem",
};

const sampleVideos = [
  {
    id: 1,
    title: "Big Buck Bunny",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217",
  },
  {
    id: 2,
    title: "Sintel",
    url: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    thumbnail: "https://durian.blender.org/wp-content/uploads/2010/05/sintel_postcard_front.png",
  },
  {
    id: 3,
    title: "Tears of Steel",
    url: "https://media.w3.org/2010/05/video/movie_300.mp4",
    thumbnail: "https://mango.blender.org/wp-content/themes/mango/images/mango_movie_poster.jpg",
  },
];

function Home() {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={containerStyle}>
      {/* Hero Banner */}
      <section style={heroStyle}>
        <h1 style={heroTitle}>Unlimited movies, TV shows, and more.</h1>
        <p style={heroSubtitle}>Watch anywhere. Cancel anytime.</p>
        <button
          style={ctaButton}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#f40612")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e50914")}
          onClick={() => alert("Sign up flow coming soon!")}
        >
          Join Now
        </button>
      </section>

      {/* Featured Video */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Featured Video</h2>
        <div style={videoPreviewContainer}>
          <video style={videoStyle} controls>
            <source src={sampleVideos[0].url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      {/* Trending Thumbnails */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Trending Now</h2>
        <div style={thumbnailsContainer}>
          {sampleVideos.map((video) => (
            <img
              key={video.id}
              src={video.thumbnail}
              alt={video.title}
              style={{
                ...thumbnailStyle,
                ...(hovered === video.id ? thumbnailHover : {}),
              }}
              onMouseEnter={() => setHovered(video.id)}
              onMouseLeave={() => setHovered(null)}
              title={video.title}
              onClick={() => alert(`Play video: ${video.title}`)}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={featuresContainer}>
        <div style={featureBox}>
          <div style={featureIcon}>📱</div>
          <div style={featureTitle}>Watch Anywhere</div>
          <div style={featureDesc}>
            Stream unlimited content on your phone, tablet, laptop, and TV.
          </div>
        </div>
        <div style={featureBox}>
          <div style={featureIcon}>🔒</div>
          <div style={featureTitle}>Privacy & Security</div>
          <div style={featureDesc}>
            We value your privacy with top-notch data protection.
          </div>
        </div>
        <div style={featureBox}>
          <div style={featureIcon}>⚡</div>
          <div style={featureTitle}>Fast Streaming</div>
          <div style={featureDesc}>
            Enjoy smooth HD playback with adaptive streaming quality.
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" style={faqSection}>
        <h2 style={sectionTitle}>Frequently Asked Questions</h2>
        <div>
          <div style={questionStyle}>What is MiniNetflix?</div>
          <div style={answerStyle}>
            MiniNetflix is a mock streaming platform built for learning and showcasing. You can explore featured videos, watch previews, and experience a Netflix-style interface.
          </div>

          <div style={questionStyle}>How much does it cost?</div>
          <div style={answerStyle}>
            Absolutely nothing! MiniNetflix is completely free for educational purposes. No subscriptions, no hidden fees.
          </div>

          <div style={questionStyle}>Can I watch full movies?</div>
          <div style={answerStyle}>
            No, MiniNetflix only showcases short public-domain video previews. It does not host copyrighted content.
          </div>

          <div style={questionStyle}>Is there a mobile app?</div>
          <div style={answerStyle}>
            Not yet. But the platform is mobile responsive and works smoothly on smartphones and tablets.
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>What People Are Saying</h2>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", paddingRight: "40px" }}>
          {[
            {
              user: "Alex R.",
              feedback: "This looks just like Netflix! Really impressed with the smooth interface.",
            },
            {
              user: "Priya S.",
              feedback: "Such a clean design, and the videos load quickly. Love it!",
            },
            {
              user: "John D.",
              feedback: "Perfect for portfolio projects. Shows real frontend skills.",
            },
          ].map((review, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#222",
                padding: "20px",
                borderRadius: "8px",
                boxShadow: "0 0 12px rgba(255,255,255,0.05)",
                flex: "1 1 280px",
              }}
            >
              <strong style={{ color: "#e50914" }}>{review.user}</strong>
              <p style={{ marginTop: "10px", lineHeight: "1.5", color: "#ccc" }}>
                {review.feedback}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={footerStyle}>
        <p>MiniNetflix &copy; {new Date().getFullYear()} — Built for education and fun.</p>
        <div style={{ marginTop: "10px" }}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#888", textDecoration: "none", margin: "0 10px" }}
          >
            GitHub
          </a>
          |
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#888", textDecoration: "none", margin: "0 10px" }}
          >
            LinkedIn
          </a>
          |
          <a
            href="mailto:contact@mininetflix.dev"
            style={{ color: "#888", textDecoration: "none", margin: "0 10px" }}
          >
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
export default Home