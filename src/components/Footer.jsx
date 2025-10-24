import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-gray-900 text-gray-300 text-sm py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* <!-- Left: Copyright --> */}
          <p className="text-center md:text-left">
            © <span id="year"></span> SkillSwap. All rights reserved.
          </p>

          {/* <!-- Middle: Links --> */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Contact
            </a>
          </div>

          {/* <!-- Right: Social --> */}
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="hover:text-white">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              ></svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-white">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              ></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              ></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
