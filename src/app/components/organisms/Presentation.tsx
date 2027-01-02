import Image from 'next/image';

const Presentation = () => (
  <div
    className="flex h-svh overflow-x-auto overflow-y-hidden bg-paper"
    role="region"
    aria-label="Museums and information timeline"
    tabIndex={0}
  >
    <Image
      src="/timeline.png"
      alt="Ink drawing of a timeline that links museums to the collecting, organising and managing of information, from 1471 to today"
      width={3840}
      height={1805}
      sizes="(min-width: 1024px) 100vw, 213vh"
      className="h-full w-auto max-w-none lg:w-full lg:object-contain"
    />
  </div>
);

export default Presentation;
