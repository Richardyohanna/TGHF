import { Building2,  Handshake } from "lucide-react";
import { useInvolvementModal } from "../components/involvementModalContext";

const GetInvolved = () => {
  const { openModal } = useInvolvementModal();

  return (
    <main className="bg-white">


      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary-blue"><Handshake /></span>
            <h2 className="mt-5 text-2xl font-bold text-primary-blue">Partner With Us</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Invite organisations, businesses, individuals, farmers, logistics providers, and community stakeholders to collaborate across food rescue, education, transport, and women's development.</p>
            <button type="button" onClick={() => openModal("partner")} className="mt-6 min-h-12 rounded-lg bg-primary-blue px-5 py-3 font-semibold text-white hover:bg-primary-green">Become a Partner</button>
          </article>
          <article className="rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary-blue"><Building2 /></span>
            <h2 className="mt-5 text-2xl font-bold text-primary-blue">Sponsor a Programme</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Individuals, organisations, companies, and grantmakers can provide one-time or ongoing support for a specific Foundation programme.</p>
            <button type="button" onClick={() => openModal("sponsor")} className="mt-6 min-h-12 rounded-lg bg-primary-blue px-5 py-3 font-semibold text-white hover:bg-primary-green">Sponsor a Programme</button>
          </article>
        </div>
      </section>

      <section className="bg-[#F3F8FC] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          {/* <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary-blue shadow-sm"><Heart /></span> */}
          <h2 className="mt-5 text-2xl font-bold text-primary-blue sm:text-3xl">Make a Donation</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">Give financially or offer suitable physical resources to support the Foundation's programmes.</p>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-primary-blue">Donate Money</h3><p className="mt-3 text-slate-600">Choose an amount and programme designation for a secure financial donation.</p><button type="button" onClick={() => openModal("donation")} className="mt-5 min-h-12 rounded-lg bg-primary-blue px-5 py-3 font-semibold text-white hover:bg-primary-green">Donate Money</button></article>
            <article className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-xl font-bold text-primary-blue">Donate Food or Resources</h3><p className="mt-3 text-slate-600">Offer fresh produce, educational goods, or other suitable resources for review.</p><button type="button" onClick={() => openModal("donation", { resourceMode: true })} className="mt-5 min-h-12 rounded-lg border border-primary-blue px-5 py-3 font-semibold text-primary-blue hover:bg-primary-blue hover:text-white">Offer Resources</button></article>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GetInvolved;
