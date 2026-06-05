# MobiMarket - React App

Pakistan's #1 Phone Marketplace - Buy & Sell Mobile Phones Online

## Project Structure

```
mobimarket/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── App.jsx             # Main application component
│   ├── index.js            # Entry point
│   └── components/         # Component folder (for future expansion)
├── package.json            # Dependencies and scripts
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "New folder (5)"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Available Scripts

- **`npm start`** - Runs the app in development mode
- **`npm build`** - Builds the app for production
- **`npm test`** - Runs tests
- **`npm eject`** - Ejects from Create React App (one-way operation)

## Features

- **Browse Phones** - Search and filter through 1000+ verified phone listings
- **User Modes** - Buyer, Seller, Admin, and Guest modes
- **Authentication** - Sign up/Login with identity verification
- **Messaging** - Chat with sellers in real-time
- **Wishlist** - Save your favorite phones
- **Shopping Cart** - Add phones to cart
- **Dark/Light Theme** - Toggle between dark and light modes
- **Location Services** - Find nearby sellers on interactive map
- **Brand Filtering** - Browse by phone brands
- **Responsive Design** - Works on all devices

## Technology Stack

- **React 18** - UI framework
- **Lucide React** - Icon library
- **Inline CSS** - Styling with inline styles

## File Organization

- **App.jsx** - Contains all components (SVG assets, helpers, data, theme, tabs, main app)
  - SVG Assets: MobiMarketLogo, SunIcon, MoonIcon, BuyerIllustration, SellerIllustration, PhoneMock
  - Constants: BRAND_META, BRANDS, ALL_PHONES, HERO
  - Theme: T() function for dark/light mode
  - Helper Functions: Field, Toggle, SettingRow
  - Widgets: MapWidget, ChatTab, WishlistTab, ProfileTab, HomeTab
  - Screens: SplashScreen, LoginScreen, VerifyScreen, MainApp

## Key Components

### Main Screens
1. **Splash Screen** - Mode selection (Buyer, Seller, Admin, Guest)
2. **Login Screen** - Authentication with sign in/sign up tabs
3. **Verify Screen** - Identity verification with ID upload and face scan
4. **Home Screen** - Main app with navigation tabs

### Tabs
1. **Home** - Browse phones, hero carousel, brand filter, search
2. **Chat** - Real-time messaging with sellers
3. **Wishlist** - Saved phones list
4. **Profile** - User profile, settings, preferences

## Customization

To modify the app:
1. Edit `src/App.jsx` for component logic and styling
2. Update `public/index.html` for meta tags and title
3. Modify `package.json` for dependencies

## Notes

- The original code structure has been preserved as requested
- No code changes were made, only reorganized into a proper React project structure
- All state management is handled with React hooks (useState, useEffect, useRef)
- Inline CSS is used throughout for styling

## License

This project is part of MobiMarket - Pakistan's leading phone marketplace.
