# Tarteeb

Tarteeb is a mobile app designed to help users sort their waste properly using AI assistance. The app provides a simple and intuitive interface for scanning waste items, viewing classification results, tracking recycling history, and monitoring your environmental impact.

## Features

- Scan waste items using your device camera
- Get instant classification and sorting suggestions
- View your recycling history and analytics
- Track your impact and progress over time
- Clean, modern UI with support for Arabic and English

## Data

For initial UI mockups, we are using hardcoded data since we don't know figma :( Database integration and backend setup will be added in future stages.

## Configuration

Copy `.env.example` to `.env` and fill in the RunPod values before using image classification:

```sh
EXPO_PUBLIC_RUNPOD_API_KEY=
EXPO_PUBLIC_RUNPOD_ENDPOINT=
```

## TODO

- [x] Initialize React Native Expo project
- [x] Set up project structure and navigation
- [x] Create Camera/Scanning screen
- [x] Create Results/Classification screen
- [x] Create Home Dashboard screen
- [ ] Create History/Analytics screen
- [ ] Implement UI theme and styling
- [ ] Add navigation and basic functionality
- [ ] Set up database and backend integration
