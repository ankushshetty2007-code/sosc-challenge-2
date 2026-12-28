
# ContribEasy

A beginner-friendly Open Source Contribution Assistant.

## About the Project

ContribEasy helps beginners discover open-source GitHub issues and understand how to make their first contribution.

The application uses the GitHub REST API to retrieve public repository issues.

## Features

- Search public GitHub repositories.
- Fetch open issues using the GitHub REST API.
- Display issue titles, descriptions and labels.
- Filter issues using beginner-related labels.
- Open original issues directly on GitHub.
- Learn the six steps of open-source contribution.
- Track contribution progress using an interactive checklist.
- Save checklist progress using browser localStorage.
- Responsive single-page design.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub REST API
- Browser localStorage

## Project Structure

```text
ContribEasy/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── AI-LOG.md
└── .gitignore
```

## How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in your browser.

For the recommended development experience, use the VS Code Live Server extension.

No backend server or database is required.

## How to Use

1. Open ContribEasy.
2. Enter a GitHub repository in owner/repository format.
3. Click Search.
4. Browse the available open issues.
5. Select Beginner-Friendly Only to filter issues by labels.
6. Click View Issue to open an issue on GitHub.
7. Follow the contribution guide.
8. Track your progress using the checklist.

## GitHub API

ContribEasy uses the following public GitHub API endpoint:

```text
GET https://api.github.com/repos/{owner}/{repo}/issues?state=open&per_page=30
```

The application excludes pull requests from the issue results.

Unauthenticated GitHub API requests have rate limits.

## Beginner-Friendly Labels

The application checks for these labels:

- good first issue
- beginner
- easy
- help wanted

The filter is based on issue labels and does not guarantee that an issue is suitable for every beginner.

## Data Storage

Checklist progress is saved locally in the browser using localStorage.

It is not synchronized between different browsers or devices.

## Future Improvements

- Add more advanced issue filters.
- Add repository search suggestions.
- Add sorting by issue creation date.
- Add GitHub authentication.
- Add more learning resources.

## Author

Created as part of SOSC Challenge 2.
