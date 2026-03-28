# Study Guardian Website

Professional marketing website for Study Guardian - your AI-powered study companion.

## 🎨 Design Features

- **Modern SaaS Landing Page** with dark theme matching the desktop app
- **Fully Responsive** - works on all devices
- **Professional Animations** - smooth transitions and parallax effects
- **SEO Optimized** - semantic HTML, proper meta tags
- **Accessible** - ARIA labels, keyboard navigation support

## 📁 Structure

```
website/
├── index.html          # Main landing page
├── privacy.html        # Privacy policy
├── terms.html          # Terms of service
├── eula.html           # End user license agreement
├── css/
│   └── styles.css      # Complete stylesheet
├── js/
│   └── main.js         # Interactive features
└── assets/
    └── images/
        └── app-preview.svg  # App preview graphic
```

## 🚀 Deployment

### Option 1: Static Hosting (Recommended)

Deploy to any static hosting service:

#### Netlify
```bash
# Drag and drop the website folder to Netlify Drop
# Or use Netlify CLI:
netlify deploy --dir website --prod
```

#### Vercel
```bash
vercel --prod website
```

#### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repo settings
3. Select `website` folder as source

### Option 2: Traditional Web Host

1. Upload all files to your web server's public directory
2. Ensure the folder structure is preserved
3. Access via your domain

### Option 3: Local Testing

Open `website/index.html` directly in a browser, or use a local server:

```bash
# Python
cd website
python -m http.server 8000

# Node.js (http-server)
npx http-server website
```

## 🔧 Customization

### Update Download Link

In `index.html`, find the download button (around line 195):

```html
<a href="#" class="btn btn-primary btn-xlarge" id="downloadBtn">
```

Replace `href="#"` with your actual `.exe` download URL.

### Replace App Preview

Replace `assets/images/app-preview.svg` with your actual application screenshot.
Recommended size: 800×500px PNG or JPG.

### Update Version Information

In the pricing and download sections, update:
- Version number
- Release date
- File size
- SHA256 checksum

## 🎨 Color Theme

The website uses the exact same color palette as the desktop app:

```css
--accent:  #7f5af0;  /* Purple */
--green:   #2cb67d;  /* Success/Focus */
--danger:  #ef4565;  /* Distracted */
--bg:      #0d0d0f;  /* Dark background */
--surface: #16161a;  /* Cards */
```

## 📝 Content Notes

- The website declares v1.0 as **Free Forever**
- Windows-only download (matches your app)
- Features section highlights all app capabilities
- Legal pages (Privacy, Terms, EULA) are included

## 🔒 Security Notes

1. **Update checksum**: Replace the placeholder SHA256 in the download card with your actual file's checksum
2. **HTTPS**: For production, ensure your site uses HTTPS
3. **Download security**: Consider implementing signed downloads or code signing certificates

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

The website code itself is part of the Study Guardian project. See EULA for app licensing.

---

**Made with focus** • Study Guardian v1.0.0
