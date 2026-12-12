import { TeamMemberCard, type TeamMember } from '@/components/sections/OurTeam/TeamMemberCard';

const teamMembers: TeamMember[] = [
  { role: 'Founder & CEO' },
  { role: 'Founder & CTO' },
  { role: 'Founder & COO' },
];

export function OurTeam() {
  return (
    <section
      aria-labelledby="team-title"
      className="bg-white px-6 pt-7 pb-14 sm:px-8 sm:pb-20 xl:px-[77px]"
      id="our-team"
    >
      <div>
        <h2
          className="font-display text-[44px] leading-none font-medium tracking-[-0.035em] text-transparent [-webkit-text-stroke:1px_#ffe19a] sm:text-[clamp(44px,4.5vw,86px)]"
          id="team-title"
        >
          The Team
        </h2>
        <p className="relative -mt-2 ml-5 font-display text-[17px] leading-tight font-semibold text-primary sm:text-[clamp(17px,1.8vw,30px)]">
          Meet the people behind ByteBox
        </p>
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-[1100px] grid-cols-3 items-start gap-[clamp(12px,2.8vw,40px)] sm:w-[74%] lg:mt-16">
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.role} member={member} />
        ))}
      </div>
    </section>
  );
}
