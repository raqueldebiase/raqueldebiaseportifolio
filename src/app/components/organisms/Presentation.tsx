import Image from 'next/image';
import GlassPanel from '../molecules/GlassPanel';

const Presentation = () => (
  <div className="library relative h-svh overflow-hidden bg-primary">
    <Image
      src="/library.jpg"
      alt="People reading in a library, photographed by Charles Nègre in 1858–59"
      fill
      sizes="(min-width: 768px) 100vw, 220vw"
      className="object-cover object-[50%_80%]"
    />
    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
    <GlassPanel side="left" />
    <GlassPanel side="right" />
    <p className="absolute bottom-6 left-4 md:left-12 pr-4 text-white text-sm md:text-lg">
      Inspired by the library in <em>The Time Machine</em> (2002)
    </p>
  </div>
);

export default Presentation;
