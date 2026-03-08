# Sudhanshu Malhotra - Portfolio Website

A premium, modern, and dynamic personal portfolio website built with vanilla HTML, CSS, and JavaScript. The site features a striking design with dark mode aesthetics, smooth gradients, glassmorphism elements, and micro-animations to create an exceptional user experience.

## Features

- **Modern & Premium Design:** A sleek dark theme with vibrant purple and blue gradient accents.
- **Glassmorphism UI:** Background blur effects and semi-transparent panels for a modern depth look.
- **Dynamic Animations:** Scroll-triggered intersection observer animations (fade-in) and interactive hover effects.
- **Fully Responsive:** Adapts seamlessly to all devices with a custom mobile hamburger menu.
- **Direct Email Integration:** A custom contact form that natively constructs a `mailto:` link to open the user's default email client.
- **Project Showcase:** Detailed sections for highlighting featured software development projects.

## Technologies Used

- **HTML5:** Semantic structure.
- **CSS3:** Custom properties (variables), Flexbox, Grid, transitions, and animations. No external frameworks used.
- **JavaScript (ES6+):** DOM manipulation, smooth scrolling, sticky navigation, and the Intersection Observer API.
- **Google Fonts:** "Inter" for readable body text and "Outfit" for bold, modern headings.

## Project Structure

```bash
portfolio/
├── index.html       # The main HTML structure
├── style.css        # The styling and custom CSS variables
├── script.js        # The logic for animations, nav, and contact form
└── README.md        # This file
```

## How to Run Locally

Since this is a static website utilizing vanilla web technologies, you can run it using any simple local server. This is recommended over just opening the HTML file directly in the browser to ensure features like the Intersection Observer and module loading work as intended across all browser environments.

### Using Python (Recommended)
If you have Python installed, you can use its built-in HTTP server:
1. Open your terminal or command prompt.
2. Navigate to the project directory: `cd path/to/portfolio`
3. Run the server:
   - Python 3.x: `python -m http.server 8000`
   - Python 2.x: `python -m SimpleHTTPServer 8000`
4. Open your browser and navigate to `http://localhost:8000`.

### Using Node.js (serve)
If you prefer Node.js and have `npm` installed:
1. Open your terminal or command prompt.
2. Navigate to the project directory: `cd path/to/portfolio`
3. Run the following command: `npx serve .`
4. Open your browser and navigate to the localhost link provided in the terminal output (usually `http://localhost:3000`).

## Customization

To personalize this portfolio:
1. **Avatar/Images:** Add image files and update the `src` attributes in `index.html`.
2. **Colors:** Modify the CSS variables inside the `:root` pseudo-class in `style.css` (e.g., `--accent-primary`, `--bg-dark`) to change the entire site's theme.
3. **Content:** Edit the text directly in `index.html`.
4. **Contact Info:** Update the `recipientEmail` variable in `script.js` to point to the desired email address for the contact form.

## Author

**Sudhanshu Malhotra**
Java Backend Developer
- [GitHub](https://github.com/Sudhanshu-Malhotra)
- [Email](mailto:malhotrasudhanshu98@gmail.com)
