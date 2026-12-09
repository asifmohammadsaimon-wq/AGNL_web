import Image from "next/image";

import { serviceDescription, services } from "@/lib/agrigate-app-services";

export function ServicesSection() {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <h2 id="services-title">
        <strong>And so much more.</strong>
      </h2>
      <div className="services-grid">
        {services.map(({ title, icon }) => (
          <article className="service-item" key={title}>
            <Image className="service-icon" {...icon} alt="" aria-hidden="true" sizes="10000px" />
            <h3>{title}</h3>
            <p>{serviceDescription}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
