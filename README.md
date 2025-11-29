# CARIVA - Premium Car Marketplace

> **Drive Your Dream, Trust CARIVA**  
> A production-ready car marketplace built with Next.js 14, TypeScript, and Tailwind CSS

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# 1. Clone repository
git clone https://github.com/yourusername/cariva.git
cd cariva

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# Edit .env.local with your database URL and API keys

# 4. Setup database
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed  # Optional: seed sample data

# 5. Start development server
npm run dev

# Visit http://localhost:3000
```

## 📋 Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/cariva

# Authentication
NEXTAUTH_SECRET=your-secret-key-minimum-32-characters
NEXTAUTH_URL=http://localhost:3000

# Cloudinary (Image Hosting)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your-preset

# WhatsApp Integration
NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890

# Admin Credentials (for first login)
ADMIN_EMAIL=admin@cariva.id
ADMIN_PASSWORD=admin123
```

## 🏗️ Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   ├── (public)/                 # Public routes
│   ├── admin/                    # Admin routes
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── layout/                   # Header, Footer, Navigation
│   ├── home/                     # Home page sections
│   ├── cars/                     # Car listing components
│   ├── admin/                    # Admin dashboard components
│   ├── common/                   # Reusable components
│   └── ui/                       # shadcn/ui components
├── hooks/                        # Custom React hooks
├── lib/                          # Utility functions & config
├── store/                        # Zustand state management
├── types/                        # TypeScript type definitions
└── styles/                       # Global CSS
```

## ✨ Features

### Public Features
- **🏠 Homepage** - Hero section, featured cars, brands, testimonials
- **🔍 Car Search** - Advanced filters (brand, price, transmission, location)
- **📋 Car Listing** - Grid/list view, sorting, pagination
- **📖 Car Details** - Gallery, specifications, reviews, pricing, similar cars
- **⚖️ Compare** - Compare up to 3 cars side-by-side
- **💰 Financing** - Credit calculator (8% flat, 12-60 month tenor)
- **📱 Sell Car** - Submit car for valuation
- **📧 Contact** - Contact form with location info
- **💬 WhatsApp** - Floating WhatsApp button for instant contact

### Admin Features
- **🔐 Authentication** - Secure login with NextAuth
- **📊 Dashboard** - Stats cards, charts, recent activity
- **🚗 Car Management** - Add, edit, delete cars with image upload
- **📋 Inquiry Management** - Track leads, update status, add notes
- **⭐ Review Management** - Approve/reject customer reviews

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, TypeScript |
| **Styling** | Tailwind CSS, Lucide Icons |
| **Backend** | Node.js, Next.js API Routes |
| **Database** | PostgreSQL, Prisma ORM |
| **Auth** | NextAuth.js, JWT |
| **Validation** | Zod |
| **State** | Zustand |
| **Images** | Cloudinary, Next.js Image |
| **Deployment** | Vercel (recommended) |

## 📚 Documentation

- [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) - Detailed implementation roadmap
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Comprehensive project status
- [README-STRUCTURE.md](./README-STRUCTURE.md) - Original project structure

## 🎨 Design System

### Color Palette
- **Primary**: `#3b82f6` (Blue - Trust, Professionalism)
- **Secondary**: `#f97316` (Orange - CTA, Urgency)
- **Success**: `#10b981` (Green - WhatsApp, Positive)
- **Neutral**: `#6b7280`, `#1f2937` (Grays)

### Responsive Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: ≥ 1024px

## 📱 API Documentation

### Public Endpoints

```http
# List Cars
GET /api/cars?brands=Toyota&minPrice=100000000&maxPrice=300000000&page=1&limit=12

# Calculate Credit
POST /api/calculate-credit
Body: { price: 150000000, dp: 30000000, tenor: 36 }

# Create Inquiry
POST /api/inquiries
Body: { type: "GENERAL", name, email, phone, message }
```

### Admin Endpoints
- `POST /api/cars` - Create car
- `PUT /api/cars/[id]` - Update car
- `DELETE /api/cars/[id]` - Delete car
- `GET /api/admin/stats` - Dashboard stats
- `GET /api/admin/inquiries` - List inquiries
- `PUT /api/admin/inquiries/[id]` - Update inquiry

## 🔐 Security Features

✅ **Input Validation** - Zod schemas for all forms  
✅ **SQL Injection Prevention** - Prisma parameterized queries  
✅ **Authentication** - NextAuth JWT sessions  
✅ **Environment Protection** - Secrets in .env.local  
✅ **Type Safety** - TypeScript strict mode  
✅ **CORS** - Configured for production  

## 📈 Performance

- **Image Optimization** - WebP, responsive sizes, lazy loading
- **Code Splitting** - Route-based automatic splitting
- **Caching** - Browser caching headers configured
- **Database** - Indexes on frequently queried fields
- **Bundle Size** - Minimal dependencies, efficient code

## 🧪 Testing

```bash
# Run linting
npm run lint

# Format code
npm run format

# Database
npm run prisma:generate    # Generate Prisma client
npm run prisma:migrate     # Run migrations
npm run prisma:seed        # Seed data
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Push to GitHub
git push origin main

# Deploy to Vercel
vercel deploy

# Set environment variables in Vercel dashboard
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD npm start
```

## 📊 Project Statistics

- **50+** TypeScript files
- **25+** React components
- **6** Database models
- **8** Validation schemas
- **15,000+** Lines of code
- **100%** Mobile responsive

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 💬 Support

- **Documentation**: Check [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
- **Issues**: Create GitHub issues for bugs
- **WhatsApp**: +62 812 3456 7890
- **Email**: info@cariva.id

## 🗺️ Roadmap

- [ ] Admin dashboard charts
- [ ] Advanced image gallery
- [ ] Mobile app (React Native)
- [ ] Payment integration (Stripe)
- [ ] Financing partner APIs
- [ ] Live chat support
- [ ] Notifications system
- [ ] Analytics dashboard
- [ ] Social media integration
- [ ] Multiple language support

## 📞 Contact

- **Website**: https://cariva.id
- **Email**: info@cariva.id
- **WhatsApp**: +62 812 3456 7890
- **Address**: Jl. Merdeka No. 123, Jakarta 12345, Indonesia

---

**Made with ❤️ by CARIVA Team**

Last Updated: January 2025
