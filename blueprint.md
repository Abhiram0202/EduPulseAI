
# Project Blueprint

## Overview

This project is a Student Risk Management Website for college administrators. The primary goal is to identify students at risk of dropping out at an early stage by analyzing their attendance and subject-specific academic performance.

## Features

1.  **Login Page:**
    *   A secure login page with username and password fields.
    *   Credentials are `admin` for both username and password.

2.  **Dashboard:**
    *   Accessible after successful login.
    *   Provides a central hub for all administrative tasks.

3.  **Student Management:**
    *   **Risk Assessment:** Each student's risk level ("Low Risk" or "High Risk") is dynamically calculated based on their average marks across multiple subjects. An average below 75% is considered "High Risk."
    *   **Detailed Risk View:** When filtering for students, the table will show additional details. 
        *   **For Low-Risk Students:** The improvement note will identify the specific subject with the lowest mark to encourage proactive improvement.
        *   **For High-Risk Students:** The improvement note will be a more general call to action.

4.  **Data Visualization:**
    *   **Overall Graphs:** A dashboard view summarizing the risk distribution across all students.

## Style and Design

*   **Theme:** Professional and clean with a modern aesthetic.
*   **Layout:** Intuitive and user-friendly, with clear navigation.
*   **Color Palette:** A balanced and professional color scheme.
*   **Typography:** Legible and well-structured.

## Plan

1.  **Create the Login Page:** Design and implement the login interface.
2.  **Set Up the Dashboard:** Create the main dashboard layout.
3.  **Implement Student Data Management:**
    *   Create mock student data with subject-specific marks (Subjects A, B, C, D).
    *   Build the `StudentTable` component.
4.  **Add Data Visualization:**
    *   Integrate a charting library (`recharts`).
    *   Create the `RiskChart` component to display the overall student risk distribution.
5.  **Refine and Style:** Ensure a consistent and polished user experience.

## Current Task: Implement Subject-Based Risk Assessment

1.  **Restructure Student Data:**
    *   In `data/students.js`, replace the single `marks` field with an array of subjects (A, B, C, D) and randomly generate marks for each.
2.  **Calculate Risk and Feedback:**
    *   Dynamically calculate the average mark for each student.
    *   Assign "High Risk" if the average is below 75, otherwise "Low Risk."
    *   Generate a specific improvement note for low-risk students pointing to their weakest subject. High-risk students will receive a general note.
3.  **Update `StudentTable` Component:**
    *   Modify the table to display the calculated average mark.
    *   Ensure the correct improvement notes are displayed for each risk level.
4.  **Update `AdminDashboard`:**
    *   Ensure the dashboard correctly reflects the counts for High and Low risk students.
