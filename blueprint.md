
# Lotto Number Recommendation Site

## Overview

This project is a simple web application that recommends lottery numbers to the user. It's built using modern web technologies like HTML, CSS, and JavaScript, with a focus on creating a clean, responsive, and engaging user experience.

## Project Outline

### Design and Styling

*   **Layout:** A centered, clean layout that is easy to use on both desktop and mobile devices.
*   **Color Palette:** A vibrant and energetic color scheme will be used to create a positive and exciting feel.
*   **Typography:** Expressive and clear typography will be used to guide the user's attention.
*   **Visual Effects:** Subtle animations and drop shadows will be used to create a sense of depth and interactivity.
*   **Iconography:** Icons will be used to enhance the user's understanding of the application's functions.

### Features

*   **Number Generation:** The application will generate a set of 6 unique lottery numbers between 1 and 45.
*   **Interactive Button:** A button will allow the user to generate a new set of numbers at any time.
*   **Responsive Design:** The application will be fully responsive and work on a variety of screen sizes.
*   **Web Components:** The lottery number display will be implemented as a Web Component for better encapsulation and reusability.
*   **Dark/Light Mode:** A toggle switch will be added to allow the user to switch between a light and dark theme.

## Current Plan

1.  **Add Dark/Light Mode Toggle:** Add a toggle switch to `index.html` for changing the color theme.
2.  **Update `style.css`:**
    *   Define color variables for both light and dark modes using CSS variables.
    *   Use the `:has()` selector to apply the dark mode theme when the toggle is checked.
3.  **Update `main.js` (if necessary):** Add any JavaScript needed for the theme toggle, though this can likely be handled purely with CSS.
4.  **Commit and Push to GitHub:** Commit the changes and push them to the `main` branch to trigger an automatic deployment on Cloudflare Pages.
