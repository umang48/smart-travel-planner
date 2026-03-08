# 🗺️ Smart Travel Itinerary Planner

A modern, futuristic React application for planning trips with interactive maps, drag-and-drop route optimization, intelligent travel calculations, and advanced trip management features.

## ✨ Features

### Core Features
- **Interactive Map**: Click anywhere on the map to add stops to your journey
- **Location Search**: Search for any location worldwide with autocomplete
- **Current Location**: Use GPS to add your current location
- **Drag & Drop**: Reorder stops by dragging them in the sidebar
- **Auto-Calculate**: Real-time distance and travel time calculations
- **Route Visualization**: See your route drawn on the map with numbered markers

### Advanced Features
- **Smart Route Optimization**: AI-powered nearest-neighbor algorithm to optimize your route
- **Reverse Route**: Flip your entire route with one click
- **Multiple Travel Modes**: Switch between driving, cycling, and walking with adjusted time estimates
- **Editable Stops**: Click edit to rename any stop
- **Stop Notes**: Add detailed notes to each stop for planning
- **Save/Load Trips**: Save multiple trips and load them anytime
- **Export/Import**: Export trips as JSON files and import them later
- **Auto-Save**: Your current trip is automatically saved to browser storage
- **Toggle Route Display**: Show/hide the route line on the map
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Glassmorphism design with smooth animations and gradients

### Travel Modes
- 🚗 **Driving**: 60 km/h average speed
- 🚴 **Cycling**: 20 km/h average speed
- 🚶 **Walking**: 5 km/h average speed

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🎯 How to Use

1. **Add Stops**: 
   - Click anywhere on the map to add a stop
   - Use the search bar to find specific locations
   - Click the GPS button to add your current location

2. **Manage Stops**:
   - Drag and drop stops to reorder them
   - Click the edit icon to rename stops
   - Click the notes icon to add detailed information
   - Click X to remove a stop

3. **Optimize Your Route**:
   - Click "Optimize" to automatically arrange stops for the shortest path
   - Click the reverse button to flip your route
   - Toggle route visibility with the eye icon

4. **Change Travel Mode**: 
   - Switch between driving, cycling, or walking to see updated travel times

5. **Save Your Trip**:
   - Click "Save" to store your trip with a custom name
   - Click the clock icon to view and load saved trips
   - Export trips as JSON files for backup
   - Import previously exported trips

6. **View Stats**: 
   - Check the statistics panel for total distance, estimated time, and stop count

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Lightning-fast build tool
- **React-Leaflet**: Interactive maps powered by Leaflet
- **@dnd-kit**: Modern drag-and-drop library
- **Lucide React**: Beautiful icon library
- **OpenStreetMap**: Free map tiles
- **Nominatim API**: Location search and geocoding

## 📦 Project Structure

```
smart-travel-planner/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # App header with branding
│   │   ├── Map.jsx             # Interactive map component
│   │   ├── Sidebar.jsx         # Itinerary sidebar with controls
│   │   └── StopItem.jsx        # Individual stop item with drag-and-drop
│   ├── utils/
│   │   └── calculations.js     # Distance and time calculations
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # App entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Features Breakdown

### Distance Calculation
Uses the Haversine formula to calculate accurate distances between GPS coordinates on Earth's surface.

### Route Optimization
Implements a nearest-neighbor algorithm that:
1. Keeps the first stop as the starting point
2. Finds the closest unvisited stop from the current position
3. Repeats until all stops are visited
4. Provides a good approximation of the shortest route

### Location Search
Integrates with Nominatim (OpenStreetMap's geocoding service) to:
- Search for any location worldwide
- Display autocomplete suggestions
- Support for addresses, landmarks, and coordinates

### Data Persistence
- Auto-saves current trip to browser localStorage
- Stores multiple saved trips with names and timestamps
- Export/import functionality for trip backup and sharing

### Responsive Design
- Desktop: Side-by-side layout with full-height map
- Mobile: Stacked layout with scrollable sections
- Touch-friendly controls for mobile devices

## 🌟 Future Enhancements

- Real-time traffic integration
- Weather forecasts for each stop
- Points of interest suggestions along the route
- Multi-day trip planning with accommodation
- Collaborative trip planning with sharing
- Integration with real routing APIs (Google Maps, Mapbox)
- Cloud sync for trips across devices
- Photo uploads for stops
- Budget tracking and expense management
- Print-friendly itinerary view

## �‍💻 Developer

This project was developed by **Umang Prajapati**.

- **Website**: [https://phptutorialpoints.in/](https://phptutorialpoints.in/)
- **GitHub Repository**: [https://github.com/umang48/smart-travel-planner](https://github.com/umang48/smart-travel-planner)

Feel free to reach out for questions or collaborations!

## �📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

---

Built with ❤️ using React and modern web technologies
