import homepageBackground from "../assets/optimized/images/29.webp";
// import FeedAChildStory from "../sections/FeedAChildStory";
import Hero from "../sections/Hero";
import OurProgrammes from "../sections/OurProgrammes";
import OurImpact from "../sections/OurImpact";
import WhoWeAre from "../sections/WhoWeAre";
import PartnershipSection from "../sections/PartnershipSection";

const Home = () => {
  return (
    <>
        <main className="homepage relative isolate min-h-screen">
            <div
                aria-hidden="true"
                className="homepage-background"
                style={{ backgroundImage: `url("${homepageBackground}")` }}
            />
            <Hero />
            {/* <FeedAChildStory /> */}
            <WhoWeAre />
            {/* <section
                aria-labelledby="approach-heading"
                className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
            >
                <div className="mx-auto max-w-6xl">
                    <h2
                        id="approach-heading"
                        className="text-center text-2xl font-bold text-primary-blue sm:text-3xl lg:text-4xl"
                    >
                        How We Turn Surplus into Support
                    </h2>
                    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {[
                            ["01", "Identify Food Surplus", "Connect with food manufacturers, businesses, distributors and agricultural producers."],
                            ["02", "Coordinate Donations", "Identify safe, suitable food and arrange collection or delivery with partners."],
                            ["03", "Reach Communities", "Redirect donations to underserved children, rural schools and community partners."],
                            ["04", "Create Lasting Impact", "Improve access to meals while reducing avoidable food waste."],
                        ].map(([number, title, text]) => (
                            <article key={number} className="rounded-2xl border border-slate-200 bg-white p-6">
                                <span className="text-sm font-bold tracking-[0.18em] text-primary-green">{number}</span>
                                <h3 className="mt-3 text-lg font-bold text-primary-blue">{title}</h3>
                                <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section> */}
            
            <OurProgrammes />
            <OurImpact />
            <PartnershipSection />
            
        </main>
    </>
  );
};

export default Home;