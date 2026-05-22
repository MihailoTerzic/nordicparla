'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PriceList({ title, data }) {
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? data : data.slice(0, 6);

  return (
    <div
      className="
        bg-white rounded-2xl p-8
        border border-gray-100
        shadow-sm hover:shadow-md
        transition-all duration-300
      "
    >
      {/* TITLE */}
<h3 className="text-xl font-semibold mb-5 border-b border-gray-200 pb-2 text-gray-900">
  {title}

  {['Storstädning', 'Visningsstädning'].includes(title) && (
    <p className="text-start text-sm text-gray-500 font-light">
      Alla priser är inkl. moms och efter RUT-avdrag.
    </p>
  )}

  {['Flyttstädning'].includes(title) && (
    <p className="text-start text-sm text-gray-500 font-light">
      Utan Fönster
    </p>
  )}
</h3>
      {/* LIST */}
      <ul className="space-y-3 text-sm">
        <AnimatePresence initial={false}>
          {visible.map((row, i) => (
            <motion.li
              key={`${row.range}-${i}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="
                flex justify-between items-center
                border-b border-gray-100 pb-2
                overflow-hidden
              "
            >
              <span className="text-gray-500">
                {row.range}
              </span>

              <span className="font-semibold text-gray-900">
                {row.price}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* BUTTON */}
      {data.length > 6 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="
            mt-5 text-blue-900 font-medium
            hover:text-blue-700 hover:underline
            transition
          "
        >
          <motion.span
            animate={{ opacity: 1 }}
            key={showAll ? 'less' : 'more'}
          >
            {showAll ? 'Visa mindre' : 'Visa alla priser'}
          </motion.span>
        </button>
      )}
    </div>
  );
}