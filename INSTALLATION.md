# 📦 Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

## Quick Installation

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required dependencies:
- react & react-dom (v18.3.1)
- react-leaflet (v4.2.1)
- leaflet (v1.9.4)
- @dnd-kit packages (core, sortable, utilities)
- lucide-react (v0.344.0)
- vite & @vitejs/plugin-react (dev dependencies)

### Step 2: Start Development Server

```bash
npm run dev
```

The app will start at `http://localhost:3000` and automatically open in your browser.

### Step 3: Start Planning!

Click on the map to add your first stop and start planning your trip!

## Build for Production

To create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, Vite will automatically use the next available port (3001, 3002, etc.)

### Installation Errors

If you encounter installation errors:

1. **Clear npm cache**:
   ```bash
   npm cache clean --force
   ```

2. **Delete node_modules and reinstall**:
   ```bash
   rmdir /s /q node_modules
   del package-lock.json
   npm install
   ```

3. **Update npm**:
   ```bash
   npm install -g npm@latest
   ```

### Map Not Loading

If the map doesn't load:
- Check your internet connection (map tiles are loaded from OpenStreetMap)
- Check browser console for errors
- Try clearing browser cache

### Location Search Not Working

If location search isn't working:
- Ensure you have an internet connection
- The app uses Nominatim API which is free but has rate limits
- Wait a few seconds between searches

## Browser Compatibility

The app works best on modern browsers:
- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Opera (v76+)

## System Requirements

- **RAM**: 4GB minimum (8GB recommended)
- **Storage**: 500MB for node_modules
- **Internet**: Required for map tiles and location search

## Development Tips

### Hot Module Replacement (HMR)

Vite provides instant HMR. Changes to your code will reflect immediately without full page reload.

### VS Code Extensions (Recommended)

- ES7+ React/Redux/React-Native snippets
- ESLint
- Prettier
- Auto Rename Tag

### Environment Variables

Create a `.env` file in the root directory if you need custom configuration:

```env
VITE_MAP_CENTER_LAT=40.7128
VITE_MAP_CENTER_LNG=-74.0060
VITE_MAP_ZOOM=12
```

## Next Steps

1. Read [QUICKSTART.md](QUICKSTART.md) for usage guide
2. Check [FEATURES.md](FEATURES.md) for complete features list
3. Review [README.md](README.md) for detailed documentation

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the browser console for errors
3. Ensure all dependencies are installed correctly
4. Try with a fresh installation

## Success Indicators

You'll know the installation was successful when:
- ✅ No errors in terminal during `npm install`
- ✅ Dev server starts without errors
- ✅ Browser opens automatically to localhost:3000
- ✅ You see the purple gradient header "Smart Travel Planner"
- ✅ Map loads with OpenStreetMap tiles
- ✅ You can click on the map to add stops

---

**Ready to start?** Run `npm install` and then `npm run dev`! 🚀
