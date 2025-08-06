# GitCard

GitCard is a simple and elegant React-based project that fetches and displays GitHub user information in a clean, card-style layout using the GitHub public API.

## Features

- Fetches GitHub user data using the public API
- Displays user avatar, name, bio, followers, following, and repositories
- Responsive card-style UI built with React and Tailwind CSS
- Fast and lightweight, powered by Vite

## Getting Started

### Prerequisites

- Node.js (v16 or above recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```zsh
   git clone https://github.com/pradeepxvi/GitCard.git
   cd GitCard
   ```
2. Install dependencies:
   ```zsh
   npm install
   # or
   yarn
   ```

### Running Locally

Start the development server:

```zsh
npm run dev
# or
yarn dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the app.

## Usage

Enter a GitHub username in the input field to fetch and display the user's profile information.

## Technologies Used

- React
- Vite
- Tailwind CSS
- GitHub REST API

## Project Structure

```
src/
  components/
    GithubCard.jsx   # Main card component
  App.jsx           # Main app logic
  main.jsx          # Entry point
  App.css, index.css
public/
  vite.svg          # Demo image
```

## Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements or bug fixes.

## License

This project is licensed under the MIT License.

## Author

[pradeepxvi](https://github.com/pradeepxvi)
