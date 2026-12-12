import { publicUrl } from '@/utils/publicUrl';

const benefits = [
  'Faster Operations',
  'Less Manual Work',
  'Better Data Visibility',
  'Fewer Errors',
  'Faster Decisions',
];

const beliefs = [
  {
    title: 'Understand First',
    description: 'Kami memulai dengan memahami bisnis, proses, dan tantangan Anda sebelum menentukan solusi yang tepat.',
  },
  {
    title: 'Build with Purpose',
    description: 'Setiap sistem yang kami bangun dirancang untuk menyelesaikan masalah nyata dan memberikan nilai yang dapat dirasakan oleh bisnis.',
  },
  {
    title: 'Grow Together',
    description: 'Teknologi harus berkembang bersama bisnis. Kami hadir bukan hanya saat proses pengembangan, tetapi juga untuk mendukung Anda dalam jangka panjang.',
  },
];

export function OurPurpose() {
  return (
    <section aria-labelledby="purpose-title" className="bg-white px-6 pt-7 pb-16 text-black sm:px-8 sm:pb-20 xl:px-[77px]">
      <div className="relative">
        <h1
          className="font-display text-[44px] leading-none font-medium tracking-[-0.035em] text-transparent [-webkit-text-stroke:1px_#ffe19a] sm:text-[clamp(44px,4.5vw,86px)]"
          id="purpose-title"
        >
          Our Purpose
        </h1>
        <p className="relative -mt-2 ml-5 font-display text-[17px] leading-tight font-semibold text-primary sm:text-[clamp(17px,1.8vw,30px)]">
          For your business
        </p>
      </div>

      <ul aria-label="Manfaat untuk bisnis Anda" className="mt-7 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 font-display text-[15px] leading-snug font-bold sm:text-[clamp(15px,1.45vw,28px)]">
        {benefits.map((benefit, index) => (
          <li className="flex items-center gap-1.5" key={benefit}>
            {index > 0 && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
            {benefit}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid items-start gap-7 sm:grid-cols-[1.1fr_1fr] sm:gap-[4%] lg:mt-16">
        <article className="relative isolate aspect-[326/190] overflow-hidden rounded-[16px] bg-black sm:rounded-[20px]">
          <img
            alt="Tim ByteBox Labs berdiskusi tentang proses dan solusi bisnis"
            className="absolute inset-0 h-full w-full object-cover"
            src={publicUrl('/images/brainstorming.jfif')}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/65" />
          <div className="relative p-4 pt-7 text-white sm:p-[4.5%] sm:pt-[9%]">
            <h2 className="max-w-[90%] font-display text-[20px] leading-[1.3] font-bold sm:text-[clamp(17px,2.1vw,40px)]">
              We Build Technology That<br /> Moves Business Forward
            </h2>
            <p className="mt-4 text-[14px] leading-[1.3] text-white/90 sm:text-[clamp(11px,1.2vw,22px)]">
              Kami menggabungkan business understanding, technology, dan craftsmanship untuk menciptakan sistem yang bukan hanya berjalan tetapi juga membantu bisnis bekerja lebih efisien, terintegrasi, dan terukur.
            </p>
          </div>
        </article>

        <div className="sm:pt-2">
          <h2 className="font-display text-[22px] leading-tight font-semibold text-primary sm:text-[clamp(17px,2.1vw,38px)]">
            What We Believe
          </h2>
          <ol className="mt-5 space-y-6 sm:space-y-[clamp(24px,3vw,48px)]">
            {beliefs.map((belief, index) => (
              <li key={belief.title}>
                <h3 className="text-[16px] leading-snug font-medium text-orange sm:text-[clamp(13px,1.5vw,26px)]">
                  {String(index + 1).padStart(2, '0')} — {belief.title}
                </h3>
                <p className="mt-2 max-w-[95%] text-[15px] leading-[1.3] text-[#222] sm:text-[clamp(11px,1.25vw,22px)]">
                  {belief.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
