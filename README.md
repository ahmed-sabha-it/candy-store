# 🍭 Sweet Store - متجر الحلويات

A modern, responsive e-commerce web application for a candy store, built with React and styled with TailwindCSS.

## ✨ Features

- 🎨 **Modern UI/UX** - Beautiful candy-themed design with smooth animations
- 🔍 **Product Search** - Real-time search functionality
- 🏷️ **Category Filtering** - Filter products by category
- 📊 **Sorting Options** - Sort by name or price
- 💫 **Smooth Animations** - Entrance animations and hover effects
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🌐 **RTL Support** - Full Arabic language support
- ⚡ **Fast Performance** - Optimized with Vite and React Query
- 🎯 **Quick View** - Product preview modal
- 🔄 **Loading States** - Skeleton loaders for better UX

## 🛠️ Tech Stack

### Core
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TanStack Query** - Data fetching and caching

### Styling
- **TailwindCSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **Class Variance Authority** - Component variants

### UI Components
- Dialog (Quick View)
- Select (Sorting)
- Toast (Notifications)
- Tooltip
- Skeleton Loaders

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Sweet-Store-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=your_api_url_here
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:8080`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
Sweet-Store-main/
├── src/
│   ├── assets/          # Images and static files
│   ├── components/      # React components
│   │   ├── ui/         # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductFilters.jsx
│   │   └── ProductGridSkeleton.jsx
│   ├── data/           # Mock data
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Public assets
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── package.json        # Dependencies
```

## 🎨 Color Scheme

The app uses a candy-themed color palette:

- **Primary (Pink)**: `hsl(0 70% 70%)` - #FF6B6B
- **Secondary (Yellow)**: `hsl(48 100% 60%)` - #FFD93D
- **Orange Accent**: `hsl(20 100% 60%)`
- **Background (Peach)**: `hsl(28 100% 97%)` - #FFF8F0

## 🔌 API Integration

The app fetches product data from a Google Apps Script endpoint. Configure your API URL in the `.env` file:

```env
VITE_API_URL=https://your-api-endpoint.com
```

### API Response Format

Products should follow this structure:
```javascript
{
  id: string,
  title: string,
  price: number,
  image_url: string,
  category: string,
  status: "available" | "out-of-stock",
  description: string
}
```

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder, ready to deploy to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Use `gh-pages` package
- **Any static host**: Upload `dist/` contents

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Ahmed Sbha**

## 🙏 Acknowledgments

- [Radix UI](https://www.radix-ui.com/) - For accessible component primitives
- [TailwindCSS](https://tailwindcss.com/) - For the utility-first CSS framework
- [Lucide](https://lucide.dev/) - For beautiful icons
- [Unsplash](https://unsplash.com/) - For product images


---

Made with ❤️ for sweet lovers everywhere! 🍬🍭🍫
