
import React from "react";
import Logo from "./Logo";
import SocialMediaLinks from "./SocialMediaLinks";

const Header: React.FC = () => {
  return (
    <header className="sticky top-3 z-40 px-3 sm:top-4 sm:px-4">
      <div className="glass-nav max-w-6xl mx-auto pl-4 pr-2 py-2 rounded-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo 
            src="https://ukapxotdkjkqgarwehva.supabase.co/storage/v1/object/public/assets/cwcp_logo.png"
            className="h-10 w-auto" 
          />
          <a href="/" className="text-2xl font-normal flex items-center">
            {/* Hide the subtitle on mobile screens */}
            <span className="text-cwcp-darkgray text-lg hidden md:block">Therapist Matching Quiz</span>
          </a>
        </div>
        <nav>
          <div className="flex items-center gap-3 rounded-full bg-secondary/80 px-4 py-2 sm:gap-4 sm:px-5 sm:py-2">
            <a 
              href="https://cwcp.ca" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cwcp-blue hover:text-cwcp-lightblue transition-colors whitespace-nowrap"
            >
              Visit CWCP
            </a>
            <SocialMediaLinks />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
