# Personal Finance App

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Links](#links)
- [Tech Stack](#tech-stack)
- [Author](#author)

## Overview

A full-stack personal finance app for tracking transactions, budgets, savings pots, and recurring bills. The UI design is from a [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/personal-finance-app-JfjtZgyMt1), and I built the backend, auth, and database myself.

## Features

- See all of the personal finance app data at-a-glance on the overview page
- View all transactions on the transactions page with pagination for every ten transactions
- Search, sort, and filter transactions
- Create, read, update, delete (CRUD) budgets, saving pots, recurring bills and transactions
- View the latest three transactions for each budget category created
- View progress towards each pot
- Add money to and withdraw money from pots
- View recurring bills and the status of each for the current month
- Search recurring bills
- Receive validation messages if required form fields aren't completed
- Navigate the whole app and perform all actions using only their keyboard
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Save details to a database
- Create an account, login, reset-password, verify-account and logout

## Screenshots

![Desktop overview screenshot](./screenshots/desktop-overview.png)
![Mobile overview1 screenshot](./screenshots/mobile-overview1.png)
![Mobile overview2 screenshot](./screenshots/mobile-overview2.png)

## Getting Started

### Prerequisites

- Git
- Node.js 18+
- PostgreSQL

### Installation

```bash
git clone https://github.com/abdalsimam1-sketch/personal-finance-app
cd personal-finance-app
npm install
cd client && npm install
cd ../server && npm install
```

### Environment variables

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Open each of the env files and fill out the fields

### Database setup

```bash
cd server
npx prisma migrate deploy
```

### Run the app

From the root:

```bash
npm run dev
```

Then open http://localhost:5173

## API Documentation

[View the API docs on Postman](https://documenter.getpostman.com/view/54829285/2sBYPzUVNw)

## Links

- Live Site URL: [Live Site](https://finance.abdals.site)
- Github: [Github](https://github.com/abdalsimam1-sketch/personal-finance-app)

## Tech Stack

- Postgres and Prisma
- Express.js
- Node.js
- Tailwind CSS
- React.js
- TypeScript
- Docker

## Author

- Website - [Abdullahi Imam](https://portfolio.abdals.site)
- Github: [Github](https://github.com/abdalsimam1-sketch)
