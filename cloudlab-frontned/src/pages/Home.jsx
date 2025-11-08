const services = [
  {
    title: 'Continuous Delivery Pipelines',
    description: 'Design GitOps workflows that keep product releases reliable, automated, and traceable.',
  },
  {
    title: 'Cloud Infrastructure Modernization',
    description: 'Migrate legacy workloads to secure, scalable Kubernetes and serverless platforms.',
  },
  {
    title: 'SRE Readiness & Tooling',
    description: 'Build observability, incident response, and automation to maintain customer trust.',
  },
]

const techStack = [
  'Kubernetes',
  'Terraform',
  'AWS',
  'Azure',
  'Google Cloud',
  'GitHub Actions',
  'Argo CD',
  'Prometheus',
  'Grafana',
  'Helm',
  'Docker',
  'OpenTelemetry',
]

const cloudOfferings = [
  {
    title: 'Managed DevOps Pods',
    description: 'Dedicated specialists embedded with your product teams to accelerate delivery.',
  },
  {
    title: 'Cloud Migration Clinics',
    description: 'Rapid assessments and implementation sprints to de-risk cloud adoption.',
  },
  {
    title: 'FinOps Strategy',
    description: 'Optimize multi-cloud investments with real-time cost governance frameworks.',
  },
]

const trainings = [
  {
    title: 'Certified Kubernetes Platform Engineer',
    description: 'Eight-week blended program with live labs, cohort projects, and mentorship.',
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80&fm=webp',
  },
  {
    title: 'GitOps for Enterprises',
    description: 'Master Git-centric delivery with Argo CD, Flux, and progressive delivery patterns.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80&fm=webp',
  },
  {
    title: 'Site Reliability Fundamentals',
    description: 'Learn SLIs, SLOs, error budgets, and automation to shape resilient operations teams.',
    image:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80&fm=webp',
  },
]

const testimonials = [
  {
    quote:
      'CloudLab helped us ship 4x faster by unifying our pipelines and enabling progressive delivery at scale.',
    name: 'Priya Chawla',
    role: 'Director of Engineering, SkyFleet',
  },
  {
    quote:
      'The labs are practical, current, and perfectly aligned with the challenges our teams face day-to-day.',
    name: 'Luis Ramirez',
    role: 'Head of Platform, NovaHealth',
  },
]

const solutionOptions = [
  {
    label: 'Advisory',
    description: 'Partner-led assessments that translate strategy into actionable roadmaps.',
  },
  {
    label: 'Enablement',
    description: 'Hands-on enablement squads that deploy frameworks, toolchains, and culture shifts.',
  },
  {
    label: 'Managed Services',
    description: 'Continuous operations and platform support aligned to your SLOs.',
  },
]

const customers = ['CloudNova', 'DataPulse', 'EdgeFlow', 'SynapseX', 'OrbitOps', 'BrightStack']

const faqs = [
  {
    question: 'How does CloudLab tailor DevOps journeys for enterprises?',
    answer:
      'We run discovery workshops to baseline your current maturity, map business objectives, and design a crawl-walk-run roadmap with measurable outcomes.',
  },
  {
    question: 'Are the trainings available for remote teams?',
    answer:
      'Yes. We offer hybrid delivery with live virtual classrooms, self-paced micro learning, and immersive labs accessible globally.',
  },
  {
    question: 'Can you integrate with our existing monitoring stack?',
    answer:
      'Absolutely. Our platform engineers integrate with existing tooling or recommend solutions that complement your observability investments.',
  },
]

const knowledge = [
  {
    title: 'State of Platform Engineering 2025',
    summary: 'Benchmark how high-performing teams invest in golden paths and developer experience.',
  },
  {
    title: 'Incident Response Playbooks',
    summary: 'Download actionable templates to improve MTTR and elevate team confidence.',
  },
]

const press = [
  {
    outlet: 'DevOps Digest',
    headline: 'CloudLab expands immersive lab network across APAC',
  },
  {
    outlet: 'TechSphere',
    headline: 'Driving resiliency: CloudLab launches SRE bootcamp for enterprises',
  },
  {
    outlet: 'Cloud Weekly',
    headline: 'CloudLab recognized for excellence in open source contributions',
  },
]

const Home = () => {
  return (
    <div className="home">
      <section className="hero" id="about">
        <div className="container hero__content">
          <div className="hero__copy">
            <span className="eyebrow">Value-Driven DevOps</span>
            <h1>Build reliable platforms that empower your developers</h1>
            <p>
              CloudLab partners with forward-thinking teams to design resilient DevOps ecosystems, unlock
              operational excellence, and scale cloud adoption with confidence.
            </p>
            <div className="hero__actions">
              <a href="#trainings" className="btn btn--primary">
                Explore Trainings
              </a>
              <a href="#services" className="btn btn--ghost">
                View Services
              </a>
            </div>
          </div>
          <div className="hero__visual">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80&fm=webp"
              alt="Cloud collaboration"
            />
          </div>
        </div>
      </section>

      <section className="section" id="value">
        <div className="container section__content">
          <h2>Value-Driven DevOps Development Services and Solutions</h2>
          <p className="section__lead">
            Pair strategic consulting with immersive enablement so your teams modernize confidently, automate
            sustainably, and ship customer value faster.
          </p>
          <div className="three-col">
            <div>
              <h3>Strategize</h3>
              <p>Shape modernization roadmaps grounded in outcome-driven metrics and executive alignment.</p>
            </div>
            <div>
              <h3>Accelerate</h3>
              <p>Deploy golden paths, platform guardrails, and secure automation pipelines across teams.</p>
            </div>
            <div>
              <h3>Enable</h3>
              <p>Upskill talent with blended learning experiences and embedded platform coaching squads.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="services">
        <div className="container section__content">
          <h2>DevOps Services We Offer</h2>
          <div className="card-grid">
            {services.map((service) => (
              <article key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="card__cta">
                  Talk to an expert →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="tech-stack">
        <div className="container section__content">
          <h2>Tech Stack</h2>
          <p className="section__lead">
            We bring deep expertise across cloud-native, automation, and observability ecosystems to match your
            platform ambitions.
          </p>
          <div className="badge-grid">
            {techStack.map((item) => (
              <span key={item} className="badge">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="solutions">
        <div className="container section__content">
          <h2>Related Cloud Offerings</h2>
          <div className="card-grid">
            {cloudOfferings.map((offering) => (
              <article key={offering.title} className="card">
                <h3>{offering.title}</h3>
                <p>{offering.description}</p>
                <a href="#contact" className="card__cta">
                  Schedule a discovery →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="trainings">
        <div className="container section__content">
          <h2>Featured DevOps Training</h2>
          <div className="media-grid">
            {trainings.map((training) => (
              <article key={training.title} className="media-card">
                <div className="media-card__image">
                  <img src={training.image} alt={training.title} loading="lazy" />
                </div>
                <div className="media-card__body">
                  <h3>{training.title}</h3>
                  <p>{training.description}</p>
                  <a href="#" className="media-card__cta">
                    View syllabus
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="learners">
        <div className="container section__content">
          <h2>What Our Learners Say About Us</h2>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="testimonial">
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section love-opensource" id="support">
        <div className="container section__content">
          <h2>We love open source</h2>
          <p className="section__lead">
            Our teams maintain CNCF projects, contribute upstream fixes, and publish reusable accelerators so the
            community can thrive.
          </p>
          <a href="#" className="btn btn--accent">
            Explore our GitHub
          </a>
        </div>
      </section>

      <section className="section" id="solution-options">
        <div className="container section__content">
          <h2>Solution Options</h2>
          <div className="card-grid">
            {solutionOptions.map((solution) => (
              <article key={solution.label} className="card">
                <h3>{solution.label}</h3>
                <p>{solution.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="happy-customers">
        <div className="container section__content">
          <h2>Happy Customers</h2>
          <div className="logo-grid">
            {customers.map((customer) => (
              <div key={customer} className="logo-tile">
                {customer}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container section__content">
          <h2>Frequently Asked Questions</h2>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq__item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="knowledge">
        <div className="container section__content">
          <h2>Committed to share knowledge</h2>
          <div className="card-grid">
            {knowledge.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <a href="#" className="card__cta">
                  Read more →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="press">
        <div className="container section__content">
          <h2>Print and Press</h2>
          <div className="press-grid">
            {press.map((item) => (
              <article key={item.outlet} className="press-card">
                <h3>{item.outlet}</h3>
                <p>{item.headline}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--subscribe" id="contact">
        <div className="container section__content">
          <h2>Stay Updated</h2>
          <p className="section__lead">
            Subscribe to DevOps insights, product releases, and upcoming CloudLab events.
          </p>
          <form className="subscribe-form">
            <input type="email" name="email" placeholder="Enter your email" required />
            <button type="submit" className="btn btn--primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Home

