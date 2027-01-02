'use client';

import React from "react";


const Hero = () => {
  
  return (
    <div className="p-4 mt-32 md:mt-24 text-white grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-4">

      <div className="flex flex-col items-start md:items-start">
        <h1 className="text-6xl md:text-9xl font-thin mb-8">
          RAQUEL DE<br />BIASE
        </h1>
        <h2 className="text-4xl mb-8 font-thin">
          Software Developer
        </h2>
      </div>

      <div className="flex flex-col justify-end mb-16 md:my-0 md:items-end">
        <ul className="font-thin text-xl md:text-2xl italic text-start">
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>React</li>
          <li>Next.js</li>
          <li>Vue</li>
          <li>Angular</li>
          <li>SQL</li>
        </ul>
      </div>

      <div className="hidden md:block"></div>

      <div className="flex flex-col items-end text-end md:items-end md:text-end">
        <p className={`text-2xl md:text-3xl my-8 font-thin relative overflow-hidden`}>
         I build web applications, API integrations and reporting tools. I have worked in technology since 2022, and my earlier career in museology taught me to organise complex information and make it clear to the people who use it.
        </p>
      </div>
    </div>
  );
};

export default Hero;
