import { Link } from "react-router-dom";

type PagePlaceholderProps = {
  title: string;
};

const PagePlaceholder = ({ title }: PagePlaceholderProps) => (
  <main className="flex min-h-[65vh] items-center px-5 py-16 sm:px-8 lg:px-12">
    <div className="mx-auto w-full max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary-green">
        Page in preparation
      </p>
      <h1 className="mt-4 text-3xl font-bold text-primary-blue sm:text-4xl">
        {title}
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
        We&apos;re preparing this page. Please visit the homepage for current
        information about The George Hopenest Foundation.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center justify-center rounded-md bg-primary-blue px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
      >
        Return to Home
      </Link>
    </div>
  </main>
);

export default PagePlaceholder;
