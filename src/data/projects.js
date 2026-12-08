export const projects = [
  {
    id: 'study-planner',
    tag: 'Frontend',
    title: 'Study Planner',
    summary:
      'A lightweight weekly task board to track coursework deadlines and exam prep.',
    details:
      'An offline-friendly planner using local storage persistence so coursework tasks and deadlines stay saved across sessions without requiring an account.',
    stack: ['React', 'CSS Grid', 'LocalStorage'],
  },
  {
    id: 'weather-snapshot',
    tag: 'API Demo',
    title: 'Weather Snapshot',
    summary:
      'Quick city search that shows current temperature, humidity, and a 3-day outlook.',
    details:
      'Uses asynchronous fetch calls with loading and error states to keep the interface responsive on slow connections.',
    stack: ['React', 'Fetch API', 'Vite'],
  },
  {
    id: 'budget-tracker',
    tag: 'Utility',
    title: 'Campus Budget Tracker',
    summary:
      'Simple monthly expense log with category totals for food, books, and transit.',
    details:
      'Focuses on clean form validation and instant balance updates using standard React state hooks.',
    stack: ['React', 'Hooks', 'Responsive CSS'],
  },
];
