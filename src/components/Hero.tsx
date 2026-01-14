import React from 'react';
import { ArrowDownRight } from 'lucide-react';
export function Hero() {
  return <section className="min-h-screen pt-32 pb-16 px-4 md:px-8 lg:px-12 flex flex-col justify-between relative overflow-hidden border-b-2 border-black dark:border-white">
      {/* Background Grid Lines - Decorative */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gray-200 dark:bg-gray-800 -z-10 hidden md:block"></div>
      <div className="absolute top-0 left-2/4 w-px h-full bg-gray-200 dark:bg-gray-800 -z-10 hidden md:block"></div>
      <div className="absolute top-0 left-3/4 w-px h-full bg-gray-200 dark:bg-gray-800 -z-10 hidden md:block"></div>

      <div className="max-w-[1920px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 h-full">
        {/* Main Headline Area */}
        <div className="md:col-span-8 flex flex-col justify-center z-10">
          <div className="font-mono text-sm uppercase tracking-widest mb-4 text-electric-blue">
            SAKITH NIMPURA MENDIS
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-tighter mb-8">
            FULL STACK <br />
            <span className="text-electric-blue">DEVELOPER</span> <br />
            AT MITRAI
          </h1>

          <div className="max-w-xl bg-white dark:bg-dark-bg border-2 border-black dark:border-white p-6 md:p-8 relative">
            <div className="absolute -top-2 -right-2 w-full h-full bg-electric-blue -z-10 border-2 border-black dark:border-white"></div>
            <p className="font-mono text-lg md:text-xl leading-relaxed">
              Full Stack Developer with experience in web, mobile, backend
              systems, and test automation. Building robust applications with
              modern technologies and clean architecture.
            </p>
          </div>
        </div>

        {/* Profile Image & Info Column */}
        <div className="md:col-span-4 flex flex-col justify-end md:justify-between items-start md:items-end mt-12 md:mt-0">
          <div className="hidden md:block relative">
            <div className="w-64 h-64 border-4 border-black dark:border-white relative">
              <div className="absolute -top-2 -right-2 w-full h-full bg-electric-blue -z-10 border-4 border-black dark:border-white"></div>
              <img src="/Sakith.jpg" alt="Sakith Nimpura Mendis" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-electric-blue"></span>
              <span className="font-mono text-sm uppercase">
                Available for work
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-black dark:bg-white"></span>
              <span className="font-mono text-sm uppercase">
                Full Stack Developer
              </span>
            </div>

            <a href="#work" className="group flex items-center space-x-2 mt-8">
              <span className="font-space text-xl font-bold underline decoration-2 underline-offset-4 group-hover:text-electric-blue transition-colors duration-0">
                SCROLL DOWN
              </span>
              <ArrowDownRight className="group-hover:text-electric-blue transition-colors duration-0" />
            </a>
          </div>
        </div>
      </div>

      {/* Large decorative text outline */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-10 select-none">
        <span className="text-[20vw] font-black leading-none text-outline dark:text-outline-white whitespace-nowrap">
          CREATE BUILD SHIP
        </span>
      </div>
    </section>;
}