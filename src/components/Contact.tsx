import React from 'react';
import { Mail, Github, Twitter, Linkedin } from 'lucide-react';
export function Contact() {
  return <section id="contact" className="py-24 px-4 md:px-8 lg:px-12 bg-black dark:bg-white text-white dark:text-black min-h-[80vh] flex flex-col justify-between">
      <div className="max-w-[1920px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-8">
              LET'S <br />
              <span className="text-electric-blue">BUILD</span>
            </h2>
            <p className="font-mono text-xl md:text-2xl max-w-lg mb-12 text-gray-400 dark:text-gray-600">
              Available for freelance projects and technical consulting. If you
              have a project that needs raw power and precision, get in touch.
            </p>

            <a href="mailto:sakithnimpruamendis@gmail.com" className="inline-block bg-electric-blue text-white px-8 py-4 md:px-12 md:py-6 font-space text-2xl md:text-4xl font-bold uppercase hover:bg-white dark:hover:bg-black hover:text-black dark:hover:text-white transition-colors duration-0">
              sakithnimpruamendis@gmail.com
            </a>
          </div>

          <div className="flex flex-col justify-end items-start lg:items-end">
            <div className="grid grid-cols-1 gap-4 w-full max-w-md">
              {[{
              name: 'GitHub',
              icon: Github,
              href: '#'
            }, {
              name: 'Twitter',
              icon: Twitter,
              href: '#'
            }, {
              name: 'LinkedIn',
              icon: Linkedin,
              href: '#'
            }].map(social => <a key={social.name} href={social.href} className="flex items-center justify-between border border-gray-800 dark:border-gray-300 p-6 hover:bg-electric-blue hover:border-electric-blue hover:text-white transition-colors duration-0 group">
                  <span className="font-space text-xl font-bold uppercase">
                    {social.name}
                  </span>
                  <social.icon className="group-hover:rotate-12 transition-transform duration-0" />
                </a>)}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-gray-800 dark:border-gray-300 mt-24 pt-8 flex flex-col md:flex-row justify-between items-center font-mono text-sm text-gray-500 dark:text-gray-600">
        <p>© {new Date().getFullYear()} DEV.PORTFOLIO</p>
        <p className="uppercase mt-2 md:mt-0">
          Designed & Built with Brutal Precision
        </p>
      </div>
    </section>;
}