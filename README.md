# Beautiful Calendar 📅

A modern, responsive calendar application built with React, featuring event management, conflict detection, and a beautiful UI inspired by Google Calendar.

![Calendar Preview](https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&auto=format&fit=crop&q=60)

## ✨ Features

- **📅 Modern Calendar Interface**: Clean, intuitive design with month navigation
- **🎯 Event Management**: Display events with time, color coding, and details
- **⚠️ Conflict Detection**: Automatically detects and highlights scheduling conflicts
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🎨 Beautiful UI**: Glassmorphism effects, smooth animations, and modern styling
- **🔍 Event Details**: Click events to view detailed information in a modal
- **📊 Visual Indicators**: Today highlighting, conflict badges, and intuitive icons

## 🚀 Quick Start with Docker (Recommended for Windows)

### Prerequisites
- Docker Desktop for Windows
- Git (optional, for cloning)

### 1. Clone or Download the Project
```bash
# If you have Git installed
git clone <your-repo-url>
cd beautiful-calendar

# Or download and extract the ZIP file
```

### 2. Build and Run with Docker
```bash
# Build and run the application
docker-compose up --build

# Or run in detached mode
docker-compose up --build -d
```

### 3. Access the Application
Open your browser and navigate to: `http://localhost:3000`

### 4. Stop the Application
```bash
# If running in detached mode
docker-compose down

# If running in foreground, press Ctrl+C
```

## 🛠️ Alternative Setup (Local Development)

If you prefer to run locally without Docker:

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
beautiful-calendar/
├── public/
├── src/
│   ├── components/
│   │   ├── Calendar.jsx          # Main calendar component
│   │   └── EventModal.jsx        # Event details modal
│   ├── data/
│   │   └── events.json          # Static events data
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # Application entry point
│   └── index.css               # Global styles with Tailwind
├── Dockerfile                  # Docker configuration
├── docker-compose.yml         # Docker Compose configuration
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── vite.config.js            # Vite build configuration
└── README.md                 # This file
```

## 🎨 Design Features

### Visual Design
- **Glassmorphism UI**: Modern frosted glass effects with backdrop blur
- **Gradient Backgrounds**: Beautiful color gradients throughout the interface
- **Smooth Animations**: Hover effects, modal transitions, and micro-interactions
- **Color-Coded Events**: Each event has its own color for easy identification

### User Experience
- **Intuitive Navigation**: Easy month navigation with clear visual feedback
- **Conflict Visualization**: Red indicators show scheduling conflicts
- **Event Interactions**: Click events to see detailed information
- **Responsive Layout**: Adapts seamlessly to different screen sizes

### Technical Highlights
- **Date Management**: Uses `date-fns` for robust date handling
- **State Management**: React hooks for efficient state management
- **Component Architecture**: Modular, reusable components
- **Performance Optimized**: Memoized calculations and efficient rendering

## 📊 Event Data Format

Events are stored in `src/data/events.json` with the following structure:

```json
{
  "id": 1,
  "title": "Daily Standup",
  "date": "2025-08-07",
  "startTime": "09:00",
  "endTime": "09:30",
  "color": "#f6be23",
  "description": "Daily team standup meeting"
}
```

### Event Properties
- `id`: Unique identifier
- `title`: Event name
- `date`: Date in YYYY-MM-DD format
- `startTime`: Start time in HH:MM format (24-hour)
- `endTime`: End time in HH:MM format (24-hour)
- `color`: Hex color code for event styling
- `description`: Optional event description

## 🔧 Configuration

### Environment Variables
The application runs in production mode when dockerized. No additional environment variables are required.

### Customization
- **Colors**: Modify theme colors in `tailwind.config.js`
- **Events**: Update `src/data/events.json` to add/modify events
- **Styling**: Customize CSS in `src/index.css`

## 🚀 Deployment Options

### GitHub Pages
1. Build the project: `npm run build`
2. Deploy the `dist` folder to GitHub Pages
3. Update `vite.config.js` base path if needed

### Netlify
1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Docker Deployment
```bash
# Build for production
docker build -t beautiful-calendar .

# Run the container
docker run -p 3000:3000 beautiful-calendar
```

## 🧪 Testing the Application

### Features to Test
1. **Month Navigation**: Use left/right arrows to navigate months
2. **Event Display**: Verify events appear on correct dates
3. **Conflict Detection**: Check for red conflict indicators
4. **Event Details**: Click events to open detailed modal
5. **Today Highlighting**: Confirm current date is highlighted
6. **Responsive Design**: Test on different screen sizes

### Sample Data
The application includes sample events for August 2025, including:
- Daily meetings and standups
- Weekly catchups and reviews
- Intentional conflicts to demonstrate conflict detection

## 🎯 Technical Implementation

### Key Libraries
- **React 18**: Modern React with hooks and functional components
- **date-fns**: Lightweight, modular date utility library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful, customizable icons
- **Vite**: Fast build tool and development server

### Browser Support
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- IE: Not supported (modern browsers only)

### Performance Features
- **Memoized Calculations**: Calendar days and events are memoized
- **Efficient Rendering**: Only re-renders when necessary
- **Optimized Assets**: Vite handles asset optimization
- **Lazy Loading**: Components load efficiently

## 🤝 Contributing

Feel free to submit issues and pull requests to improve the application!

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📜 License

This project is open source and available under the MIT License.

## 🎉 Acknowledgments

- Design inspiration from modern calendar applications
- Icons by Lucide React
- Styling powered by Tailwind CSS
- Date handling by date-fns library

---

**Enjoy your beautiful calendar experience! 🎊**