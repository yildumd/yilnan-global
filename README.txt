YILNAN GLOBAL — WORLD-CLASS OVERHAUL (drop-in files)
=====================================================

WHAT THIS IS
------------
4 upgraded files that elevate the site's visuals without needing any photos:
  • A designed, animated HERO background (aurora glow + subtle grid) — so the
    hero looks premium even with no /hero.jpg.
  • Premium gradient "brand art" BANNERS on the venture and client-work cards
    (and the homepage venture rows) — replacing the bare icon fallbacks.

FILES IN THIS ZIP
-----------------
  src/components/sections/Hero.jsx
  src/components/sections/Ventures.jsx
  src/components/sections/ClientWork.jsx
  src/pages/HomePage.jsx

HOW TO USE
----------
1. Extract this zip INTO your project root (the folder that contains "src").
   When asked, allow it to REPLACE the 4 existing files above.
   (Or open each file in VS Code and paste the new contents over the old.)

2. Copy the included /public images into your project's /public folder:
     rawa-logo-dark.png        (full "Rawa by Yilnan" lockup on the Rawa cards)
     yilnan-academy-logo.png   (Yilnan Academy section on the homepage)

3. Test the build:
     npm run build
   If it says "built in ..." you're good.

4. Push:
     git add -A
     git commit -m "Elevate visuals: designed hero background + branded card banners"
     git push

NOTES
-----
• No new dependencies — uses your existing framer-motion, react-icons,
  react-router and Tailwind tokens.
• The hero still supports a real photo: if you later add /public/hero.jpg it
  will layer in automatically; without it, the designed background carries it.
• Reduced-motion is respected (animations pause for users who prefer it).
