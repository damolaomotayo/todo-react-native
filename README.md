# Task Manager - React Native To-Do List App

A beautiful and feature-rich to-do list application built with React Native and Expo. This app allows users to manage their daily tasks with a clean, modern interface and persistent local storage.

## Features

- ✅ Add new tasks with input validation
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks with confirmation
- ✅ Automatic sorting (incomplete tasks first, completed at bottom)
- ✅ Persistent storage using AsyncStorage
- ✅ Beautiful animations and micro-interactions
- ✅ Progress tracking with completion percentage
- ✅ Responsive design for all screen sizes
- ✅ Clean settings screen with data management

## Requirements

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Emulator (for Android development)
- For web: Any modern web browser

## Installation & Setup

1. **Clone the repository** (or extract the provided code)
   ```bash
   cd task-manager-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Run on your preferred platform**
   - **iOS**: Press `i` in the terminal or scan QR code with iPhone Camera
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal or open the provided localhost URL

## Running the Application

### Development Mode
```bash
npm run dev
```
This starts the Expo development server. You can then:
- Press `i` to run on iOS Simulator
- Press `a` to run on Android Emulator  
- Press `w` to run in web browser
- Scan the QR code with Expo Go app on your mobile device

### Building for Production
```bash
npm run build:web
```
This creates an optimized production build for web deployment.

## Docker Deployment

### Building the Docker Image
```bash
docker build -t task-manager-app .
```

### Running the Docker Container
```bash
docker run -p 8081:8081 task-manager-app
```

The application will be available at `http://localhost:8081`

### Docker Compose (Optional)
```bash
docker-compose up
```

## Project Structure

```
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx        # Tab navigation layout
│   │   ├── index.tsx          # Main todo list screen
│   │   └── settings.tsx       # Settings screen
│   ├── _layout.tsx            # Root layout
│   └── +not-found.tsx         # 404 screen
├── components/
│   ├── AddTodoInput.tsx       # Task input component
│   ├── TodoItem.tsx           # Individual task component
│   ├── EmptyState.tsx         # Empty list placeholder
│   └── TodoStats.tsx          # Progress statistics
├── types/
│   └── todo.ts                # TypeScript definitions
├── hooks/
│   └── useFrameworkReady.ts   # Framework initialization
└── README.md
```

## Data Persistence

The application uses AsyncStorage for local data persistence:
- All tasks are automatically saved when added, modified, or deleted
- Data persists across app restarts and device reboots
- No internet connection required
- Single-device storage (data not synced across devices)

## Storage Key
Tasks are stored under the key `@todos` in AsyncStorage.

## Technical Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Storage**: AsyncStorage for persistence
- **Icons**: Lucide React Native
- **TypeScript**: Full type safety
- **Animations**: React Native Reanimated

## App Features Detail

### Main Todo Screen
- Clean, modern interface with task cards
- Add new tasks with validation (max 100 characters)
- Mark tasks complete with satisfying animations
- Delete tasks with confirmation dialog
- Progress bar showing completion percentage
- Automatic sorting (incomplete → completed)

### Settings Screen
- Clear all tasks functionality
- App information and version
- Storage information display

## Performance Optimizations

- Efficient FlatList rendering for large task lists
- Optimized re-renders with proper key props
- Minimal AsyncStorage operations
- Smooth animations using native drivers

## Browser Compatibility

When running on web, the app is compatible with:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `expo start --clear`
2. **iOS Simulator not opening**: Ensure Xcode is installed and iOS Simulator is available
3. **Android emulator issues**: Verify Android Studio setup and emulator configuration
4. **Web not loading**: Check if port 8081 is available

### Storage Issues
- If tasks don't persist, check device storage permissions
- Clear app data from device settings if experiencing corruption

## Development

### Adding New Features
1. Create components in `/components` directory
2. Add new screens in `/app` directory following expo-router conventions
3. Update types in `/types` directory
4. Test on multiple platforms

### Code Style
- Use TypeScript for all components
- Follow React Native best practices
- Use StyleSheet.create for styling
- Implement proper error handling

## Support

For issues related to:
- **Expo**: Visit [Expo Documentation](https://docs.expo.dev/)
- **React Native**: Visit [React Native Documentation](https://reactnative.dev/)
- **AsyncStorage**: Visit [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)