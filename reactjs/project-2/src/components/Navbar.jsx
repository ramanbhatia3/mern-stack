import React from "react";

const Navbar = () => {
  return (
    <header className="w-full flex items-center justify-between">
      <div className="bg-black text-white text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full">
        Target Audience
      </div>

      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-800">
        <span className="text-sm leading-none">↳</span>
        <span>Digital Banking Platform</span>
      </div>
    </header>
  );
};

export default Navbar;