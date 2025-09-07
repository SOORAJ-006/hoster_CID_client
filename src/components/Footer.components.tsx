// components/bottombar/BottomBar.tsx
import React from "react";

const Footer = () => {
  return (
    <footer
      className="fixed bottom-0 left-0 w-full
      px-6 py-3 flex items-center justify-center
      bg-neutral-900 text-gray-400 border-t border-neutral-800 text-sm"
    >
      © {new Date().getFullYear()} HosterCID. All rights reserved.
    </footer>
  );
};

export default Footer;
