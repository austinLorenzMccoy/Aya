# Aya - Voice Banking Frontend

A modern, multilingual voice-first banking application built with Next.js 15, React 19, and Tailwind CSS. Aya enables users to perform banking operations using their voice in multiple Nigerian languages including English, Yoruba, Hausa, Pidgin, and Igbo.

## 🌟 Features

### 🎤 Voice-First Banking
- **Natural Language Processing**: Speak naturally in your preferred language
- **Voice Commands**: "Send money to Tunde", "Buy airtime", "Check balance"
- **Voice Biometrics**: Secure authentication using voice recognition
- **OTP Fallback**: SMS backup for voice authentication failures

### 🌍 Multilingual Support
- **5 Languages**: English, Yoruba, Hausa, Pidgin, and Igbo
- **Dynamic Translation**: Real-time language switching
- **Cultural Adaptation**: Context-aware translations for banking terms
- **Persistent Settings**: Language preference saved across sessions

### 📱 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Glass Morphism**: Modern, elegant interface with glass effects
- **Dark/Light Theme**: Automatic theme detection with manual override
- **Accessibility**: WCAG compliant with keyboard navigation support

### 🏦 Banking Features
- **Account Overview**: Real-time balance and transaction history
- **Money Transfer**: Voice-activated peer-to-peer transfers
- **Airtime Purchase**: Quick mobile top-up with voice commands
- **Transaction History**: Detailed view of all financial activities
- **Security Settings**: Voice enrollment and privacy controls

## 🚀 Tech Stack

- **Framework**: Next.js 15.2.4
- **React**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Styling**: Tailwind CSS 4.1.14
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Package Manager**: pnpm
- **Deployment**: Netlify ready

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Setup
```bash
# Clone the repository
git clone https://github.com/austinLorenzMccoy/Aya.git
cd Aya/frontend

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:3000` (or next available port).

## 🛠️ Development

### Available Scripts
```bash
# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

### Project Structure
```
frontend/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard pages
│   ├── onboarding/        # User onboarding
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components (Radix UI)
│   └── language-selector.tsx
├── lib/                  # Utilities and contexts
│   ├── language-context.tsx
│   └── utils.ts
├── hooks/                # Custom React hooks
├── public/               # Static assets
└── styles/               # Global styles
```

### Language System
The application uses a centralized language system:

```typescript
// Supported languages
type Language = "en" | "yo" | "ha" | "pcm" | "ig"

// Usage in components
const { t, language, setLanguage } = useLanguage()
const translatedText = t("welcomeMessage")
```

### Adding New Languages
1. Add language code to `Language` type in `lib/language-context.tsx`
2. Add language object to `languages` array in `components/language-selector.tsx`
3. Add translations object to `translations` in `lib/language-context.tsx`
4. Update localStorage validation array

## 🎨 Design System

### Color Palette
- **Primary**: Orange gradient (`#d97706` to `#0fb69a`)
- **Secondary**: Teal (`#0fb69a`)
- **Accent**: Light orange (`#ffb86b`)
- **Background**: Glass morphism with backdrop blur

### Typography
- **Font**: Geist (system font fallback)
- **Headings**: Bold, large sizes for hierarchy
- **Body**: Medium weight, readable line heights

### Components
- **Glass Cards**: Semi-transparent with backdrop blur
- **Gradient Buttons**: Primary actions with hover effects
- **Voice Button**: Large, prominent microphone interface
- **Language Selector**: Dropdown with flag icons

## 🌐 Deployment

### Netlify (Recommended)
The project is configured for Netlify deployment:

```bash
# Build for production
pnpm build

# Deploy to Netlify
netlify deploy --prod --dir=.next
```

### Environment Variables
Create `.env.local` for local development:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Aya
```

### Build Configuration
- **Output**: Static export compatible
- **Images**: Unoptimized for Netlify compatibility
- **TypeScript**: Build errors ignored for development
- **ESLint**: Ignored during builds

## 🔧 Configuration Files

### `next.config.mjs`
```javascript
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },
}
```

### `netlify.toml`
```toml
[build]
  command = "pnpm build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"
```

## 📱 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Chrome Mobile 90+
- **Features**: ES2020, CSS Grid, Flexbox, CSS Custom Properties

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly across different languages
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Next.js recommended rules
- **Prettier**: Consistent code formatting
- **Conventional Commits**: Standardized commit messages

### Testing
- **Manual Testing**: Test all languages and voice features
- **Cross-browser**: Verify compatibility across browsers
- **Responsive**: Test on different screen sizes
- **Accessibility**: Keyboard navigation and screen readers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Author**: austinLorenzMccoy
- **Email**: chibuezeaugustine23@gmail.com
- **Repository**: https://github.com/austinLorenzMccoy/Aya

## 🙏 Acknowledgments

- **Radix UI**: For accessible component primitives
- **Tailwind CSS**: For utility-first styling
- **Next.js Team**: For the amazing React framework
- **Nigerian Language Community**: For translation assistance

## 📞 Support

For support, email chibuezeaugustine23@gmail.com or create an issue in the repository.

---

**Aya** - Making banking accessible through voice technology. 🎤🏦
