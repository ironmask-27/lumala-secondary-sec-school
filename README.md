# Lumala Secondary School Official Website

Official institutional website for **Lumala Secondary School**, located in **Ilemela Ward, Ilemela Municipal Council, Mwanza Region, Tanzania** (NECTA Examination Centre: **S3280**).

## Technologies Used
- **HTML5** (Semantic markup & SEO metadata)
- **CSS3** (CSS Grid, Flexbox, responsive design, two-colour brand system)
- **Vanilla JavaScript (ES6+)** (No frameworks or build tools required)

## How to Open & Run
1. Navigate to the `lumala-secondary-website/` directory.
2. Double-click `index.html` or open it directly in any modern web browser (Chrome, Firefox, Safari, Edge).
3. No development server, package installation, or build step is required.

## How to Update School Information
All editable school information is centralized in `js/script.js` inside the `SCHOOL_CONFIG` object:
- **School Motto**: Update `SCHOOL_CONFIG.motto`
- **Student Population & Classrooms**: Update `SCHOOL_CONFIG.stats.totalStudents` and `SCHOOL_CONFIG.stats.totalClassrooms`
- **Contact Details**: Update `SCHOOL_CONFIG.contact.email` and `SCHOOL_CONFIG.contact.postalAddress`
- **NECTA Academic Results (CSEE & FTNA)**: Update `SCHOOL_CONFIG.academics.csee` and `SCHOOL_CONFIG.academics.ftna` with verified candidate counts, division distributions, pass rates, and GPAs.
- **Photographs**: Replace the placeholder SVGs in `images/` with authentic photographs of Lumala Secondary School and update `SCHOOL_CONFIG.gallery` if filenames change.
- **Logo & Brand Colours**: Replace `images/lumala-secondary-logo.svg` with the official school crest, and update `--primary-color` and `--secondary-color` in `css/style.css` once the official uniform colours are verified.
