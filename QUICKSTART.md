# Quick Start Guide

Welcome to your 3D Portfolio! Follow these simple steps to run and deploy your website.

## 🚀 Run Locally

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your portfolio!

## 📦 What's Included

- ✨ 3D animated background with particle system
- 🎨 Beautiful glassmorphism design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎭 Smooth animations with Framer Motion
- 📧 Contact section with all your links
- 💼 Professional sections:
  - Hero/Introduction
  - About Me
  - Work Experience
  - Projects showcase
  - Skills display
  - Contact information

## 🌐 Deploy in 5 Minutes

### Option 1: Vercel (Easiest)

1. Push your code to GitHub:
```bash
# Create a new repository on GitHub first, then:
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy" - Done! 🎉

### Option 2: Netlify

1. Push code to GitHub (same as above)
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy" - Done! 🎉

## 🎨 Customization Tips

### Update Colors
Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  primary: '#0a192f',    // Background
  accent: '#64ffda',     // Highlight color
  // ... more colors
}
```

### Add More Projects
Edit `components/Projects.tsx` and add your project to the `projects` array.

### Update Experience
Edit `components/Experience.tsx` to add more work experiences.

### Modify 3D Effects
Edit `components/AnimatedBackground.tsx` to customize the particle system:
- Change particle count (line 11)
- Modify colors (line 29)
- Adjust rotation speed (lines 33-34)

## 📝 Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start           # Start production server

# Code quality
npm run lint        # Run ESLint
```

## 🐛 Troubleshooting

### Port already in use?
```bash
# Kill the process on port 3000
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Build errors?
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

## 📱 Share Your Portfolio

Once deployed, share your portfolio link on:
- LinkedIn profile
- GitHub README
- Resume
- Email signature
- Social media

## 💡 Pro Tips

1. **SEO**: Update `app/layout.tsx` metadata for better search engine visibility
2. **Analytics**: Add Google Analytics or Vercel Analytics to track visitors
3. **Performance**: Your site is already optimized, but monitor with Lighthouse
4. **Updates**: Keep your resume data updated regularly

## 🎯 Next Steps

1. ✅ Run locally to preview
2. ✅ Push to GitHub
3. ✅ Deploy to Vercel/Netlify
4. 📧 Update resume with portfolio link
5. 🌟 Share with the world!

## 📞 Need Help?

Check out:
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)

---

Built with ❤️ using Next.js, React Three Fiber, and Tailwind CSS

