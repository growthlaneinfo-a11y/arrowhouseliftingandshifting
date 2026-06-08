import React from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';

const founderHighlights = [
  {
    icon: GraduationCap,
    title: 'Civil Engineering Expertise',
    text: "A technical foundation in civil engineering, strengthened by a Master's degree from the University of Southern Queensland, Australia.",
  },
  {
    icon: Building2,
    title: 'Structural Lifting Specialist',
    text: 'Hands-on experience managing house lifting, building shifting, and structural elevation work across residential and commercial projects.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety-Led Execution',
    text: 'Every project begins with assessment, planning, and controlled lifting methods designed to protect the structure.',
  },
];

const trustPoints = [
  'Advanced house lifting technology',
  'Structural assessment before every project',
  'Experienced and skilled workforce',
  'Timely project completion',
  'Customer-focused solutions',
  'Safe, cost-effective execution',
];

const campaignLines = [
  "We Don't Just Lift Houses - We Lift Your Future.",
  'Raise Your Home, Not Your Worries.',
  'Saving Homes, Preserving Memories.',
  'Engineering Excellence in Every Lift.',
  'Lift Today. Protect Forever.',
];

const Blog = () => {
  return (
    <main className="min-h-screen pt-28 pb-20 bg-white overflow-hidden">
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(234,88,12,0.12),transparent_32%),linear-gradient(135deg,#fff7ed_0%,#ffffff_45%,#eef7fb_100%)]"></div>

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center min-h-[calc(100vh-7rem)] py-10">
            <article className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
                <Award className="h-4 w-4" />
                Founder Story
              </div>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-gray-950">
                Ashok Kumar
                <span className="block text-luxury">Founder of Arrow House Lifting</span>
              </h1>

              <p className="mt-6 text-xl font-semibold text-gray-800">
                Raising Homes. Preserving Memories. Building Trust.
              </p>

              <p className="mt-5 text-lg leading-8 text-gray-600 max-w-3xl">
                Arrow House Lifting & Shifting Services was built on a clear idea:
                valuable homes deserve protection, not unnecessary demolition. Led by
                Ashok Kumar, the company delivers engineered lifting and shifting
                solutions that help families preserve their property while preparing it
                for safer, stronger, and higher ground.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-gray-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-gray-900/20">
                  Civil Engineer
                </span>
                <span className="rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/25">
                  Structural Lifting Specialist
                </span>
                <span className="rounded-full bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-700/20">
                  5+ Years Experience
                </span>
              </div>
            </article>

            <div className="relative flex justify-center lg:justify-end animate-fade-in">
              <div className="absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-orange-500/15 blur-3xl"></div>
              <div className="relative rounded-full p-3 bg-gradient-to-br from-white via-orange-100 to-sky-100 shadow-[0_35px_90px_rgba(15,23,42,0.28)]">
                <div className="relative h-[310px] w-[310px] sm:h-[430px] sm:w-[430px] overflow-hidden rounded-full bg-gradient-to-br from-orange-500 via-white to-sky-700 p-[7px] shadow-2xl">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-br from-white via-orange-50 to-sky-100 p-2 shadow-inner">
                    <img
                      src="/images/ashok-kumar-founder-cutout.png"
                      alt="Ashok Kumar, Founder of Arrow House Lifting & Shifting Services"
                      className="absolute inset-x-1/2 bottom-[-8%] h-[110%] w-[110%] -translate-x-1/2 object-contain drop-shadow-[0_24px_28px_rgba(15,23,42,0.35)]"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-4 left-1/2 w-[72%] -translate-x-1/2 rounded-full bg-gray-950/25 blur-2xl h-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-6">
            {founderHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-lg shadow-gray-900/5">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-950">{item.title}</h2>
                  <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-950 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-orange-200">
                <Target className="h-4 w-4" />
                Mission & Vision
              </div>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold">
                Built for homes that deserve a second chance.
              </h2>
              <p className="mt-5 text-lg leading-8 text-gray-300">
                Our mission is to provide reliable, safe, and cost-effective
                lifting and shifting services while preserving the structural
                integrity and value of every property we handle.
              </p>
              <p className="mt-4 text-lg leading-8 text-gray-300">
                Our vision is to become one of India's most trusted names in
                structural lifting through innovation, quality workmanship, and
                customer satisfaction.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-orange-400" />
                  <span className="font-medium text-gray-100">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-sky-50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
              <Users className="h-4 w-4" />
              Company Promise
            </div>
            <h2 className="mt-5 text-3xl sm:text-5xl font-bold text-gray-950">
              Lifting Structures, Building Trust.
            </h2>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              From the first inspection to the final handover, Arrow focuses on
              precision, safety, and honest communication. The result is a smarter
              alternative to demolition and a stronger future for every home.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-5 gap-4">
            {campaignLines.map((line) => (
              <div key={line} className="rounded-2xl bg-white p-5 text-center text-sm font-bold leading-6 text-gray-900 shadow-lg shadow-orange-900/5">
                "{line}"
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-orange-600/25 transition-all hover:-translate-y-0.5 hover:bg-orange-700"
            >
              Plan Your House Lifting Project
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;
