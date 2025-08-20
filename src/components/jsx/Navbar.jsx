import React, { useEffect, useRef, useState } from "react";
import { FiMenu, FiSearch, FiShoppingBag, FiX } from "react-icons/fi";
import { MdKeyboardArrowDown } from "react-icons/md";

const Navbar = () => {
  // --- state ---
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState({
    country: "India",
    currency: "INR ₹",
  });

  // --- data ---
  const currencyOptions = [
    { country: "India", currency: "INR ₹" },
    { country: "USA", currency: "USD $" },
    { country: "UK", currency: "GBP £" },
    { country: "Japan", currency: "JPY ¥" },
  ];

  // 👇 menu items with section IDs
  const menuItems = [
    { label: "Home", id: "home" },
    { label: "Catalog", id: "cards" },
    { label: "Blog", id: "bloges" },
    { label: "FAQ", id: "accordian" },
    { label: "Contact", id: "contact" },
  ];

  // --- refs & outside click for currency dropdown ---
  const currencyRef = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target)) {
        setIsCurrencyOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // --- handlers ---
  const chooseCurrency = (opt) => {
    setSelectedCurrency(opt);
    setIsCurrencyOpen(false);
  };

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsDrawerOpen(false);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            {/* LEFT: hamburger + search */}
            <div className="flex items-center gap-5">
              <button
                aria-label="Open menu"
                className="text-2xl"
                onClick={() => setIsDrawerOpen(true)}
              >
                <FiMenu />
              </button>

              <button aria-label="Search" className="text-2xl">
                <FiSearch />
              </button>
            </div>

            {/* CENTER: Brand */}
            <div className="text-center select-none">
              <div className="font-serif font-extrabold tracking-[0.25em] text-xl sm:text-2xl">
                BARAIYAS
              </div>
              <div className="mx-auto mt-0.5 h-[2px] w-10 bg-gray-300 rounded-full" />
            </div>

            {/* RIGHT: country/currency + bag */}
            <div className="flex items-center gap-5">
              <div ref={currencyRef} className="relative">
                <button
                  onClick={() => setIsCurrencyOpen((v) => !v)}
                  className="flex items-center gap-1 text-sm"
                  aria-haspopup="menu"
                  aria-expanded={isCurrencyOpen}
                >
                  <span className="whitespace-nowrap">
                    {selectedCurrency.country} | {selectedCurrency.currency}
                  </span>
                  <MdKeyboardArrowDown
                    className={`text-lg transition-transform ${
                      isCurrencyOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isCurrencyOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden"
                  >
                    {currencyOptions.map((opt) => (
                      <button
                        key={opt.country}
                        onClick={() => chooseCurrency(opt)}
                        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                        role="menuitem"
                      >
                        {opt.country} | {opt.currency}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button aria-label="Cart" className="text-2xl">
                <FiShoppingBag />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* OVERLAY for Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* SIDE DRAWER */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 max-w-[85%] bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          isDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-4 border-b">
          <button
            aria-label="Close menu"
            className="text-2xl"
            onClick={() => setIsDrawerOpen(false)}
          >
            <FiX />
          </button>
          <button aria-label="Search" className="text-xl">
            <FiSearch />
          </button>
        </div>

        {/* Drawer items */}
        <nav className="p-2">
          <ul>
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  className="w-full text-left px-4 py-3 hover:bg-gray-100"
                  onClick={() => handleScroll(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
