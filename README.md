# Finance Dashboard

This is my finance dashboard project made with Next.js and React. I made this for my frontend assignment. It shows your income and expenses and has some charts too.

---

## What this project does

- You can see your total balance, income and expenses on the main page
- There are two charts, one for monthly data and one for category wise spending
- You can see all transactions in a table
- You can search and filter transactions
- There is a role system, viewer can only see things and admin can add or delete transactions
- There is an insights page that shows some useful info like top spending category and savings rate

---

## Technologies I used

- Next.js 14
- React 18
- Tailwind CSS for styling
- Recharts for the charts
- React Context API for state management

I used these because these are the ones I am learning and they worked well for this project.

---

## How to run this project

First make sure you have Node.js installed on your computer.

Then follow these steps:

step 1 - extract the zip file and open the folder

```
cd finance-dashboard
```

step 2 - install all the packages

```
npm install
```

step 3 - start the project

```
npm run dev
```

step 4 - open your browser and go to

```
http://localhost:3000
```

That is it. The project should be running now.

---

## Folder structure

```
finance-dashboard/
├── src/
│   ├── app/
│   │   ├── layout.jsx         
│   │   ├── page.jsx           
│   │   └── globals.css        
│   │
│   ├── components/
│   │   ├── Navbar.jsx              
│   │   ├── SummaryCards.jsx        
│   │   ├── MonthlyChart.jsx        
│   │   ├── CategoryChart.jsx       
│   │   ├── AddTransactionForm.jsx  
│   │   ├── FilterBar.jsx           
│   │   ├── TransactionTable.jsx    
│   │   └── InsightsSection.jsx     
│   │
│   ├── context/
│   │   └── AppContext.jsx      
│   │
│   └── data/
│       └── transactions.js     
│
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── README.md
```

- the app folder has the main pages
- the components folder has all the small parts of the UI
- context folder has the global state using React Context
- data folder has the mock transactions I used for testing

---

## Role based UI

I made two roles for this project.

Viewer role - this person can only see the data. they cannot add or delete anything.

Admin role - this person can add new transactions and also delete existing ones.

To switch between roles there is a dropdown in the top right corner of the navbar. Just select viewer or admin from there.

---

## State management

I used React Context API for managing state. I made one AppContext file that holds all the main state like transactions list, current role and filter values. All components use a custom hook called useApp() to get the data they need.

I chose Context API because it is simple and good enough for this project. I did not want to use Redux because this project is not that big.

---

## Some things to note

- There is no backend. All data is hardcoded in the transactions.js file.
- If you refresh the page all changes will reset because I did not add local storage.
- The currency shown is Indian Rupees.
- Role switching is just for frontend demo, there is no actual authentication.

---

## How to build for production

```
npm run build
npm run start
```
