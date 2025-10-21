# hng-frontend-task

# Portfolio Project

A semantic, accessible, and responsive multi-page portfolio website built with vanilla HTML, CSS, and JavaScript. This project demonstrates modern frontend best practices including semantic HTML5, accessibility features, form validation, and responsive design.

## 📁 Project Structure

```
hng-task-1-frontend/
├── index.html          # Profile card page
├── aboutme.html        # About Me page
├── contactus.html      # Contact Us page
├── styles.css          # All styling for pages and responsive design
├── data.js             # Profile data
├── script.js           # JavaScript logic and DOM manipulation
├── contactpage.js      # Contact form logic
├── images/             # Local image assets
│   └── trust-img.jpg      # Profile picture
└── README.md           # This file
```

### Installation

1. **Clone or download this repository**

   ```bash
   git clone <your-repo-url>
   cd profile-card
   ```

2. **Add your profile image**

   - Place your profile picture in the `images/` folder
   - Make sure the image name matches the `src` path in `data.js`

3. **Customize your profile data**
   - Open `data.js`
   - Update your name, bio, social links, hobbies, and dislikes

## Running Locally

### Option 1: Direct File Opening

1. Navigate to the project folder
2. Double-click `index.html`
3. The page will open in your default browser

### Option 2: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The page will open at `http://127.0.0.1:5500`

## Customization Guide

### Update Profile Information

Edit `data.js`:

```javascript
const profileData = {
  name: "Your Name",
  bio: "Your bio here...",
  avatar: {
    src: "images/your-image.jpg",
    alt: "Description of your image",
  },
  socialLinks: [
    {
      network: "twitter",
      url: "https://twitter.com/yourusername",
      icon: "🐦", // or SVG code
      label: "Twitter",
    },
    // Add more links...
  ],
  hobbies: ["Your hobby 1", "Your hobby 2"],
  dislikes: ["Your dislike 1", "Your dislike 2"],
};
```

### Add More Social Links

Just add a new object to the socialLinks array in data.js - the JavaScript will automatically render it!

**Built with ❤️ for HNG Internship by Trust Adekoye**
