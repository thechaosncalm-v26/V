import React from 'react';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Twitter', icon: <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.22-1.95-.55v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.94.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.5 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"></path></svg> },
    { name: 'Instagram', icon: <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.802c-3.141 0-3.505.012-4.73.068-2.693.124-3.878 1.318-4.003 4.003-.056 1.225-.067 1.585-.067 4.73s.011 3.505.067 4.73c.125 2.686 1.31 3.878 4.003 4.003 1.225.056 1.585.067 4.73.067s3.505-.011 4.73-.067c2.686-.125 3.878-1.31 4.003-4.003.056-1.225.067-1.585.067-4.73s-.011-3.505-.067-4.73c-.125-2.686-1.31-3.878-4.003-4.003-1.225-.056-1.585-.067-4.73-.067zm0 3.611a4.102 4.102 0 100 8.204 4.102 4.102 0 000-8.204zm0 6.379a2.277 2.277 0 110-4.554 2.277 2.277 0 010 4.554zm5.705-6.38a.96.96 0 100 1.92.96.96 0 000-1.92z"></path></svg> },
    { name: 'Facebook', icon: <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.128 22 16.991 22 12z"></path></svg> },
  ];

  const footerLinks = {
    'Company': ['About', 'Jobs', 'For the Record'],
    'Communities': ['For Artists', 'Developers', 'Advertising'],
    'Useful links': ['Support', 'Web Player', 'Free Mobile App'],
  }

  return (
    <footer className="bg-brand-elevated border-t border-gray-200">
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <a href="#" className="text-2xl font-bold text-brand-light flex items-center mb-4">
              <svg className="w-8 h-8 mr-2 text-brand-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35zM7.5 5C5.52 5 4 6.52 4 8.5c0 2.72 2.67 5.21 7 8.79l1 0.92 1-0.92c4.33-3.58 7-6.07 7-8.79C20 6.52 18.48 5 16.5 5c-1.45 0-2.8.76-3.61 2.05L12 8.5l-0.89-1.45C10.3 5.76 8.95 5 7.5 5z"/><path d="M15 8a1 1 0 00-1-1h-.5a2.5 2.5 0 00-2.5 2.5V12a1 1 0 001 1h1a1 1 0 001-1V9.5A.5.5 0 0115.5 9H16a1 1 0 001-1z"/></svg>
              Dil-e-Nadaan
            </a>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">{title}</h3>
              <ul className="mt-4 space-y-4">
                {links.map(link => (
                  <li key={link}><a href="#" className="text-base text-brand-accent hover:text-brand-light transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex justify-center space-x-6 md:order-2">
            {socialLinks.map(social => (
                <a key={social.name} href="#" className="text-brand-accent hover:text-brand-light transition-colors">
                    <span className="sr-only">{social.name}</span>
                    {social.icon}
                </a>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-brand-accent md:mt-0 md:order-1">
            &copy; {new Date().getFullYear()} Dil-e-Nadaan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;