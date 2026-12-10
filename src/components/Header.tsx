
import React from "react";
import Logo from "./Logo";
import SocialMediaLinks from "./SocialMediaLinks";
import markAsset from "@/assets/cwcp-header-mark.png.asset.json";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="glass-nav w-full flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo
            src={markAsset.url}
            alt="CWCP logo"
            className="h-9 w-9 shrink-0 rounded-[22%] object-cover"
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
