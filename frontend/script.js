
// =====================================
// CONTRIBEASY - MAIN JAVASCRIPT
// =====================================

// 1. GET HTML ELEMENTS

const searchBtn = document.getElementById("searchBtn");
const repoInput = document.getElementById("repoInput");
const statusMessage = document.getElementById("status");
const issuesContainer = document.getElementById("issuesContainer");
const beginnerFilter = document.getElementById("beginnerFilter");

const checklistItems = document.querySelectorAll(".task-checkbox");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const resetChecklist = document.getElementById("resetChecklist");

let allIssues = [];


// =====================================
// 2. SEARCH GITHUB REPOSITORY
// =====================================

async function searchRepository() {

    const repo = repoInput.value.trim();
    const parts = repo.split("/");

    if (
        parts.length !== 2 ||
        !/^[A-Za-z0-9_.-]+$/.test(parts[0]) ||
        !/^[A-Za-z0-9_.-]+$/.test(parts[1])
    ) {
        statusMessage.textContent =
            "Enter a valid repository, e.g. facebook/react";
        return;
    }

    issuesContainer.innerHTML = "";
    allIssues = [];

    statusMessage.textContent = "Searching GitHub...";
    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    beginnerFilter.value = "all";

    try {

        const owner = encodeURIComponent(parts[0]);
        const repository = encodeURIComponent(parts[1]);

        const apiURL =
            `https://api.github.com/repos/${owner}/${repository}/issues?state=open&per_page=30`;

        const response = await fetch(apiURL);

        if (response.status === 404) {
            throw new Error("Repository not found. Check the name.");
        }

        if (response.status === 403 || response.status === 429) {
            throw new Error("GitHub API rate limit reached. Try later.");
        }

        if (!response.ok) {
            throw new Error("Unable to fetch issues from GitHub.");
        }

        const issues = await response.json();

        allIssues = issues.filter(issue => !issue.pull_request);

        if (allIssues.length === 0) {
            statusMessage.textContent =
                "No open issues found in this repository.";
            return;
        }

        displayIssues();

    } catch (error) {

        statusMessage.textContent = error.message;

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }
}

searchBtn.addEventListener("click", searchRepository);

repoInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchRepository();
    }
});


// =====================================
// 3. BEGINNER-FRIENDLY ISSUE FILTER
// =====================================

function displayIssues() {

    issuesContainer.innerHTML = "";

    let filteredIssues = allIssues;

    const beginnerLabels = [
        "good first issue",
        "beginner",
        "easy",
        "help wanted"
    ];

    if (beginnerFilter.value === "beginner") {

        filteredIssues = allIssues.filter(issue => {
            return issue.labels.some(label =>
                beginnerLabels.includes(label.name.toLowerCase())
            );
        });

    }

    if (filteredIssues.length === 0) {
        statusMessage.textContent =
            "No matching beginner-friendly issues found.";
        return;
    }

    statusMessage.textContent =
        `Showing ${filteredIssues.length} of ${allIssues.length} issues`;

    filteredIssues.forEach(issue => {

        const card = document.createElement("article");
        card.className = "issue-card";

        const title = document.createElement("h3");
        title.textContent = issue.title;

        const number = document.createElement("p");
        number.className = "issue-number";
        number.textContent = `Issue #${issue.number}`;

        const description = document.createElement("p");
        description.className = "issue-description";

        const fullDescription =
            issue.body || "No description provided.";

        description.textContent =
            fullDescription.length > 300
                ? fullDescription.substring(0, 300) + "..."
                : fullDescription;

        const labelsContainer = document.createElement("div");
        labelsContainer.className = "issue-labels";

        if (issue.labels.length > 0) {

            issue.labels.forEach(label => {

                const labelElement = document.createElement("span");
                labelElement.className = "issue-label";
                labelElement.textContent = label.name;

                labelsContainer.appendChild(labelElement);

            });

        } else {

            const noLabel = document.createElement("span");
            noLabel.className = "issue-label";
            noLabel.textContent = "No labels";

            labelsContainer.appendChild(noLabel);

        }

        const link = document.createElement("a");

        link.href = issue.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "issue-link";
        link.textContent = "View Issue →";

        // NEW: AI EXPLANATION BUTTON

        const explainBtn = document.createElement("button");
        explainBtn.className = "explain-ai-btn";
        explainBtn.textContent = "✨ Explain with AI";

        // NEW: AI RESULT CONTAINER

        const aiResult = document.createElement("div");
        aiResult.className = "ai-result";
        aiResult.hidden = true;

        explainBtn.addEventListener("click", async () => {

            explainBtn.disabled = true;
            explainBtn.textContent = "AI is thinking...";

            aiResult.hidden = false;
            aiResult.textContent = "Generating beginner-friendly explanation...";

            try {

                const response = await fetch(
                    "http://localhost:3000/api/explain",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            title: issue.title,
                            body: issue.body || "No description provided."
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "AI request failed.");
                }

                aiResult.textContent = data.explanation;

            } catch (error) {

                aiResult.textContent =
                    "Unable to explain this issue: " + error.message;

            } finally {

                explainBtn.disabled = false;
                explainBtn.textContent = "✨ Explain with AI";

            }

        });

        card.append(
            title,
            number,
            description,
            labelsContainer,
            link,
            explainBtn,
            aiResult
        );

        issuesContainer.appendChild(card);

    });

}

beginnerFilter.addEventListener("change", () => {

    if (allIssues.length > 0) {
        displayIssues();
    }

});


// =====================================
// 4. CONTRIBUTION CHECKLIST
// =====================================

const STORAGE_KEY = "contribEasyProgress";

function loadProgress() {

    let savedProgress = [];

    try {

        const storedData = localStorage.getItem(STORAGE_KEY);

        savedProgress = storedData
            ? JSON.parse(storedData)
            : [];

        if (!Array.isArray(savedProgress)) {
            savedProgress = [];
        }

    } catch (error) {

        savedProgress = [];

    }

    checklistItems.forEach((item, index) => {
        item.checked = savedProgress[index] === true;
    });

    updateProgress(false);

}

function updateProgress(save = true) {

    const totalTasks = checklistItems.length;

    const completedTasks = Array.from(checklistItems)
        .filter(item => item.checked).length;

    const percentage = totalTasks === 0
        ? 0
        : (completedTasks / totalTasks) * 100;

    progressText.textContent =
        `${completedTasks} of ${totalTasks} completed`;

    progressFill.style.width = `${percentage}%`;

    if (save) {

        const progress = Array.from(checklistItems)
            .map(item => item.checked);

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(progress)
            );

        } catch (error) {

            console.error("Unable to save checklist progress.");

        }

    }

}

checklistItems.forEach(item => {

    item.addEventListener("change", () => {
        updateProgress();
    });

});

resetChecklist.addEventListener("click", () => {

    checklistItems.forEach(item => {
        item.checked = false;
    });

    updateProgress();

});

loadProgress();


// =====================================
// END OF CONTRIBEASY
// =====================================
