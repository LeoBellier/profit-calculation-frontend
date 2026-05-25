# Profit Calculation Frontend

Angular frontend for the Profit Calculation technical assessment.

The application allows the user to enter shipment income and cost data, send the calculation request to the backend, and display the calculated income, total costs and profit or loss.

## Technologies

- Angular 17.1.0
- Node.js 21.0.0
- Bootstrap 5.3.3
- TypeScript
- Reactive Forms
- Angular HttpClient

## Requirements

Make sure you have installed:

```bash
node -v
npm -v
```
Expected version:
```
Node.js 21.x
How to Run
```
From the frontend project folder:
```bash
cd profit-calculation
```
Install dependencies:
```bash
npm install
```
Run the application:
```bash
npm start
```
Or:
```bash
ng serve
```
The frontend will start at:
```http
http://localhost:4200
```
## Backend Dependency

Before using the frontend, make sure the backend is running at:
```http
http://localhost:9000
```
The frontend calls the backend endpoint:
```http
POST http://localhost:9000/api/profit-calculations
```
## Main Screen

The application contains a Profit Calculation page with:

- Shipment ID input
- Income input
- Cost input
- Additional Cost input
- Calculate button
- Result table with:
  - Income
  - Total Costs
  - Profit or Loss

## Example Input
```
Shipment ID: SHP-001
Income: 230.5
Cost: 200
Additional Cost: 0
```

## Expected result:
```
Income: 230.50
Total Costs: 200.00
Profit or Loss: 30.50
```
Project Structure
```
src/app
├── features
│   └── profit-calculation
│       ├── components
│       │   ├── profit-calculation-form
│       │   ├── profit-calculation-page
│       │   └── profit-calculation-result
│       ├── models
│       └── services
├── app.routes.ts
└── app.config.ts
```
## Notes

The frontend does not perform the profit calculation directly. It only collects user input, sends it to the backend, and displays the backend response.

The backend owns the business logic and stores the calculation result.
