import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
      <div className="flex items-center">
        {/* Logo 2: "INDIO" - Using text with specific font to mimic the image provided, 
            or an img tag if the asset was local */}
        <img
          src="/logo-header.svg"
          alt="INDIO"
          className="h-16 md:h-20 w-auto object-contain brightness-0 invert opacity-90 logo-glow"
        />
      </div>

      {/* Empty right side as requested ("limpio sin la informacion") */}
      <div></div>
    </header>
  );
};

export default Header;