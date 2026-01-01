# Grid Lights 🎯

A fun and interactive grid-based game built with React and Tailwind CSS. Click boxes to light them up, and watch them reset in reverse order when you complete the grid!

## 🎮 Features

- **Interactive Grid**: Click boxes to turn them green
- **Click Order Tracking**: Each box displays the order number when clicked
- **Dynamic Grid Size**: Adjustable grid size from 0 to 100 boxes using a slider
- **Auto Reset Animation**: When all boxes are lit, they automatically turn white one by one in reverse order
- **Responsive Layout**: Maximum 10 boxes per row with automatic wrapping
- **Modern UI**: Clean and simple design with Tailwind CSS

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.19.0 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gridlights
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.2.2** - Build tool and dev server
- **Tailwind CSS 3.4.19** - Utility-first CSS framework
- **PostCSS & Autoprefixer** - CSS processing

## 🎯 How to Play

1. Use the slider to set your desired grid size (0-100 boxes)
2. Click on any white box to turn it green
3. Each box will show a number indicating the order it was clicked
4. When all boxes are green, they will automatically reset to white one by one in reverse order (last clicked first)
5. Repeat and enjoy!

## 📁 Project Structure

```
gridlights/
├── src/
│   ├── Gridlights.jsx    # Main game component
│   ├── App.jsx           # App wrapper component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles with Tailwind
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── postcss.config.js     # PostCSS configuration
```

## 🔧 Key Features Explained

### State Management
- `range`: Controls the grid size (0-100)
- `arr`: Array storing the color state of each box
- `store`: Array tracking the order of clicked boxes
- `isAnimating`: Ref to prevent multiple animations from running simultaneously

### Animation Logic
When all boxes turn green, the component:
1. Detects completion by counting green boxes
2. Iterates through the `store` array in reverse order
3. Turns each box white with a 1-second delay between each
4. Resets the store array after completion

## 🎨 Styling

The project uses Tailwind CSS for styling:
- Responsive grid layout with `grid-cols-10`
- Smooth transitions and hover effects
- Clean, modern UI with subtle shadows and borders

## 📝 License

This project is private and for personal/educational use.

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📧 Contact

For questions or suggestions, please open an issue in the repository.

---

**Enjoy playing Grid Lights!** ✨
