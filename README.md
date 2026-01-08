# Password Input Event Handling Lab

A React application demonstrating event handling for password input tracking and mouse movement detection, built as part of security feature development practice.

## Features

- **Password Input Tracking**: Monitors user typing activity in password field
- **Mouse Movement Detection**: Tracks mouse enter/leave events on submit button
- **Console Logging**: All events logged for debugging and security analysis

## Technologies Used

- React 18
- Vite
- JavaScript ES6+
- CSS3

## Installation
```bash
npm install
npm run dev
```

## Component Structure
```
App
├── PasswordInput (tracks onChange events)
└── SubmitButton (tracks onMouseEnter/onMouseLeave events)
```

## Events Implemented

### PasswordInput Component
- `onChange` - Fires when user types in password field
- Logs: "Entering password..."

### SubmitButton Component  
- `onMouseEnter` - Fires when mouse hovers over button
- `onMouseLeave` - Fires when mouse exits button
- Logs: "Mouse Entering" / "Mouse Exiting"

## Use Case

This implementation provides a foundation for anti-bot security measures by tracking:
- Typing cadence (via onChange events)
- Mouse movement patterns (via hover events)

Security engineers can extend these event handlers to implement bot detection algorithms.

## Author

Shobinn Clark - Flatiron School Full-Stack Software Engineering Program