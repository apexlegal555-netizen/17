# ValuStrat Deployment Checklist

## Pre-Deployment

- [ ] Environment variables configured (`.env` file created)
- [ ] Analytics ID set (GA4 or Plausible)
- [ ] Contact form API endpoint configured (if using)
- [ ] Custom domain DNS configured
- [ ] SSL certificate ready (Let's Encrypt or provider)

## Build Verification

- [ ] `npm run build` completes without errors
- [ ] `npm run lint` passes
- [ ] `npm test` passes (all 23 tests)
- [ ] Build output in `dist/` directory
- [ ] No console warnings in dev mode

## Deployment

- [ ] Platform connected (Netlify/Vercel/Cloudflare)
- [ ] Build settings configured (build: `npm run build`, output: `dist`)
- [ ] Environment variables set in platform dashboard
- [ ] Deployment successful
- [ ] Custom domain connected and working

## Post-Deployment Verification

### Functionality
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Mobile menu opens/closes
- [ ] Contact form validates and submits
- [ ] Smooth scroll to sections works
- [ ] Page transitions work
- [ ] 404 page displays for invalid routes

### SEO & Performance
- [ ] Meta tags present in `<head>`
- [ ] Open Graph tags working (test with Facebook Debugger)
- [ ] Sitemap.xml accessible at `/sitemap.xml`
- [ ] Robots.txt accessible at `/robots.txt`
- [ ] Core Web Vitals passing (LCP < 2.5s, CLS < 0.1)
- [ ] Lighthouse score > 90

### Security
- [ ] HTTPS enforced
- [ ] Security headers present (X-Content-Type-Options, Referrer-Policy)
- [ ] No mixed content warnings
- [ ] Contact form protected (rate limiting)

### Analytics
- [ ] GA4/Plausible receiving data
- [ ] Page view events firing
- [ ] Custom events configured (optional)

### Accessibility
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast passing
- [ ] Reduced motion respected

## Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (macOS & iOS)
- [ ] Edge (latest)
- [ ] Mobile Chrome (Android)

## Launch

- [ ] DNS propagation complete
- [ ] SSL certificate active
- [ ] Analytics dashboard monitoring
- [ ] Error tracking configured (Sentry optional)
- [ ] Team notified of launch

## Post-Launch Monitoring

- [ ] Check analytics daily for first week
- [ ] Monitor error logs
- [ ] Verify form submissions working
- [ ] Page load performance stable
