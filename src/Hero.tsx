import { ArrowRight, CalendarClock, Building2, MapPin } from 'lucide-react';
function Hero() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>
            <span className="heading-highlight">Shaukat Khanum</span>
            <br />
            Symposium 2026
          </h1>

          <p>
            Oncology experts, researchers and clinicians meet in Lahore to share
            evidence, advance collaboration and shape the future of cancer care
            — across two days of keynotes, scientific sessions and
            multidisciplinary panels.
          </p>

          <div className="hero-buttons">
            <button>
              Register Now
              <ArrowRight size={17} />
            </button>

            <button>
              <CalendarClock size={17} />
              Explore Program
            </button>
          </div>

          <div className="hero-info">
            <div className="info-card">
              <div className="info-label">
                <span className="info-icon">
                  <CalendarClock size={12} />
                </span>
                <span>DATES</span>
              </div>
              <p>6-8 November 2026</p>
            </div>

            <div className="info-card">
              <div className="info-label">
                <span className="info-icon">
                  <Building2 size={12} />
                </span>
                <span>VENUE</span>
              </div>
              <p>Pearl Continental Hotel</p>
            </div>

            <div className="info-card">
              <div className="info-label">
                <span className="info-icon">
                  <MapPin size={12} />
                </span>
                <span>LOCATION</span>
              </div>
              <p>Lahore, Pakistan</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
export default Hero;
