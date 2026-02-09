const preset = require('../../packages/config-tailwind/tailwind.preset.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [preset],
  content: ['./index.html', './src/**/*.{vue,ts,js}'],
};
