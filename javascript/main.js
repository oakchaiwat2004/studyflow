import { assignments } from "./assignments.js";

import {
  getPendingAssignments,
  getAssignmentTitles,
  getAssignmentById,
  getStatistics,
  getHighPriorityAssignments,
  getAssignmentsByCourse,
  getCompletedPercentage,
  searchAssignments
} from "./assignmentUtils.js";

// console.log("Pending assignments:");
// console.log(getPendingAssignments(assignments));

// console.log("Assignment titles:");
// console.log(getAssignmentTitles(assignments));

// console.log("Assignment with ID 2:");
// console.log(getAssignmentById(assignments, 2));

// console.log("Assignment statistics:");
// console.log(getStatistics(assignments));

console.log("High Priority:");
console.log(getHighPriorityAssignments(assignments));

console.log("Assignment by coursename:");
console.log(getAssignmentsByCourse(assignments, "Web Programming"));

console.log("Completed Assignment:");
console.log(getCompletedPercentage(assignments));

console.log("searchAssignments")
console.log(searchAssignments(assignments, "database"))