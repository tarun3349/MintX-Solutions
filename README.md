# MintX Solution - Company Website

A modern, fully static, production-ready company website built with React and Vite. Features ultra-modern animations, mobile-first design, and SEO optimization.

## 🚀 Features

- **Ultra-Modern Design**: Glassmorphism cards, animated gradients, and premium visuals
- **Highly Animated**: Framer Motion animations, scroll-triggered effects, and interactive elements
- **Mobile-First**: Responsive design optimized for all devices
- **SEO Optimized**: Proper meta tags, semantic HTML, and optimized performance
- **Production Ready**: Ready to deploy on Vercel or Netlify

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 🌐 Deployment

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

Or drag and drop the `dist` folder to Netlify's dashboard.

## 📁 Project Structure

```
├── public/
│   └── logo.jpeg          # Company logo
├── src/
│   ├── components/        # Reusable components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/          # Page sections
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Products.jsx
│   │   ├── Testimonials.jsx
│   │   ├── AboutUs.jsx
│   │   └── ContactUs.jsx
│   ├── App.jsx            # Main app component
│   ├── App.css            # Global app styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json
└── vite.config.js
```

## 🎨 Sections

- **Home**: Hero section with animated background and CTAs
- **Our Products**: MintxQr product showcase
- **Services**: Website development, E-commerce, Mobile apps, Digital marketing
- **Testimonials**: Showcase of completed projects
- **About Us**: Company information and contact details
- **Contact Us**: Contact form (static, no backend)

## 🛠️ Technologies

- React 18
- Vite
- Framer Motion
- CSS3 (Custom animations)

## 📱 Mobile Optimization

- Responsive typography
- Touch-friendly buttons
- Mobile bottom spacing
- Sticky mobile navbar
- Smooth scroll-to-section

## 🔍 SEO Features

- Semantic HTML5
- Meta tags (title, description, keywords)
- Open Graph tags
- Twitter card tags
- Optimized heading hierarchy
- Image alt attributes
- Fast load times

## 📞 Contact

- **Locations**: Coimbatore, Pollachi, Salem
- **WhatsApp**: 9487058025
- **Call**: 9487058025
- **Email**: mintxsolution@gmail.com

## 📄 License

© 2024 MintX Solution. All rights reserved.

# Quick Start Guide

## To Run the Website:

1. **Open a Terminal/PowerShell in this folder:**
   - Right-click in the folder → "Open in Terminal" or "Open PowerShell here"
   - Or navigate: `cd "C:\Users\Shanmuga Vishnu\Desktop\Desktop\MintX Solutions\MintX-Offl"`

2. **Install dependencies (if not done):**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Look for this output in the terminal:**
   ```
   VITE v5.x.x  ready in xxx ms

   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

5. **Open your browser and go to:**
   ```
   http://localhost:5173
   ```

## Common Issues:

### "Site can't be reached"
- Make sure the terminal shows "ready" message
- Check the exact URL shown in terminal (might be different port)
- Try `http://127.0.0.1:5173` instead
- Make sure no firewall is blocking it

### Port already in use
- Vite will automatically use the next available port (5174, 5175, etc.)
- Check the terminal for the actual URL

### Server not starting
- Make sure Node.js is installed: `node --version`
- Make sure npm is installed: `npm --version`
- Try deleting `node_modules` and running `npm install` again

## Alternative: Build and Preview

If dev server doesn't work, try:

```bash
npm run build
npm run preview
```

Then open the URL shown in the terminal.