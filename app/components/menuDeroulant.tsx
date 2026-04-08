"use client";

import { ChevronDownIcon, CheckIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

type Menu = {
  title: string,
  options: string[]
}

export const MenuDeroulant = ({title,options}: Menu) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedElement, setSelectedElement] = useState(title);

  const handleSelect = (element: string) => {
    setSelectedElement(element);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full lg:w-xl  bg-primary rounded-2xl">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-14 px-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm text-secondary flex items-center justify-between shadow-md hover:shadow-lg transition-all"
      >
        <span className="text-left truncate font-serif">{selectedElement}</span>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <ChevronDownIcon className="w-5 h-5" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute top-full left-0 mt-2 w-full z-50 rounded-2xl border border-white/10 bg-white shadow-xl overflow-hidden"
          >
            <ul className="max-h-60 overflow-y-auto py-2">
              {options.map((element) => (
                <li key={element}>
                  <button
                    onClick={() => handleSelect(element)}
                    className="w-full px-4 py-3 flex items-center justify-between text-left text-black hover:bg-gray-100 transition-colors"
                  >
                    <span>{element}</span>

                    {selectedElement === element && (
                      <CheckIcon className="w-4 h-4" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};