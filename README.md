# Password Generator 🔐

A simple and responsive Password Generator built with React and Tailwind CSS. The application generates secure random passwords based on user-selected criteria such as password length, numbers, and special characters.

## Features

* Generate random passwords instantly
* Customize password length (6–50 characters)
* Include numbers in generated passwords
* Include special characters in generated passwords
* Copy generated password to clipboard
* Responsive and modern UI using Tailwind CSS
* Built using React Hooks (`useState`, `useEffect`, `useCallback`, and `useRef`)

## Technologies Used

* React.js
* Tailwind CSS
* JavaScript (ES6+)
* Vite

## React Hooks Used

### useState

Manages:

* Password length
* Number inclusion option
* Character inclusion option
* Generated password

### useCallback

Optimizes:

* Password generation function
* Copy-to-clipboard functionality

### useEffect

Automatically generates a new password whenever settings change.

### useRef

References the password input field for copying text.

## Installation

1. Clone the repository

```bash
git clone https://github.com/Iklak/password-generator.git
```

2. Navigate to the project directory

```bash
cd password-generator
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

## Usage

1. Adjust the password length using the slider.
2. Enable or disable numbers.
3. Enable or disable special characters.
4. Copy the generated password using the Copy button.

## Learning Outcomes

This project helped in understanding:

* React Hooks
* State Management
* Event Handling
* Clipboard API
* Tailwind CSS Styling
* Component Re-render Optimization

## Future Enhancements

* Add uppercase/lowercase selection
* Password strength indicator
* Toast notification after copying
* Dark/Light theme toggle
* Password history

## Author

**Iklakh Hussain**

MCA Student | React Developer | Aspiring Software Engineer

