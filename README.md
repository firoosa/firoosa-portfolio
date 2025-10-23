# Firoosa - Python Full Stack Developer Portfolio

A modern, fully responsive portfolio website built with React, Tailwind CSS, and Framer Motion. This portfolio showcases Firoosa's skills as a Python Full Stack Developer with a clean, professional design and smooth animations.

## 🚀 Features

- **Modern Design**: Clean, professional layout inspired by modern developer portfolios
- **Dark/Light Theme**: Toggle between dark and light modes with smooth transitions
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Contact Form**: Functional contact form with EmailJS integration
- **Smooth Scrolling**: Seamless navigation between sections
- **Performance Optimized**: Fast loading with Vite build system

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Contact Form**: EmailJS
- **Smooth Scrolling**: React Scroll

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/firoosa/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your EmailJS credentials:
   ```env
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   VITE_EMAILJS_SERVICE_ID=your_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 EmailJS Setup

To enable the contact form functionality:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a new service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your Public Key, Service ID, and Template ID
5. Add them to your `.env` file

## 📱 Sections

- **Hero**: Introduction with call-to-action buttons
- **About**: Profile summary and statistics
- **Skills**: Technical skills with progress bars
- **Projects**: Featured projects with GitHub and demo links
- **Education**: Academic background and learning journey
- **Contact**: Contact form and information

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: {
    // Your primary colors
  },
  secondary: {
    // Your secondary colors
  }
}
```

### Content
Update the content in each section component:
- `src/sections/Hero.jsx` - Hero section content
- `src/sections/About.jsx` - About section content
- `src/sections/Skills.jsx` - Skills and technologies
- `src/sections/Projects.jsx` - Project showcase
- `src/sections/Education.jsx` - Education details
- `src/sections/Contact.jsx` - Contact information

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Add Environment Variables**
   - Go to your Vercel dashboard
   - Select your project
   - Go to Settings > Environment Variables
   - Add your EmailJS credentials

### Other Platforms

- **Netlify**: Connect your GitHub repository
- **GitHub Pages**: Use `npm run build` and deploy the `dist` folder
- **Railway**: Connect your repository and deploy

## 📄 Build Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎯 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Bundle Size**: Optimized with Vite
- **Images**: Optimized and lazy-loaded
- **Animations**: Hardware-accelerated with Framer Motion

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Firoosa** - Python Full Stack Developer

- 📧 Email: firoosa123@gmail.com
- 📱 Phone: +91 8891326771
- 🌐 GitHub: [github.com/firoosa](https://github.com/firoosa)

## 🙏 Acknowledgments

- Design inspiration from modern developer portfolios
- Icons by [React Icons](https://react-icons.github.io/react-icons/)
- Animations by [Framer Motion](https://www.framer.com/motion/)
- Styling by [Tailwind CSS](https://tailwindcss.com/)

---

⭐ **Star this repository if you found it helpful!**
