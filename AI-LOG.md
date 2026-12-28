# AI Usage Log – ContribEasy

## 1. AI Tools and Models Used

- **AI coding tool:** OpenCode
- **Local model runner:** Ollama
- **Open-source model:** Qwen3:4B
- **Model link:** https://huggingface.co/Qwen/Qwen3-4B
- **Additional assistance:** ChatGPT was also used for coding guidance, code generation and debugging during development.

## 2. Best Prompt

My main prompt focused on building a beginner-friendly Open Source Contribution Assistant called ContribEasy using HTML, CSS and JavaScript.

I wanted the application to accept a GitHub repository name, retrieve its open issues, identify beginner-friendly issues and help new contributors understand the contribution process.

This helped define the main features and structure of the project.

## 3. AI Mistakes and Challenges

During development, I faced difficulties running the Qwen3:4B model locally through Ollama. It used a high amount of CPU resources and caused my laptop temperature to increase significantly.

I monitored the system temperature and stopped the local model workflow to avoid overheating my laptop. I then continued development with other coding assistance.

I also tested the application and worked through issues with repository input, displaying GitHub issues and filtering beginner-friendly issues.

## 4. My Independent Decisions

I selected ContribEasy as my project because beginners often find it difficult to identify suitable open-source issues.

I decided to keep the application as a simple single-page website using HTML, CSS and JavaScript. I chose the GitHub REST API to retrieve public repository issues and included a beginner-friendly filter, contribution guide and interactive checklist.

These decisions helped keep the project simple and accessible to beginners.

## 5. What I Learned

Through this project, I learned how to work with GitHub repositories and the GitHub REST API. I gained experience with JavaScript fetch requests, displaying API data dynamically, filtering issues and creating interactive website components.

I also learned the importance of testing AI-assisted code, checking errors independently and monitoring system resources when running local AI models.