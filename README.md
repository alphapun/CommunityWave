# CommunityWave: Kerala Community in Australia

![CommunityWave Logo](https://via.placeholder.com/150)

## Project Description

**CommunityWave** is a mobile application designed to connect and empower the Kerala community residing in Australia. The app provides a dedicated platform for Malayalis to network, discover local opportunities, find traditional restaurants, and stay informed about community events. It aims to be a central hub for the diaspora, fostering a sense of belonging and mutual support.

## Features

-   **Onboarding & Access Control:** A secure onboarding process that confirms user identity as a Malayali in Australia. Includes an optional biometric authentication for quick and secure access.
-   **Community Connect:** A social networking feature allowing users to discover and connect with other Malayalis based on their location, hometown district in Kerala, and interests.
-   **Job Discovery:** A swiping interface for finding job opportunities, with key details like job type, location, and visa sponsorship availability.
-   **Restaurant Finder:** A search and filter-enabled directory of Kerala and South Indian restaurants across Australia, with information on distance, cost, and user ratings.
-   **Event Hub:** A centralized calendar for discovering and managing community events, cultural programs, and gatherings.
-   **User Profiles:** Personal profiles where users can showcase their details, connect with others, and manage their preferences.

## Technologies Used

-   **React Native:** The primary framework for building the cross-platform mobile application.
-   **Expo:** The development toolchain used to build and run the app, simplifying setup and deployment.
-   **React Navigation:** Handles all navigation within the app, including the stack and tab navigators.
-   **Hermes Engine:** The JavaScript engine used for optimized performance on Android and iOS.
-   **AsyncStorage:** Persistent storage for managing app state like first launch and user preferences.
-   **Expo Local Authentication:** Manages biometric authentication (Face ID/Touch ID) for secure access.
-   **React Native Vector Icons (Feather):** Provides a comprehensive set of icons used throughout the user interface.

## Installation and Setup

To get a local copy of this project up and running, follow these simple steps.

### Prerequisites

-   Node.js (LTS version recommended)
-   npm or yarn
-   Expo Go app installed on your mobile device (iOS or Android)

### Steps

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/communitywave.git](https://github.com/your-username/communitywave.git)
    cd communitywave
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the application:**
    ```bash
    npm start
    # or
    yarn start
    ```
    This will start the Metro bundler. A QR code will appear in your terminal.

4.  **Open the app:**
    Open the **Expo Go** app on your phone and scan the QR code to load the project.

## Usage

The app will first guide you through a simple onboarding process. Once you have confirmed your identity, you will be able to navigate the main tabs to explore the community features, job opportunities, restaurants, and events.

## File Structure

The project follows a standard React Native file structure with a clear separation of concerns.

    /communitywave
    ├── assets/                 # Contains images, fonts, and other static assets.
    ├── config/                 # Holds configuration files, like the Firebase setup.
    ├── constants/              # Stores global constants used throughout the app, such as color palettes.
    ├── node_modules/           # The directory for all installed npm packages.
    ├── screens/                # Contains all of the app's screen components.
    │   ├── ChatScreen.js
    │   ├── CommunityConnectScreen.js
    │   ├── EventHubScreen.js
    │   ├── JobDiscoveryScreen.js
    │   ├── LoginScreen.js
    │   ├── OnboardingScreen.js
    │   ├── ProfileScreen.js
    │   └── RestaurantFinderScreen.js
    ├── .gitignore              # Specifies files and directories to be ignored by Git.
    ├── App.js                  # The root component of the app, containing the main navigators.
    ├── app.json                # The Expo configuration file.
    ├── index.js                # The entry point of the app.
    ├── package-lock.json       # Manages the exact version of each dependency.
    └── package.json            # Project dependencies and scripts.


## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contact

Eby Kurian - ebykurian01@gmail.com - [LinkedInProfile](https://www.linkedin.com/in/eby-kurian-3b53a9146/)

Project Link: [https://github.com/alphapun/communitywave](https://github.com/alphapun/communitywave)