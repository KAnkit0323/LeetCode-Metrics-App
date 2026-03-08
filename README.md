# LeetMetric - LeetCode Statistics Dashboard

LeetMetric is a simple web application that fetches and displays a user's LeetCode statistics using the LeetCode GraphQL API.
The application allows users to enter a LeetCode username and instantly see their problem-solving progress categorized by difficulty level.

The project provides a clean dashboard interface that visually represents solved problems using progress circles and displays submission statistics in card format.

This project is built using **HTML, CSS, and JavaScript**, and demonstrates how to work with **APIs, GraphQL queries, asynchronous JavaScript, and DOM manipulation**.

---

# Features

• Search any public LeetCode username
• Fetch real-time data from the LeetCode GraphQL API
• Display solved problems by difficulty (Easy, Medium, Hard)
• Circular progress indicators for problem completion
• Submission statistics cards
• Input validation for usernames
• Clean and simple user interface
• Asynchronous API fetching using JavaScript

---

# How the Project Works

The user enters a LeetCode username in the input field and clicks the **Search** button.

The application then sends a **GraphQL POST request** to the LeetCode API to retrieve the user's statistics.

Because browsers block requests to some external APIs due to CORS restrictions, the project uses a **CORS proxy** to forward the request.

After the data is received, JavaScript processes the response and dynamically updates the UI.

The dashboard shows:

• Number of solved Easy problems
• Number of solved Medium problems
• Number of solved Hard problems
• Total submissions
• Submissions by difficulty level

Progress circles visually represent the completion percentage for each difficulty level.

---

# Technologies Used

HTML
CSS
JavaScript
Fetch API
GraphQL API
CORS Proxy

---

# API Used

This project uses the **LeetCode GraphQL API**.

The API request fetches:

• Total number of problems available
• Number of problems solved by the user
• Total submissions
• Submissions by difficulty

Example endpoint:

```
https://leetcode.com/graphql
```

---


# Author

Ankit Kumar Meel

GitHub:
https://github.com/KAnkit0323

---

# Project Preview

Enter a LeetCode username and view your problem-solving statistics in a simple and interactive dashboard.

---
