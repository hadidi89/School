"use strict";
// 1. Task array
Object.defineProperty(exports, "__esModule", { value: true });
const tasks = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git",
    "Update portfolio",
    "Read documentation",
];
console.log("Initial tasks:");
console.log(tasks);
// 2. Add a new task
const newTask = "Learn React";
if (!tasks.includes(newTask)) {
    tasks.push(newTask);
    console.log(`Task added: ${newTask}`);
}
else {
    console.log(`Task "${newTask}" already exists.`);
}
// 3. Remove a task
const taskToRemove = "Practice CSS";
const indexToRemove = tasks.indexOf(taskToRemove);
if (indexToRemove !== -1) {
    tasks.splice(indexToRemove, 1);
    console.log(`Task removed: ${taskToRemove}`);
}
else {
    console.log(`Task "${taskToRemove}" not found.`);
}
// 4. search for a task
const taskToSearch = "Learn TypeScript";
const indexToSearch = tasks.indexOf(taskToSearch);
if (indexToSearch !== -1) {
    console.log(`Task found: ${taskToSearch}`);
}
else {
    console.log(`Task "${taskToSearch}" not found.`);
}
// 5. Update a task
const taskToUpdate = "Update portfolio";
const newTaskName = "Update personal portfolio";
const indexToUpdate = tasks.indexOf(taskToUpdate);
if (indexToUpdate !== -1) {
    tasks[indexToUpdate] = newTaskName;
    console.log(`Task updated: ${taskToUpdate} -> ${newTaskName}`);
}
else {
    console.log(`Task "${taskToUpdate}" not found.`);
}
// 6. Display all tasks
console.log("================================");
console.log("          TASK TRACKER");
console.log("================================");
console.log("");
if (tasks.length === 0) {
    console.log("No tasks available.");
}
else {
    for (let i = 0; i < tasks.length; i++) {
        console.log(`${i + 1}. ${tasks[i]}`);
    }
}
console.log("");
console.log("--------------------------------");
console.log(`Total tasks: ${tasks.length}`);
console.log("================================");
//// 6. Copy with spread
const backupTasks = [...tasks];
backupTasks.push("Learn Python");
console.log("Original tasks:");
console.log(tasks);
console.log("Backup tasks:");
console.log(backupTasks);
// Prevent empty tasks
const emptyCandidate = "";
if (emptyCandidate.trim() === "") {
    console.log("Error: Task title cannot be empty!");
}
else if (!tasks.includes(emptyCandidate)) {
    tasks.push(emptyCandidate);
}
// Reverse order (original array unchanged)
for (let i = tasks.length - 1; i >= 0; i--) {
    console.log(`${i + 1}. ${tasks[i]}`);
}
// Skip empty tasks with for...of + continue
const tasksWithGaps = ["Learn Git", "", "Learn React", ""];
for (const task of tasksWithGaps) {
    if (task === "") {
        continue;
    }
    console.log(task);
}
// First three tasks
const firstThree = tasks.slice(0, 3);
console.log(firstThree);
// First and last task
if (tasks.length > 0) {
    console.log(`First: ${tasks[0]}`);
    console.log(`Last: ${tasks[tasks.length - 1]}`);
}
//# sourceMappingURL=main.js.map