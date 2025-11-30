export const members = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    category: "Permanent",
    joinedDate: "2023-01-15",
    avatarUrl: "https://picsum.photos/seed/1/40/40",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "Member",
    category: "Permanent",
    joinedDate: "2023-02-20",
    avatarUrl: "https://picsum.photos/seed/2/40/40",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    role: "Member",
    category: "Guest",
    joinedDate: "2023-03-10",
    avatarUrl: "https://picsum.photos/seed/3/40/40",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@example.com",
    role: "Member",
    category: "Permanent",
    joinedDate: "2023-04-05",
    avatarUrl: "https://picsum.photos/seed/4/40/40",
  },
];

export const recentExpenses = [
    { id: 1, item: "Groceries", paidBy: "John Doe", amount: "$50.25" },
    { id: 2, item: "Internet Bill", paidBy: "Jane Smith", amount: "$60.00" },
    { id: 3, item: "Cleaning Supplies", paidBy: "John Doe", amount: "$25.50" },
];

export const upcomingTasks = [
    { id: 1, title: "Clean the kitchen", dueDate: "2024-08-01", priority: "High" },
    { id: 2, title: "Buy vegetables", dueDate: "2024-08-02", priority: "Medium" },
    { id: 3, title: "Pay electricity bill", dueDate: "2024-08-05", priority: "High" },
];

export const mealBookingData = [
  { name: "Jan", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Feb", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Mar", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Apr", total: Math.floor(Math.random() * 500) + 100 },
  { name: "May", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Jun", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Jul", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Aug", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Sep", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Oct", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Nov", total: Math.floor(Math.random() * 500) + 100 },
  { name: "Dec", total: Math.floor(Math.random() * 500) + 100 },
];

export const expenses = [
  { id: 1, item: "Weekly Groceries", paidBy: "John Doe", amount: 150.75, date: "2024-07-25", splitAmong: ["John", "Jane", "Mike"] },
  { id: 2, item: "Electricity Bill", paidBy: "Jane Smith", amount: 85.50, date: "2024-07-24", splitAmong: ["John", "Jane", "Mike", "Emily"] },
  { id: 3, item: "Internet", paidBy: "Admin", amount: 60.00, date: "2024-07-22", splitAmong: ["All"] },
  { id: 4, item: "Water Filter Service", paidBy: "Mike Johnson", amount: 35.00, date: "2024-07-20", splitAmong: ["All"] },
];

export const payments = [
  { id: 1, member: "John Doe", period: "July 2024", amount: 250.50, status: "Paid" },
  { id: 2, member: "Jane Smith", period: "July 2024", amount: 230.00, status: "Paid" },
  { id: 3, member: "Mike Johnson", period: "July 2024", amount: 180.75, status: "Unpaid" },
  { id: 4, member: "Emily Davis", period: "July 2024", amount: 240.25, status: "Paid" },
  { id: 5, member: "Chris Green", period: "July 2024", amount: 210.00, status: "Unpaid" },
];

export const tasks = [
  { id: 1, title: "Clean Kitchen", description: "Deep clean of kitchen area", status: "To Do", priority: "High", dueDate: "2024-08-01", assignee: "John" },
  { id: 2, title: "Buy Groceries", description: "Weekly grocery shopping", status: "In Progress", priority: "Medium", dueDate: "2024-07-30", assignee: "Jane" },
  { id: 3, title: "Fix Leaky Faucet", description: "Call the plumber for the bathroom sink", status: "Done", priority: "High", dueDate: "2024-07-28", assignee: "Mike" },
  { id: 4, title: "Organize Pantry", description: "Organize and label all pantry items", status: "To Do", priority: "Low", dueDate: "2024-08-05", assignee: "Emily" },
  { id: 5, title: "Pay Internet Bill", description: "Due by the 5th of the month", status: "In Progress", priority: "High", dueDate: "2024-08-04", assignee: "Admin" },
];

export const tasksByStatus = tasks.reduce((acc, task) => {
  if (!acc[task.status]) {
    acc[task.status] = [];
  }
  acc[task.status].push(task);
  return acc;
}, {} as Record<string, typeof tasks>);
