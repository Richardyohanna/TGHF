import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const About = () => (
  <main>
    <section
      id="about-overview"
      aria-labelledby="about-heading"
      className="scroll-mt-16 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <Reveal>
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-green">
            About TGHF
          </p>
          <h1
            id="about-heading"
            className="mt-3 text-3xl font-bold leading-tight text-primary-blue sm:text-4xl lg:text-5xl"
          >
            Listening to communities. Bringing people together.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            The George Hopenest Foundation works with farmers, food businesses,
            community organisations and other partners to improve children&apos;s
            access to nutritious food, support their education and create
            practical skills opportunities for women and girls.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Our work begins by listening to communities and understanding their
            needs. We then connect people and organisations who can help, and
            coordinate their contributions so support can reach the communities
            it is intended for.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/programmes"
              className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
            >
              Explore Our Programmes
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
            <Link
              to="/impact"
              className="inline-flex min-h-11 items-center rounded-lg border border-primary-blue px-5 py-3 text-sm font-semibold text-primary-blue transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
            >
              See Our Impact
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  </main>
);

export default About;