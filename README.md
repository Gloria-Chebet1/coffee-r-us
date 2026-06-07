# Coffee R Us 

A React-based e-commerce admin portal for managing coffee products.

## Setup Instructions

### Prerequisites
- Node.js 
- npm

### Installation
1. Clone the repository:
```bash
   git clone git@github.com:YOUR_USERNAME/coffee-r-us.git
   cd coffee-r-us
```

2. Install dependencies:
```bash
   npm install
```

3. Start the json-server backend:
```bash
   npx json-server --watch db.json --port 3001
```

4. Start the React app:
```bash
   npm run dev
```

5. Open your browser and go to:
http://localhost:5173

## Features
- **Home Page** — Landing page describing the store
- **Shop Page** — Browse all coffee products with search functionality
- **Admin Portal** — Add new coffee products via a form
- **Edit Price** — Update the price of any coffee product
- **Delete** — Remove a coffee product
- **Search** — Dynamically search coffees by name or origin

## Project Structure
coffee-r-us/
├── src/
│   ├── components/
│   │   ├── NavBar.jsx
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── AdminPortal.jsx
│   │   └── CoffeeCard.jsx
│   ├── hooks/
│   │   └── useCoffee.js
│   ├── styles/
│   │   └── App.css
│   ├── tests/
│   │   ├── NavBar.test.jsx
│   │   ├── Shop.test.jsx
│   │   └── AdminPortal.test.jsx
│   ├── App.jsx
│   └── main.jsx
├── db.json
└── README.md


## Technologies Used
- React 19
- React Router DOM
- json-server
- Vitest
- React Testing Library


## Known Limitations
- Data is stored in db.json and resets if the file is deleted
- No user authentication on the Admin Portal
- json-server must be running for the app to fetch data
- Shop page requires json-server to be running locally to display products
- Live demo only shows Home and Admin Portal pages due to json-server not being hosted online


## Live Demo
https://magnificent-khapse-eb7958.netlify.app

> **Note:** The live demo shows the Home and Admin Portal pages. 
> To see the full app including the Shop page, clone the repo and run locally following the setup instructions above.