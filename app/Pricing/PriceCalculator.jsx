'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function PriceCalculator() {
  const [sqm, setSqm] = useState(50);
  const [type, setType] = useState('flytt');

  const calculatePrice = () => {
    if (!sqm || sqm <= 0) return 0;

    // FLYTT & STOR (approx per m² logic from your data)
    if (type === 'flytt') {
      if (sqm <= 19) return 1790;
      if (sqm <= 29) return 1890;
      if (sqm <= 39) return 1990;
      if (sqm <= 49) return 2390;
      if (sqm <= 59) return 2690;
      if (sqm <= 69) return 2890;
      if (sqm <= 79) return 2990;
      if (sqm <= 89) return 3190;
      if (sqm <= 99) return 3490;
      if (sqm <= 109) return 3690;
      if (sqm <= 119) return 4190;
      if (sqm <= 129) return 4299;
      if (sqm <= 139) return 4590;
      if (sqm <= 149) return 4790;
      return sqm * 33;
    }

    if (type === 'stor') {
      if (sqm <= 19) return 2090;
      if (sqm <= 29) return 2190;
      if (sqm <= 39) return 2290;
      if (sqm <= 49) return 2790;
      if (sqm <= 59) return 3190;
      if (sqm <= 69) return 3290;
      if (sqm <= 79) return 3390;
      if (sqm <= 89) return 3690;
      if (sqm <= 99) return 3990;
      if (sqm <= 109) return 4290;
      if (sqm <= 119) return 4690;
      if (sqm <= 129) return 4990;
      if (sqm <= 139) return 5290;
      if (sqm <= 149) return 5590;
      return sqm * 39;
    }

    // VISNING (per m²)
    if (type === 'visning') {
      if (sqm <= 50) return sqm * 47;
      if (sqm <= 100) return sqm * 37;
      return sqm * 35;
    }

    return 0;
  };

  const price = calculatePrice();

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-xl mx-auto">

      {/* TITLE */}
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Pris-kalkylator
      </h2>

      {/* INPUT */}
      <div className="space-y-5">

        {/* SQM */}
        <div>
          <label className="text-sm text-gray-600">
            Yta (m²)
          </label>

          <input
            type="number"
            value={sqm}
            onChange={(e) => setSqm(Number(e.target.value))}
            className="w-full mt-2 border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* TYPE */}
        <div>
          <label className="text-sm text-gray-600">
            Tjänst
          </label>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full mt-2 border rounded-xl px-4 py-3"
          >
            <option value="flytt">Flyttstädning</option>
            <option value="stor">Storstädning</option>
            <option value="visning">Visningsstädning</option>
          </select>
        </div>

        {/* RESULT */}
        <motion.div
          key={price}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            bg-gradient-to-br from-blue-50 to-green-50
            rounded-xl p-6 text-center border border-gray-100
          "
        >
          <p className="text-gray-600 text-sm">
            Cirka pris
          </p>

          <p className="text-3xl font-bold text-gray-900 mt-2">
            {price.toLocaleString('sv-SE')} kr
          </p>

          <p className="text-xs text-gray-500 mt-2">
            * exakt pris kan variera beroende på skick
          </p>
        </motion.div>

        {/* CTA */}
        <a
          href="tel:+46737826923"
          className="
            block text-center bg-blue-900 text-white
            py-3 rounded-xl hover:bg-blue-800
            transition font-medium
          "
        >
          Boka direkt
        </a>
      </div>
    </div>
  );
}