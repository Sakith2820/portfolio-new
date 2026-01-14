import React from 'react';
export function About() {
  const skills = ['React', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'Java', '.NET', 'Spring Boot', 'Swift (iOS)', 'Kotlin (Android)', 'PostgreSQL', 'MySQL', 'GraphQL', 'REST APIs', 'Playwright', 'Katalon', 'Mobile Automation'];
  return <section id="about" className="py-24 px-4 md:px-8 lg:px-12 border-b-2 border-black dark:border-white bg-off-white dark:bg-dark-surface">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        <div className="lg:col-span-5">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-none">
            TECHNICAL <br />
            <span className="text-electric-blue">EXPERTISE</span>
          </h2>
          <div className="w-24 h-4 bg-black dark:bg-white mb-8"></div>

          <div className="md:hidden mb-8 relative w-48">
            <div className="border-4 border-black dark:border-white relative">
              <div className="absolute -top-2 -left-2 w-full h-full bg-electric-blue -z-10 border-4 border-black dark:border-white"></div>
              <img src="/Sakith.jpg" alt="Sakith Nimpura Mendis" className="w-full h-full object-cover aspect-square" />
            </div>
          </div>

          <p className="font-mono text-lg leading-relaxed mb-8">
            Full Stack Developer at Mitrai with comprehensive experience across
            web, mobile, and backend development. Specialized in building
            scalable applications with modern frameworks and robust testing
            practices.
          </p>
          <p className="font-mono text-lg leading-relaxed">
            My expertise spans frontend development with React, backend systems
            with Java and .NET, mobile applications for iOS and Android, and
            comprehensive test automation using Playwright and Katalon.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {skills.map((skill, index) => <div key={skill} className="border-2 border-black dark:border-white p-4 hover:bg-electric-blue hover:text-white hover:border-electric-blue transition-colors duration-0 flex items-center justify-center text-center aspect-[3/2]">
                <span className="font-space font-bold text-lg uppercase">
                  {skill}
                </span>
              </div>)}
          </div>

          <div className="mt-12 border-2 border-black dark:border-white p-8 bg-black dark:bg-white text-white dark:text-black relative">
            <div className="absolute -top-2 -left-2 w-full h-full border-2 border-black dark:border-white bg-transparent pointer-events-none"></div>
            <h3 className="font-space text-2xl font-bold mb-4 text-electric-blue">
              CURRENT FOCUS @ MITRAI
            </h3>
            <ul className="font-mono space-y-2">
              <li className="flex justify-between border-b border-gray-800 dark:border-gray-300 pb-2">
                <span>Frontend</span>
                <span className="text-gray-400 dark:text-gray-600">
                  React / Tailwind / Bootstrap
                </span>
              </li>
              <li className="flex justify-between border-b border-gray-800 dark:border-gray-300 pb-2">
                <span>Backend</span>
                <span className="text-gray-400 dark:text-gray-600">
                  Java / .NET / Spring Boot / APIs
                </span>
              </li>
              <li className="flex justify-between border-b border-gray-800 dark:border-gray-300 pb-2">
                <span>Mobile</span>
                <span className="text-gray-400 dark:text-gray-600">
                  Swift (iOS) / Kotlin (Android)
                </span>
              </li>
              <li className="flex justify-between border-b border-gray-800 dark:border-gray-300 pb-2">
                <span>QA & Testing</span>
                <span className="text-gray-400 dark:text-gray-600">
                  Playwright / Katalon / Automation
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>;
}