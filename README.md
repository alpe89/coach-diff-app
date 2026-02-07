# CoachDiff Mobile App

React Native companion app for [CoachDiff.ai](https://coachdiff.ai). Displays your League of Legends summoner profile and ranked data.

## Tech Stack

- React Native + Expo
- TypeScript (strict mode)

## Getting Started

### Prerequisites

- Node.js 18+
- [Expo Go](https://expo.dev/go) on your phone

### Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go on your device.

## API

The app fetches data from the CoachDiff backend:

| Method | Endpoint       | Description                     |
| ------ | -------------- | ------------------------------- |
| GET    | `/api/profile` | Summoner profile with rank data |

## Project Structure

```
src/
  core/
    types.ts              # Domain types
    services/
      profileService.ts   # API calls
  hooks/
    useProfile.ts         # State management
  components/             # UI building blocks
  screens/
    ProfileScreen.tsx     # Main screen
App.tsx                   # Entry point
```
