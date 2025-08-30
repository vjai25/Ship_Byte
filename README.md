# Freight Byte - Smart Logistics Solutions

A modern, animated React.js website for Freight Byte, a technology-driven logistics company. This project features beautiful animations, responsive design, and a clean white/light color scheme inspired by modern shipping and logistics websites.

## 🚀 Features

- **Modern Design**: Clean, professional design with white and light color schemes
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Responsive Layout**: Mobile-first approach with responsive design
- **Interactive Components**: Hover effects, scroll animations, and interactive elements
- **Professional UI**: Inspired by leading logistics websites like ShipRocket, ShipGlobal, and ShipYaari

## 🎨 Design Inspiration

This project draws inspiration from:
- [ShipRocket](https://www.shiprocket.in/) - Modern logistics platform
- [ShipGlobal](https://shipglobal.in/) - International shipping solutions
- [ShipYaari](https://www.shipyaari.com/) - E-commerce logistics

## 🛠️ Technologies Used

- **React.js** - Modern React with hooks and functional components
- **Framer Motion** - Smooth animations and transitions
- **Styled Components** - CSS-in-JS styling solution
- **React Icons** - Beautiful icon library
- **CSS Variables** - Custom properties for consistent theming

## 📱 Sections

1. **Header** - Navigation with mobile menu
2. **Hero** - Animated hero section with floating elements
3. **Services** - Service cards with hover effects
4. **Features** - Interactive feature showcase
5. **About** - Company information with statistics
6. **Contact** - Contact form and company details
7. **Footer** - Comprehensive footer with links and newsletter

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd freight-byte
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📦 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 🎯 Key Features

### Animations
- Scroll-triggered animations using Framer Motion
- Floating elements with continuous motion
- Hover effects and micro-interactions
- Staggered animations for smooth reveals

### Responsive Design
- Mobile-first approach
- Grid and flexbox layouts
- Responsive typography using CSS clamp()
- Touch-friendly interactions

### Performance
- Optimized animations with hardware acceleration
- Efficient re-renders using React hooks
- Lazy loading for better performance
- Smooth scrolling and transitions

## 🎨 Color Scheme

The project uses a carefully selected color palette:

```css
:root {
  --primary-color: #2563eb;      /* Blue */
  --primary-light: #3b82f6;      /* Light Blue */
  --secondary-color: #10b981;    /* Green */
  --accent-color: #f59e0b;       /* Orange */
  --text-primary: #1f2937;       /* Dark Gray */
  --text-secondary: #6b7280;     /* Medium Gray */
  --text-light: #9ca3af;         /* Light Gray */
  --bg-primary: #ffffff;          /* White */
  --bg-secondary: #f8fafc;       /* Light Gray */
  --bg-tertiary: #f1f5f9;        /* Lighter Gray */
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add it to `App.js`
3. Style using styled-components
4. Add animations with Framer Motion

### Modifying Colors
Update the CSS variables in `src/index.css` to change the entire color scheme.

### Adding Animations
Use Framer Motion's `motion` components and variants for consistent animations.

## 📄 Project Structure

```
freight-byte/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Services.js
│   │   ├── Features.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🌟 Animation Examples

### Scroll Animations
```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content here
</motion.div>
```

### Hover Effects
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>
```

### Staggered Animations
```jsx
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map((item, index) => (
    <motion.div key={index} variants={itemVariants}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Build the project
2. Drag the `build` folder to Netlify
3. Configure custom domain if needed

### Deploy to Vercel
1. Connect your GitHub repository
2. Vercel will automatically build and deploy
3. Configure environment variables if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Design inspiration from leading logistics websites
- Framer Motion for amazing animations
- React community for excellent tooling
- Styled Components for flexible styling

## 📞 Support

For support or questions, please contact:
- Email: hello@freightbyte.com
- Phone: +1 (555) 123-4567

---

**Freight Byte** - Transforming logistics through innovative technology 🚛✨
