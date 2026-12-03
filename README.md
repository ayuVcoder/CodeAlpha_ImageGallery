# CodeAlpha_ImageGallery
# Museum of NightCafe

A responsive image gallery of twelve AI-generated artworks, arranged in three halls and viewed through a lightbox with museum-style plaques. Built for the **CodeAlpha Frontend Development Internship (Task 1: Image Gallery)**.

**Live demo:** https://ayuvcoder.github.io/CodeAlpha_ImageGallery/

![Museum of NightCafe screenshot](gallery.jpg)

## Features

- Responsive grid that adapts from 2 columns on phones to 4 on large screens
- Hall filters (Wonders, Gardens, Cities) plus an All view, sorted alphabetically
- Lightbox with previous/next buttons, a counter, close on button, Esc or outside tap
- Keyboard arrows and swipe gestures for navigation
- Museum plaque for each artwork: title, caption, prompt excerpt, tags, model and credits
- Hover effects, fade-in animations and smooth transitions
- Lazy-loaded images with a graceful fallback if an image is missing
- Accessible: keyboard focus, labelled buttons, reduced-motion support
- Open Graph meta tags for clean link previews

## Tech

HTML5, CSS3 (Grid, Flexbox, custom properties) and vanilla JavaScript. No frameworks or libraries.

## Project structure

- index.html: page structure and meta tags
- style.css: plum dusk theme and responsive layout
- script.js: artwork data, filters and lightbox logic
- images/: the 12 artworks

## Run locally

Download the repository and open index.html in any browser. No build step is needed.

## About the artwork

All images are AI-generated on NightCafe Studio from prompts I wrote, and I curated the collection. Two pieces used community templates, credited on their plaques: "Japanese style art" by @Chromatic and "Minimalist textured paint fragmentation" by @gullyDJ. Please don't reuse the images without asking.

## Author

**Ayushman Verma**
- GitHub: [ayuVcoder](https://github.com/ayuVcoder)
- NightCafe: [@notREALjapanese](https://creator.nightcafe.studio/u/notREALjapanese)
