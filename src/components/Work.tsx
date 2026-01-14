import React from 'react';
import { ArrowUpRight } from 'lucide-react';
const projects = [{
  id: '01',
  title: 'FINTECH DASHBOARD',
  category: 'React / TypeScript',
  description: 'High-frequency trading platform with real-time data visualization.',
  year: '2024'
}, {
  id: '02',
  title: 'E-COMMERCE ENGINE',
  category: 'Next.js / Stripe',
  description: 'Headless commerce solution processing $2M+ monthly volume.',
  year: '2023'
}, {
  id: '03',
  title: 'AI CONTENT STUDIO',
  category: 'OpenAI / Python',
  description: 'Generative AI workspace for enterprise marketing teams.',
  year: '2023'
}, {
  id: '04',
  title: 'CRYPTO WALLET',
  category: 'Web3 / Solidity',
  description: 'Non-custodial wallet interface with multi-chain support.',
  year: '2022'
}];
export function Work() {
  return <section id="work" className="py-24 px-4 md:px-8 lg:px-12 border-b-2 border-black dark:border-white bg-white dark:bg-dark-bg">
      <div className="max-w-[1920px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 border-b-2 border-black dark:border-white pb-8">
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">
            SELECTED <br />
            <span className="text-outline-blue dark:text-outline-blue text-black dark:text-white">
              WORK
            </span>
          </h2>
          <div className="mt-8 md:mt-0 font-mono text-xl">(2022 — 2024)</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t-2 border-l-2 border-black dark:border-white">
          {projects.map((project, index) => <article key={project.id} className="group relative border-r-2 border-b-2 border-black dark:border-white p-8 md:p-12 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors duration-0 min-h-[400px] flex flex-col justify-between">
              <div className="flex justify-between items-start mb-12">
                <span className="font-mono text-sm border border-black dark:border-white group-hover:border-white dark:group-hover:border-black px-2 py-1">
                  {project.id}
                </span>
                <span className="font-mono text-sm uppercase tracking-widest text-electric-blue group-hover:text-electric-blue">
                  {project.year}
                </span>
              </div>

              <div>
                <h3 className="text-4xl md:text-5xl font-bold mb-4 group-hover:text-electric-blue transition-colors duration-0">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.category.split(' / ').map(tag => <span key={tag} className="font-mono text-xs uppercase bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-2 py-1 group-hover:bg-white dark:group-hover:bg-black group-hover:text-black dark:group-hover:text-white">
                      {tag}
                    </span>)}
                </div>
                <p className="font-mono text-sm md:text-base max-w-md opacity-80 group-hover:opacity-100">
                  {project.description}
                </p>
              </div>

              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-0">
                <ArrowUpRight size={48} className="text-electric-blue" />
              </div>
            </article>)}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="inline-block border-2 border-black dark:border-white px-12 py-4 font-space text-xl font-bold uppercase hover:bg-electric-blue hover:text-white hover:border-electric-blue transition-colors duration-0">
            View All Projects
          </a>
        </div>
      </div>
    </section>;
}