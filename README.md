# ☕ Coffee Shop App

A modern, feature-rich React Native mobile application for browsing and ordering coffee and coffee beans. Built with React Native, Redux Toolkit, and React Navigation.

![React Native](https://img.shields.io/badge/React_Native-0.80.1-61DAFB?style=flat&logo=react&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.11.2-764ABC?style=flat&logo=redux&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 📱 Features

- **Browse Coffee & Beans**: Explore a curated selection of coffee drinks and coffee beans
- **Smart Search**: Real-time search functionality to find your favorite coffee or beans
- **Favorites**: Save your favorite items for quick access
- **Shopping Cart**: Add items to cart with quantity management
- **Product Details**: View detailed information about each product including ratings, descriptions, and available sizes
- **Bottom Tab Navigation**: Intuitive navigation between Home, Favorites, and Cart screens
- **Redux State Management**: Efficient state management using Redux Toolkit
- **Responsive UI**: Beautiful dark-themed interface optimized for mobile devices

## 🛠️ Tech Stack

- **Framework**: React Native 0.80.1
- **State Management**: Redux Toolkit & React Redux
- **Navigation**: React Navigation (Bottom Tabs & Stack Navigator)
- **UI Components**: React Native core components
- **Icons & Images**: React Native SVG
- **Notifications**: React Native Simple Toast

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: >= 18.x
- **Yarn**: 1.22.22 or higher
- **React Native CLI**: Latest version
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **CocoaPods** (for iOS dependencies)

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd coffee-app
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

### Running the App

#### Android
```bash
yarn android
```

#### iOS
```bash
yarn ios
```

#### Start Metro Bundler (if not started automatically)
```bash
yarn start
```

## 📂 Project Structure

```
coffee-app/
├── src/
│   ├── assests/          # Images and SVG files
│   │   ├── images/       # PNG images for products and icons
│   │   └── svg/          # SVG icons
│   ├── components/       # Reusable components
│   │   ├── commonComponents/
│   │   │   ├── ButtonContainer.js
│   │   │   ├── CardComponent.js
│   │   │   └── HomeHeader.js
│   │   └── DetailPage/
│   │       └── DetailPage.js
│   ├── const/            # Constants and dummy data
│   │   └── dummyData.js
│   ├── navigation/       # Navigation configuration
│   │   └── homeStackNavigation.js
│   ├── screens/          # Screen components
│   │   ├── Home/
│   │   │   └── HomeScreen.js
│   │   ├── Favourite/
│   │   │   └── FavouriteScreen.js
│   │   └── Cart/
│   │       └── Cart.js
│   └── store/            # Redux store configuration
│       ├── store.js
│       └── slices/
│           ├── cartSlice.js
│           └── favouriteSlice.js
├── App.jsx               # Root component
├── index.js              # Entry point
└── package.json
```

## 🎨 Key Components

### Screens
- **HomeScreen**: Browse coffee and beans with search functionality
- **FavouriteScreen**: View and manage favorite items
- **Cart**: Review cart items and manage quantities
- **DetailPage**: View detailed product information

### Redux Slices
- **cartSlice**: Manages shopping cart state (add, remove, increment, decrement)
- **favouriteSlice**: Manages favorite items

### Navigation
- **Bottom Tab Navigator**: Main navigation with Home, Favorites, and Cart tabs
- **Stack Navigator**: Nested navigation for product details

## 🧪 Testing

Run the test suite:
```bash
yarn test
```

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `yarn start` | Start Metro bundler |
| `yarn android` | Run on Android device/emulator |
| `yarn ios` | Run on iOS device/simulator |
| `yarn lint` | Run ESLint |
| `yarn test` | Run Jest tests |

## 📦 Key Dependencies

- `@reduxjs/toolkit` - State management
- `react-redux` - React bindings for Redux
- `@react-navigation/native` - Navigation framework
- `@react-navigation/bottom-tabs` - Bottom tab navigation
- `@react-navigation/native-stack` - Stack navigation
- `react-native-svg` - SVG support
- `react-native-simple-toast` - Toast notifications

## 🎯 Features in Detail

### Shopping Cart
- Add items to cart with automatic quantity tracking
- Increment/decrement item quantities
- Remove items from cart
- Persistent cart state using Redux

### Favorites
- Mark items as favorites
- Quick access to favorite products
- Toggle favorite status

### Search
- Real-time search across coffee and beans
- Search by product name and description
- Instant filtered results

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Tooba**

## 🙏 Acknowledgments

- Coffee images and icons from the assets directory
- React Native community for excellent documentation
- Redux Toolkit for simplified state management

## 📞 Support

For support, please open an issue in the GitHub repository.

---

