import Image from "next/image";

import { images } from "@/lib/agrigate-app-images";
import { featureCopy, weatherSnapshot } from "@/lib/agrigate-app-features";

export function FeaturesSection() {
  const { marketplace, community, weather, prices } = featureCopy;

  return (
    <section className="features-section" aria-labelledby="features-title">
      <h2 id="features-title" className="sr-only">
        Explore Features
      </h2>
      <button className="features-button" type="button">
        Explore Features
      </button>
      <div className="feature-grid">
        <article className="feature-card feature-marketplace">
          <div>
            <h3>{marketplace.title}</h3>
            <p>{marketplace.description}</p>
          </div>
          <div className="phone-frame">
            <Image
              {...images.features.marketplace}
              alt="Agrigate marketplace"
              sizes="(max-width: 600px) 260px, 315px"
              unoptimized
            />
          </div>
        </article>

        <article className="feature-card feature-community">
          <div className="feature-handset-frame">
            <Image
                  {...images.features.communityhub}  
                             
                  alt="Agrigate Community Hub"
                  sizes="(max-width: 600px) 100vw, 411px"
            /> 
          </div>
          
          <div className="feature-community-copy">
            <h3>{community.title}</h3>
            <p>{community.description}</p>
          </div>
        </article>
        

        <article className="feature-card feature-weather">
          <div>
            <h3>{weather.title}</h3>
            <p>{weather.description}</p>
          </div>
          <div className="weather-panel">
            <svg className="sun" viewBox="0 0 152 152" aria-hidden="true">
              <circle cx="76" cy="76" r="33" fill="#ffd23f" />
              {Array.from({ length: 12 }, (_, i) => (
                <line
                  key={i}
                  x1="76"
                  y1="8"
                  x2="76"
                  y2="26"
                  stroke="#ffd23f"
                  strokeWidth="2"
                  transform={`rotate(${i * 30} 76 76)`}
                />
              ))}
            </svg>
            <div className="weather-now">
              <small>{weatherSnapshot.date}</small>
              <div className="temp">
                <strong>{weatherSnapshot.temperature}</strong>
                <span className="feels">{weatherSnapshot.feelsLike}</span>
              </div>
              <small>{weatherSnapshot.condition}</small>
            </div>
            <footer>
              {weatherSnapshot.stats.map((stat) => (
                <span key={stat.label}>
                  {stat.value}
                  <br />
                  <small>{stat.label}</small>
                </span>
              ))}
            </footer>
          </div>
        </article>
        <article className="feature-card feature-prices">
          <div>
            <h3>{prices.title}</h3>
            <p>{prices.description}</p>
          </div>
          <div className="phone-frame">
            <Image
              {...images.features.prices}
              alt="Agrigate regional prices"
              sizes="164px"
              unoptimized
            />
          </div>
          <div className="handset">
            <Image
              {...images.features.handset}
              alt="Agrigate handset"
            />

          </div>
        </article>
        <Image
          className="alo-banner"
          {...images.features.aloBanner}
          alt="Introducing ALO, version 1.01 beta"
          sizes="(max-width: 500px) 80vw, 1100px"          
          style={{ borderRadius:40}}
        />
      </div>
    </section>
  );
}
