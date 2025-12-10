# Desktop IDS Landing Page

A professional, modern landing page for the Desktop IDS (Intrusion Detection System) application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern dark theme with purple/pink gradients
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🔍 Automatic OS detection (Windows, Linux, macOS)
- ⚡ Smooth animations and hover effects
- 🎯 SEO optimized
- 🎭 Component-based architecture

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
leandingPage/
├── app/
│   ├── layout.tsx       # Root layout with SEO metadata
│   ├── page.tsx         # Main landing page
│   └── globals.css      # Global styles and Tailwind directives
├── components/
│   ├── Hero.tsx         # Hero section with CTA
│   ├── Features.tsx     # Features grid section
│   ├── HowItWorks.tsx   # How it works section
│   ├── Download.tsx     # Download section with OS detection
│   └── Footer.tsx       # Footer with links
├── hooks/
│   └── useOperatingSystem.ts  # OS detection hook
├── public/
│   └── downloads/       # Place your .exe and .AppImage files here
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Adding Download Files

Place your distribution files in the `public/downloads/` directory:

- `Desktop-IDS-Windows.exe`
- `Desktop-IDS-Linux.AppImage`

The download links will automatically point to these files.

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Content

Edit the component files in the `components/` directory to update:
- Feature descriptions
- How it works steps
- Footer links
- Hero messaging

### SEO

Update metadata in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Title',
  description: 'Your Description',
  // ...
};
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - For OS detection and state management

## License

All rights reserved.

## Support

For issues and questions, please visit our [GitHub repository](https://github.com).
# Desktop_IDS
