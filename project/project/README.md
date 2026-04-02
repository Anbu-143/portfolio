# Full Stack Developer Portfolio Website

A modern, professional, and ATS-friendly portfolio website for a Full Stack Developer specializing in MERN stack. Built with React, TypeScript, and Tailwind CSS.

## Features

### 1. Hero Section
- Professional introduction with role and tagline
- Profile image placeholder
- Resume download button
- Quick contact action button
- Social media links (GitHub, LinkedIn, Email)
- Statistics overview (projects, experience, dedication)

### 2. About Me
- Professional introduction highlighting full stack expertise
- MERN stack specialization
- Interest in AI-based applications
- Core values displayed as cards:
  - Clean Code
  - Performance
  - User-Focused Design
  - Excellence & Growth
- Inspirational quote section

### 3. Skills Section
- **Frontend Development**: HTML5, CSS3, JavaScript, React.js, Tailwind CSS, TypeScript
- **Backend Development**: Node.js, Express.js, MongoDB, SQL, RESTful APIs, Authentication
- **Tools & Technologies**: Git/GitHub, VS Code, Postman, NPM/Yarn, Webpack, Vite
- **Soft Skills**: Problem Solving, Team Collaboration, Communication, Attention to Detail, Adaptability, Time Management
- Technical proficiency progress bars with visual indicators

### 4. Projects Section
Showcases 4 featured projects with:
- **Attendance Management System** - Student attendance tracking with real-time notifications
- **Library Management System** - Complete library management with book cataloging and circulation
- **Legal AI Assistant** - AI-powered document analysis using machine learning
- **Portfolio Website** - Responsive portfolio with smooth animations

Each project card includes:
- Project title and description
- Technology stack tags
- Key features
- GitHub repository link
- Live demo link

### 5. Experience Section
Timeline-based experience showcase including:
- Full Stack Developer Intern (June 2023 - August 2023)
- Academic projects and team collaborations
- Self-projects and ongoing learning
- Key achievements for each experience
- Location and duration information

### 6. Education Section
- Bachelor of Technology (B.Tech) in Computer Science
- Academic achievements and GPA
- Professional certifications including:
  - Complete JavaScript Course
  - React - The Complete Guide
  - MongoDB Complete Developer Course
  - Full Stack Web Development Bootcamp

### 7. Contact Section
- Contact form (Name, Email, Subject, Message)
- Contact information:
  - Email address
  - Phone number
  - Location
- Social media links
- Professional networking options
- Response time indicator

## Design Features

### Visual Design
- **Dark Theme**: Professional dark color scheme with slate and gradient accents
- **Color Palette**: Blue and cyan gradient accents on dark background
- **Typography**: Clean, readable sans-serif fonts with proper hierarchy
- **Spacing**: Consistent 8px-based spacing system

### Animations & Interactions
- Smooth fade-in animations on page load
- Hover effects on interactive elements
- Gradient animations on buttons and links
- Translate effects on hover (cards lift slightly)
- Scroll-triggered animations
- Smooth scroll navigation
- Progress bars with smooth transitions

### Responsive Design
- **Mobile-First Approach**: Optimized for all screen sizes
- **Desktop**: Multi-column layouts, full navigation bar
- **Tablet**: Adjusted spacing and layouts
- **Mobile**: Single column, hamburger menu, optimized touch targets
- Breakpoints at 768px and 1024px

### Navigation
- Fixed navigation bar with current section highlighting
- Smooth scroll navigation between sections
- Mobile hamburger menu for smaller screens
- Scroll-to-top button (appears after scrolling 300px)
- Active section indicator

## Technical Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom configurations
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Animations**: CSS transitions and Tailwind animations

## Key Components

1. **App.tsx** - Main application component with navigation and routing
2. **Hero.tsx** - Hero section with introduction and CTA
3. **About.tsx** - About me section with values
4. **Skills.tsx** - Skills and proficiency showcase
5. **Projects.tsx** - Featured projects showcase
6. **Experience.tsx** - Experience and internship timeline
7. **Education.tsx** - Education and certifications
8. **Contact.tsx** - Contact form and information

## Getting Started

### Installation

```bash
npm install
```

### Development

The development server starts automatically. The application will be available at the local development URL.

### Building

```bash
npm run build
```

Generates optimized production build in the `dist` folder.

## Customization Guide

### Update Personal Information

Edit the following components to add your details:

**Hero Section (src/components/Hero.tsx)**
- Change name and tagline
- Update resume URL
- Add social media links
- Update statistics

**About Section (src/components/About.tsx)**
- Modify introduction text
- Update professional description

**Skills Section (src/components/Skills.tsx)**
- Add/remove skills in each category
- Update proficiency percentages

**Projects Section (src/components/Projects.tsx)**
- Add your projects with descriptions
- Update technology stack
- Add GitHub and live demo URLs

**Experience Section (src/components/Experience.tsx)**
- Add internship details
- Include academic projects
- Document achievements

**Education Section (src/components/Education.tsx)**
- Update degree and institution
- Add certifications
- Include GPA and year

**Contact Section (src/components/Contact.tsx)**
- Update email and phone
- Modify social media links
- Update location

### Customizing Colors

The portfolio uses a blue-cyan gradient theme. To change colors:

1. Edit Tailwind classes (e.g., `from-blue-400` to your preferred color)
2. Update gradient stops
3. Modify hover states
4. Adjust border colors and backgrounds

## ATS Optimization

The portfolio is optimized for Applicant Tracking Systems (ATS):

- Semantic HTML structure
- Clean, readable text hierarchy
- Proper heading hierarchy (H1, H2, H3)
- Structured data for skills and experience
- Standard formatting for dates and information
- Accessible form elements
- High contrast text

## Performance

- Optimized bundle size: ~184KB (uncompressed)
- Gzip compression: ~55KB
- Fast page load times
- Smooth animations at 60 FPS
- Lazy-loaded components
- Optimized image assets

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML markup
- ARIA labels where needed
- Keyboard navigation support
- Color contrast ratios meet WCAG standards
- Form inputs are properly labeled
- Focus states on interactive elements

## Future Enhancements

Potential improvements:
- Dark/Light theme toggle
- Multiple language support
- Blog section
- Case studies for projects
- Testimonials section
- Download portfolio as PDF
- Integration with Supabase for contact form backend

## License

This portfolio template is open source and available for personal and commercial use.

## Support

For issues or customization questions, refer to the component files or update the content directly in the respective component files.

---

Built with React, TypeScript, and Tailwind CSS for a modern, professional online presence.
