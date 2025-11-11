# My Tasks - Task Management App

A simple and efficient task management application built with React, Ant Design, and Capacitor. This project fulfills Assignment Code 2 requirements for developing a mobile task management app with two main screens and persistent storage capabilities.

## Student Information

**Full Name:** Nguyen Huyen Trang  
**Student ID:** 22IT305  
**Class:** 22GIT1  
**Assignment Code:** 2

## Assignment Requirements Implementation

This application implements **Assignment Code 2** requirements:

### ✨ Required Features (As Per Assignment)

- **Main Screen**: Displays task list with ➕ button to add new tasks
- **Task Status**: Each task shows either ✅ (completed) or ⏳ (pending) status
- **Add Task Screen**: Input field for task name with "Save" button
- **Persistent Storage**: Uses Capacitor Plugin Storage to save task list
- **Task Completion**: Ability to mark tasks as completed
- **Data Persistence**: Tasks remain saved when reopening the app

### ✨ Additional Features

- **Visual Statistics**: Display count of completed and pending tasks
- **Task Management**: Delete unwanted tasks
- **Smart Sorting**: Pending tasks displayed first
- **Time Tracking**: Records creation and completion timestamps

### 🔧 Functionality

- **Add Tasks**: Enter task name and save to list
- **Mark Complete**: Click checkbox to toggle task status
- **Delete Tasks**: Remove unnecessary tasks
- **Smart Sorting**: Pending tasks displayed first
- **Time Tracking**: Records creation and completion time

### 📱 Cross-Platform

- **Progressive Web App (PWA)**: Install on any device
- **Mobile Ready**: Mobile app support with Capacitor for iOS and Android
- **Responsive Design**: Beautiful interface on all screen sizes

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **UI Framework**: Ant Design
- **Mobile Framework**: Capacitor
- **State Management**: React Hooks
- **Storage**: Capacitor Preferences (local storage)
- **State Management**: Custom hooks with useTasks

## How to Run the Application

### Prerequisites

- Node.js 16 or higher
- npm or yarn package manager
- For mobile development:
  - Android: Android Studio with Android SDK
  - iOS: Xcode 12+ (macOS only)

### Running on Web Browser

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

### Running on Mobile Devices

#### For Android:

1. **Build the web app:**

   ```bash
   npm run build
   ```

2. **Add Android platform (first time only):**

   ```bash
   npx cap add android
   ```

3. **Sync web assets to native project:**

   ```bash
   npx cap sync android
   ```

4. **Open in Android Studio:**

   ```bash
   npx cap open android
   ```

5. **Run on device/emulator from Android Studio:**
   - Click the "Run" button or press `Shift + F10`
   - Select your target device (physical device or emulator)

#### For iOS (macOS only):

1. **Build the web app:**

   ```bash
   npm run build
   ```

2. **Add iOS platform (first time only):**

   ```bash
   npx cap add ios
   ```

3. **Sync web assets to native project:**

   ```bash
   npx cap sync ios
   ```

4. **Open in Xcode:**

   ```bash
   npx cap open ios
   ```

5. **Run on device/simulator from Xcode:**
   - Select your target device or simulator
   - Click the "Run" button or press `Cmd + R`

## Project Structure

```
src/
├── components/           # React components
│   ├── TaskList.tsx         # Task list component
│   ├── AddTask.tsx          # Add task component
│   ├── TaskList.css         # Styles for TaskList
│   └── AddTask.css          # Styles for AddTask
├── hooks/               # Custom React hooks
│   └── useTasks.tsx         # Task management hook
├── types/               # TypeScript definitions
│   └── task.ts              # Task data type definitions
└── App.tsx              # Main app component
```

## Key Components

### 📝 TaskList (Main Screen)

The main screen displays:

- List of all tasks with status indicators
- Statistics for completed and pending tasks count
- Add new task button
- Checkboxes to mark tasks as complete
- Delete task buttons
- Creation and completion time display

### ➕ AddTask (Add New Task)

The add task screen features:

- Form to input task name
- Input validation (not empty, max 100 characters)
- Save and cancel buttons
- Tips for writing effective tasks
- Auto-navigation back to main screen after saving

### 🔧 useTasks Hook

Task management hook handles:

- Loading tasks from storage
- Adding new tasks
- Toggling task completion status
- Deleting tasks
- Task count statistics
- Auto-save to Capacitor Preferences

## Mobile Features

### 📱 Native Capabilities

- **Local Storage**: Data persisted on device with Capacitor Preferences
- **Offline Support**: App works completely offline
- **Native UI**: Smooth, native-feeling interface
- **Cross-platform**: Runs on both iOS and Android

### � Data Management

The app uses Capacitor Preferences for:

- Saving task list
- Maintaining data when closing/reopening app
- Syncing state between sessions
- Automatic backup on every change

## Usage Tips

1. **Add Tasks**: Tap the ➕ button to open the add task screen
2. **Mark Complete**: Click the checkbox next to task name
3. **View Status**: ✅ for completed, ⏳ for pending
4. **Delete Tasks**: Tap delete button and confirm
5. **Track Statistics**: View task counts in the header section

## Development

### Prerequisites

- Node.js 16+
- npm or yarn
- For mobile development:
  - iOS: Xcode 12+
  - Android: Android Studio with SDK 21+

### Development Setup

```bash
# Clone the repository
git clone <repository-url>
cd pomodoro_capacitor

# Install dependencies
npm install

# Start development server
npm start

# The app will be available at http://localhost:3000
```

### Building for Production

```bash
# Build web version
npm run build

# For mobile deployment:
# 1. Sync with native platforms
npx cap sync

# 2. Build for specific platform
npx cap build android  # For Android
npx cap build ios      # For iOS

# Or open in native IDEs for advanced building:
npx cap open android   # Opens Android Studio
npx cap open ios       # Opens Xcode
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [React](https://reactjs.org/)
- UI components by [Ant Design](https://ant.design/)
- Mobile capabilities by [Capacitor](https://capacitorjs.com/)
- Task management concept for productivity enhancement

## Demo

### Application Flow

1. **Main Screen**: View all tasks with completion status
2. **Add Task**: Simple form to add new tasks
3. **Task Management**: Toggle completion, delete unwanted tasks
4. **Persistent Data**: All tasks saved automatically

### Screenshots

<div align="center">

**Main Task List Interface**
![Task List](public/images/task-list-screenshot.png)

**Add New Task Screen**
![Add Task](public/images/add-task-screenshot.png)

**Task Management Features**
![Task Management](public/images/task-management-screenshot.png)

</div>
