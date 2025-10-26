# Deployment Guide

This guide will help you deploy your 3D portfolio to various platforms.

## Prerequisites

- Node.js 18+ installed
- Git repository created
- Code pushed to GitHub

## Deploy to Vercel (Recommended)

Vercel is the easiest and recommended way to deploy Next.js applications.

### Method 1: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in with GitHub
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js settings
6. Click "Deploy"
7. Your site will be live in minutes!

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## Deploy to Netlify

### Via Netlify Dashboard

1. Go to [netlify.com](https://netlify.com)
2. Sign up or log in
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

### Via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize and deploy
netlify init

# Deploy to production
netlify deploy --prod
```

## Environment Variables

If you add any environment variables in the future, make sure to add them in your deployment platform:

### Vercel
- Go to Project Settings → Environment Variables
- Add your variables

### Netlify
- Go to Site Settings → Environment Variables
- Add your variables

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS settings

## Performance Optimization

The portfolio is already optimized with:
- Static Site Generation (SSG)
- Image optimization
- Code splitting
- CSS optimization
- Lighthouse score optimizations

## Troubleshooting

### Build Errors

If you encounter build errors:

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### 3D Components Not Loading

Ensure WebGL is supported in your deployment platform. Both Vercel and Netlify support WebGL by default.

## Support

If you need help with deployment:
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)

## Post-Deployment Checklist

- [ ] Test all sections and links
- [ ] Verify 3D animations work
- [ ] Check mobile responsiveness
- [ ] Test contact links
- [ ] Verify external project links
- [ ] Check loading performance
- [ ] Test on different browsers
- [ ] Share your portfolio! 🎉

