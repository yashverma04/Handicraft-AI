# 🚀 Handicraft Project - Setup & Run Guide

## Project Structure
```
Handicraft/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   └── Handicraft.jsx
│   ├── styles/
│   │   └── Handicraft.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.jsx
│   └── index.css
├── package.json
└── .gitignore
```

## Step 1: Install Dependencies

Apne terminal/command prompt mein jaao project folder ke andar:

```bash
cd c:\Users\yash.verma\Desktop\Handicraft
```

Ab npm dependencies install karo:

```bash
npm install
```

Ye script run hoga approximately 2-5 minutes mein (internet speed pe depend karta hai).

## Step 2: Start the Project

Dependencies install hone ke baad, iss command se project start karo:

```bash
npm start
```

Ye automatically browser mein khul jayega:
- **URL**: http://localhost:3000

## Step 3: Project Structure Explain

### Main Files:
- **src/App.jsx** - Main React App component with routing
- **src/pages/Handicraft.jsx** - Handicraft page component
- **src/styles/Handicraft.css** - All styling
- **public/index.html** - HTML entry point
- **package.json** - Project dependencies & scripts

## Available Scripts

### Development Mode
```bash
npm start
```
Browser mein live reload ke saath run hoga.

### Production Build
```bash
npm build
```
Production-ready files `/build` folder mein banenge.

### Test (Optional)
```bash
npm test
```

## Required Dependencies

ye sab automatically install ho jayega:
- ✅ React 18.2.0
- ✅ React Router DOM 6.15.0
- ✅ FontAwesome Icons
- ✅ React Scripts

## Troubleshooting

### Error: "npm not found"
- Node.js install karo: https://nodejs.org/

### Port 3000 already in use
```bash
npm start -- --port 3001
```

### Module not found
```bash
npm install --save-dev react-scripts
```

### Clear Cache
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

## Next Steps

Ye pages abhi placeholder hain, aap inhe customize kar sakte ho:
- `/RequestForDemo` - Demo request page
- `/ContactUs` - Contact page

## Notes

- Hot reload enabled hai (file save karne se automatically refresh hoga)
- Header & Footer placeholder components hain (customize kare)
- CSS fully responsive hai

Happy Coding! 🎉
