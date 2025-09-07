import React from "react";

function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full z-50 bg-gradient-to-r from-purple-600 via-pink-400 to-red-500 text-white py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <img src="/icon.png" alt="PassGuard Vault Logo" className="w-8 h-8 rounded-full shadow-md" />
          <span className="text-xl font-extrabold">PassGuard Vault</span>
        </div>
        <div className="flex space-x-6">
          {/* Social Icons here */}
        </div>
      </div>
      <div className="mt-4 text-center text-gray-300 text-xs md:text-sm">
        &copy; {new Date().getFullYear()} PassGuard Vault. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
