import { Image as ImageIcon } from 'lucide-react';
import { publicUrl } from '@/utils/publicUrl';

export interface TeamMember {
  role: string;
  image?: string;
}

export function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <figure className="m-0 w-full min-w-0">
      <div className="relative aspect-[15/17] w-full overflow-hidden rounded-[clamp(12px,2.5vw,24px)] bg-[#d9d9d9]">
        {member.image ? (
          <img
            alt={member.role}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            src={publicUrl(member.image)}
          />
        ) : (
          <ImageIcon
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 h-[clamp(24px,4vw,48px)] w-[clamp(24px,4vw,48px)] -translate-x-1/2 -translate-y-1/2 text-[#ababab]"
            strokeWidth={1.4}
          />
        )}
      </div>
      <figcaption className="mt-4 text-center text-[clamp(10px,1.1vw,18px)] leading-snug font-semibold text-black">
        {member.role}
      </figcaption>
    </figure>
  );
}
