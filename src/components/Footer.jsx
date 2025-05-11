import React from 'react';
import {
  FaFacebookSquare,
  FaInstagram,
  FaTwitterSquare,
  FaGithubSquare,
  FaDribbbleSquare,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0c0c0c] text-gray-300 py-12 px-4">
      <div className="max-w-[1240px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div>
          <h1 className="text-3xl font-bold text-white">HowItWasBuilt<span className="text-[#00df9a]">.com</span></h1>
          <p className="py-4 text-sm leading-relaxed">
            Discover how real-world apps and projects are built—from idea to deployment.
          </p>
          <div className="flex gap-4 mt-6 text-white">
            <FaGithubSquare size={24} className="hover:text-[#00df9a] cursor-pointer" />
            <FaTwitterSquare size={24} className="hover:text-[#00df9a] cursor-pointer" />
            <FaDribbbleSquare size={24} className="hover:text-[#00df9a] cursor-pointer" />
            <FaFacebookSquare size={24} className="hover:text-[#00df9a] cursor-pointer" />
            <FaInstagram size={24} className="hover:text-[#00df9a] cursor-pointer" />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-2 flex flex-wrap justify-between mt-8 md:mt-0 text-sm">
          <div>
            <h6 className="font-semibold text-gray-400">Explore</h6>
            <ul className="mt-2 space-y-2">
              <li className="hover:text-[#00df9a] cursor-pointer">Projects</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Interviews</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Tech Stack</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Case Studies</li>
            </ul>
          </div>
          <div>
            <h6 className="font-semibold text-gray-400">Resources</h6>
            <ul className="mt-2 space-y-2">
              <li className="hover:text-[#00df9a] cursor-pointer">Blog</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Guides</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Tools</li>
              <li className="hover:text-[#00df9a] cursor-pointer">FAQs</li>
            </ul>
          </div>
          <div>
            <h6 className="font-semibold text-gray-400">Company</h6>
            <ul className="mt-2 space-y-2">
              <li className="hover:text-[#00df9a] cursor-pointer">About</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Contact</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Privacy Policy</li>
              <li className="hover:text-[#00df9a] cursor-pointer">Terms of Service</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;