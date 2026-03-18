import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Flash Sports Academy',
  description:
    'Meet the team behind Flash Sports Academy. Our experienced coaches are dedicated to developing players of all levels.',
};

interface CoachInfo {
  name: string;
  role: string;
  description: string;
}

const coaches: CoachInfo[] = [
  {
    name: 'Shrawan Karki',
    role: 'Director / Head Coach',
    description:
      'Leading Flash Sports Academy with a vision to develop world-class players. Shrawan brings years of experience in coaching and sports management to guide the academy towards excellence.',
  },
  {
    name: 'Ram Sir',
    role: 'Coach',
    description:
      'A dedicated coach focused on building strong fundamentals and tactical awareness in every player.',
  },
  {
    name: 'Ranjit Sir',
    role: 'Coach',
    description:
      'Passionate about player development, Ranjit specializes in refining technique and competitive match play.',
  },
  {
    name: 'Abhi Sir',
    role: 'Coach',
    description:
      'Bringing energy and expertise to every session, Abhi focuses on fitness, agility, and on-court strategy.',
  },
];

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#0a1f14] via-[#1a472a] to-[#0a1f14] text-white">
      {/* Hero Banner */}
      <div className="relative py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#CCFF00]/5 via-transparent to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <span className="inline-block px-4 py-1.5 bg-[#CCFF00]/10 border border-[#CCFF00]/20 rounded-full text-[#CCFF00] text-xs font-semibold tracking-widest uppercase mb-6">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Meet the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#9dcc00]">
              Team
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Our experienced coaching staff is committed to nurturing talent, building
            discipline, and helping every player reach their full potential.
          </p>
        </div>
      </div>

      {/* Coaches Grid */}
      <div className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {coaches.map((coach) => (
            <div
              key={coach.name}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-[#CCFF00]/30 transition-all duration-300"
            >
              {/* Avatar placeholder */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#CCFF00] to-[#9dcc00] flex items-center justify-center mb-6 shadow-lg shadow-[#CCFF00]/10 group-hover:shadow-[#CCFF00]/25 transition-shadow duration-300">
                <span className="text-[#1a472a] font-black text-2xl">
                  {coach.name.charAt(0)}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{coach.name}</h3>
              <p className="text-[#CCFF00] text-sm font-semibold mb-4">{coach.role}</p>
              <p className="text-white/60 text-sm leading-relaxed">{coach.description}</p>

              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
                <div className="absolute top-0 right-0 w-24 h-0.5 bg-gradient-to-l from-[#CCFF00]/30 to-transparent origin-right rotate-[-45deg] translate-x-4 -translate-y-2 group-hover:from-[#CCFF00]/60 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Academy Info */}
        <div className="mt-20 max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Flash Sports Academy
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">
            With courts at Baluwatar (2 clay, 1 mini) and Budhanilkantha (4 clay), Flash
            Sports Academy provides top-tier facilities for players of all ages and skill
            levels. Whether you&apos;re a beginner picking up a racket for the first time or
            an advanced player training for competition, our coaches and courts are here for
            you.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-center">
              <p className="text-[#CCFF00] text-2xl font-bold">2</p>
              <p className="text-white/50 text-sm">Locations</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-center">
              <p className="text-[#CCFF00] text-2xl font-bold">7</p>
              <p className="text-white/50 text-sm">Courts</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-center">
              <p className="text-[#CCFF00] text-2xl font-bold">4</p>
              <p className="text-white/50 text-sm">Expert Coaches</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
