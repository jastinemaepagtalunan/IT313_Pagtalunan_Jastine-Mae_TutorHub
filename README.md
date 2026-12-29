# TutorHub – Villanueva Campus

## About the Application

TutorHub is a campus peer tutoring mobile application developed using React Native and Expo. It allows students to browse tutoring sessions, view session details, and book available peer tutoring sessions.

## Features

- **Tutoring Sessions** – Browse available tutoring sessions.
- **Search and Filter** – Find sessions based on subject or tutor.
- **Session Details** – View information about a selected tutoring session.
- **Book a Session** – Submit a booking with student information and selected topic.
- **My Bookings** – View your submitted tutoring bookings.
- **Navigation** – Navigate between Sessions, My Bookings, and Profile.
- **Profile** – View the user's profile.

*Note: Keep only the features that are actually implemented and working in your application.*

## Screenshots

Add screenshots of at least four screens of your actual application.

1. Login Screen
2. Sessions Screen
3. Session Details Screen
4. My Bookings Screen

Place your screenshots inside a folder named `screenshots`.

## Technologies Used

- **React Native** – Used to build the mobile application.
- **Expo** – Used to develop and run the application.
- **TypeScript** – Used for writing typed application code.
- **React Navigation** – Used for screen navigation.
- **VS Code** – Used as the code editor.
- **Git and GitHub** – Used for version control and project repository.

Add other libraries here if they are actually used in your project.

## Navigation Structure

The application uses React Navigation.

- RootNavigator – Handles the main navigation.
- AppTabs – Contains the main application tabs.
- SessionsScreen – Displays tutoring sessions.
- SessionDetailsScreen – Displays the selected session details.
- BookSessionScreen – Handles the booking form.
- MyBookingsScreen – Displays submitted bookings.
- ProfileScreen – Displays the user profile.

The session details and booking screens use a `sessionId` parameter to identify the selected tutoring session.

## State Management

The application uses component state to manage interactive screen elements and user input.

Add the actual state management tools used in your project here, including where booking data and session data are stored.

## Schedule Conflict Check

TutorHub's required innovation is a schedule conflict check. It compares the schedule of a selected tutoring session with the student's existing bookings.

A conflict occurs when two sessions fall on the same day and their schedules overlap. This helps students avoid booking two tutoring sessions at the same time.

*Include this section as an implemented feature only when your conflict-check functionality is working.*

## Installation and Setup

Follow these steps to run the application locally.

1. Clone the GitHub repository:

   ```bash
   git clone [YOUR_GITHUB_REPOSITORY_URL]
   ```

2. Open the project folder:

   ```bash
   cd TutorHub
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. If your project uses environment variables, copy `.env.example` to `.env` and configure the required public environment variables.

5. Start the Expo development server:

   ```bash
   npx expo start
   ```

6. Scan the QR code using Expo Go to open the application.

## Testing

To run the project tests, use:

```bash
npm test
```

To check TypeScript errors, use:

```bash
npx tsc --noEmit
```
## Problem Encountered

One of the problems I encountered while developing TutorHub was that after booking a tutoring session, the BOOKED badge did not immediately appear on the Sessions screen. I also encountered some errors while connecting the booking screen and the booking data.

### 1. Reproduce

The problem happened when I selected a tutoring session and submitted the booking form. After successfully booking the session and returning to the Sessions screen, the BOOKED badge did not immediately update.

### 2. Locate

I checked the `BookSessionScreen.tsx`, `bookings.ts`, `SessionsScreen.tsx`, and `SessionCard.tsx` files because these files handle the booking process and display the booking status.

### 3. Explain

The problem happened because the booking information was updated in the booking data, but the Sessions screen did not automatically refresh its displayed information after returning from the booking screen.

### 4. Fix

To resolve the problem, I updated the booking-related functions in `bookings.ts` and added a screen refresh mechanism in `SessionsScreen.tsx` using `useFocusEffect` and `extraData` in the FlatList.

I also updated `SessionCard.tsx` to display the BOOKED badge based on the booking status.

After making these changes, I tested the booking process again to check whether the booking status was displayed correctly.

## Android Preview Build

The Android preview build is generated using Expo Application Services (EAS Build).

**APK Link:** [PASTE YOUR EAS PREVIEW BUILD LINK HERE]

## Project Information

- **Project Name:** TutorHub
- **Course:** IT 313 – Mobile Programming
- **Campus:** Villanueva Campus
- **Platform:** Android
- **Framework:** React Native with Expo
- **Language:** TypeScript

## Developer

Developed as an individual Performance Innovative Task (PIT) for IT 313 – Mobile Programming.
