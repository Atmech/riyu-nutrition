# Riyu Nutrition - Clinical Nutritionist Website

A modern, responsive website for Dr. Ayesha Ansari, Clinical Nutritionist, built with Next.js 15, TypeScript, and Tailwind CSS.

## 🌟 Features

- **Modern Design**: Clean, minimal, wellness-focused design with pastel gradients
- **Responsive**: Mobile-first design that works perfectly on all devices
- **Smooth Animations**: Subtle fade-in, hover effects, and smooth transitions
- **Sticky Navigation**: Smooth scroll navigation with sticky header
- **Reusable Components**: Modular component architecture for easy maintenance
- **Centralized Data**: All content stored in `/data` files for easy updates
- **Accessibility**: Focus states, semantic HTML, and keyboard navigation

## 🎨 Design System

### Color Palette
- **Peach**: Soft peach tones for warmth and approachability
- **Mint**: Fresh mint green for health and wellness
- **Lavender**: Calming lavender for trust and professionalism
- **Sky Blue**: Clear sky blue for clarity and openness

### Gradients
- `gradient-peach`: Peach to lavender gradient
- `gradient-mint`: Mint to sky blue gradient
- `gradient-lavender`: Lavender to peach gradient
- `gradient-sky`: Sky blue to mint gradient
- `gradient-warm`: Warm combination gradient
- `gradient-cool`: Cool combination gradient
- `gradient-sunset`: Sunset-inspired gradient

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── About.tsx            # About Dr. Ayesha section
│   ├── BestPractices.tsx    # Nutrition tips section
│   ├── Blog.tsx             # Blog preview section
│   ├── BlogCard.tsx         # Reusable blog card component
│   ├── CalendlyEmbed.tsx    # Consultation booking component
│   ├── Contact.tsx           # Contact information section
│   ├── ContactForm.tsx      # Contact form component
│   ├── Footer.tsx           # Site footer
│   ├── Hero.tsx             # Hero/landing section
│   ├── Navbar.tsx           # Navigation component
│   ├── Payments.tsx          # Payment options section
│   ├── SectionWrapper.tsx   # Reusable section wrapper
│   ├── ServiceCard.tsx      # Service card component
│   └── Services.tsx         # Services section
└── data/
    ├── about.ts             # About section content
    ├── bestPractices.ts     # Nutrition tips data
    ├── blog.ts              # Blog posts data
    ├── contact.ts           # Contact information
    └── services.ts          # Services data
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd riyu-nutrition
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Sections

1. **Navbar** - Sticky navigation with smooth scroll links
2. **Hero** - Brand introduction with CTA buttons and stats
3. **About** - Dr. Ayesha's introduction, credentials, and achievements
4. **Services** - 4 service cards with detailed descriptions
5. **Best Practices** - 8 nutrition tips with icons
6. **Blog** - 3 placeholder blog cards (Coming Soon)
7. **Consultation** - Calendly integration for booking
8. **Payments** - Payment methods and QR code placeholder
9. **Contact** - Contact form and business information
10. **Footer** - Quick links and copyright information

## 🛠️ Customization

### Updating Content
All content is centralized in the `/data` directory:
- Edit `about.ts` to update Dr. Ayesha's information
- Modify `services.ts` to change service offerings
- Update `bestPractices.ts` for nutrition tips
- Change `contact.ts` for contact information

### Styling
- Colors and gradients are defined in `tailwind.config.ts`
- Global styles and animations are in `globals.css`
- Component-specific styles use Tailwind utility classes

### Adding New Sections
1. Create a new component in `/components`
2. Add content data in `/data` if needed
3. Import and add to `page.tsx`
4. Update navigation in `Navbar.tsx`

## 🔧 Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Calendly** - Appointment booking integration
- **Custom Animations** - CSS keyframes and transitions

## 📄 License

© 2025 Riyu Nutrition. All rights reserved.

## 👩‍⚕️ About Dr. Ayesha Ansari

Dr. Ayesha Ansari is a dedicated Clinical Nutritionist with over 8 years of experience helping individuals achieve optimal health through personalized nutrition plans. She specializes in evidence-based nutritional therapy, chronic disease management, and preventive healthcare.

### Credentials
- Master's in Clinical Nutrition
- Certified Functional Medicine Practitioner
- Registered Dietitian (RD)
- Member of Academy of Nutrition and Dietetics

---

Built with ❤️ for better health and wellness.