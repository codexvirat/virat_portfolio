# Premium Portfolio Website

A modern, high-performance personal portfolio built with Next.js 16, Tailwind CSS, and Framer Motion.

## 🚀 Features

- ⚡ Next.js 16 with App Router
- 🎨 Tailwind CSS 4 for styling
- ✨ Framer Motion animations
- 🌙 Dark/Light mode toggle
- 📱 Fully responsive design
- 🎯 SEO optimized (meta tags, sitemap, robots.txt)
- 📧 Contact form with API route
- 🔍 Project filtering system
- 🎭 Premium SaaS-style design
- ⚡ Optimized performance

## 📁 Project Structure

```
virat_portfolio/
├── app/
│   ├── about/page.tsx          # About page
│   ├── projects/page.tsx       # Projects with filtering
│   ├── services/page.tsx       # Services offered
│   ├── contact/page.tsx        # Contact form
│   ├── api/contact/route.ts    # Contact API endpoint
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   ├── sitemap.ts              # SEO sitemap
│   └── robots.ts               # SEO robots.txt
├── components/
│   ├── sections/
│   │   ├── Hero.tsx            # Hero section
│   │   ├── FeaturedProjects.tsx
│   │   └── Testimonials.tsx
│   └── ui/
│       ├── Navbar.tsx          # Sticky navbar
│       └── Footer.tsx
├── data/
│   └── portfolio.ts            # All content data
├── lib/
│   └── utils.ts                # Utility functions
└── public/
    └── images/                 # Project images
```

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript
- **Deployment:** Vercel

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## ⚙️ Configuration

### 1. Update Personal Information

Edit `data/portfolio.ts`:

```typescript
export const personalInfo = {
  name: "Your Name",
  role: "Full Stack Developer",
  email: "your.email@example.com",
  // ... update all fields
};
```

### 2. Add Your Projects

Update the `projects` array in `data/portfolio.ts`:

```typescript
export const projects = [
  {
    id: 1,
    title: "Your Project",
    description: "Project description",
    tech: ["Next.js", "Node.js"],
    liveUrl: "https://...",
    githubUrl: "https://...",
    category: "fullstack"
  },
];
```

### 3. Update Services

Modify the `services` array in `data/portfolio.ts`.

### 4. Add Project Images

Place images in `public/images/` and update image paths in your data.

### 5. Add Resume

Place your resume PDF in `public/resume.pdf`.

## 🎨 Customization

### Colors & Theme

Edit `app/globals.css` to change gradient colors:

```css
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Change colors here */
}
```

### Navbar Logo

Update in `components/ui/Navbar.tsx`:

```tsx
<Link href="/" className="text-xl font-bold gradient-text">
  YourName  {/* Change this */}
</Link>
```

## 📧 Contact Form Setup

The contact form uses an API route. To integrate with email services:

### Option 1: EmailJS

```bash
npm install @emailjs/browser
```

Update `app/api/contact/route.ts` with EmailJS integration.

### Option 2: SendGrid

```bash
npm install @sendgrid/mail
```

Add SendGrid API key to `.env.local`:

```
SENDGRID_API_KEY=your_key_here
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js
5. Click "Deploy"

### Environment Variables

Add these in Vercel dashboard if using email services:

```
SENDGRID_API_KEY=your_key
NEXT_PUBLIC_EMAILJS_KEY=your_key
```

### Update URLs

After deployment, update:
- `app/sitemap.ts` - Change base URL
- `app/layout.tsx` - Update OpenGraph URLs
- `data/portfolio.ts` - Update social links

## 📊 SEO Optimization

The site includes:
- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags (social sharing)
- ✅ Twitter Card tags
- ✅ Sitemap.xml (auto-generated)
- ✅ Robots.txt (auto-generated)
- ✅ Semantic HTML
- ✅ Fast loading times

## 🎯 Performance Tips

1. **Optimize Images:**
   - Use WebP format
   - Compress images before uploading
   - Use Next.js Image component (already implemented)

2. **Lazy Loading:**
   - Components use `whileInView` for animations
   - Images load on demand

3. **Code Splitting:**
   - Next.js automatically splits code
   - Each page loads only what it needs

## 📱 Responsive Design

Breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎨 Design Features

- Animated hero section with particles
- Smooth page transitions
- Hover effects on cards
- Gradient backgrounds
- Glass morphism effects
- Micro-interactions

## 🔧 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or questions, open an issue on GitHub or contact via the website form.

---

Built with ❤️ using Next.js and Tailwind CSS
