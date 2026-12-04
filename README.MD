# 🤖 IntelliBot – AI Chatbot

**IntelliBot** is an AI-powered chatbot web application developed using Python Flask, MySQL, HTML, CSS, JavaScript, and Ollama.

It provides an interactive chat interface where users can communicate with an AI assistant and save their conversation history in a MySQL database.

---

## 🚀 Features

- AI-powered conversations using Ollama (Llama 3.2).
- Interactive chatbot interface.
- Send messages and receive AI responses.
- Store chat messages in MySQL.
- Create new conversations.
- View recent conversations.
- Load previous chat history.
- Dark mode and light mode.
- Attachment menu with file selection and preview.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web application framework |
| MySQL | Database management |
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Ollama | Local AI model execution |
| Llama 3.2 | AI language model |

---

## 📂 Project Structure

```text
IntelliBot/
│
├── app.py
├── database.py
├── requirements.txt
├── .gitignore
├── README.md
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── database/
    └── intellibot_db.sql
```

---

## 💻 Requirements

Before running IntelliBot, install:

1. Python 3.10 or later
2. Flask
3. MySQL Server or XAMPP
4. Ollama
5. Git (optional)

---

## ⚙️ Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/IntelliBot-AI-Chatbot.git
```

Open the project folder:

```bash
cd IntelliBot-AI-Chatbot
```

### Step 2: Install Python Dependencies

```bash
pip install -r requirements.txt
```

### Step 3: Install and Run Ollama

Download Ollama:

https://ollama.com/

Download the Llama 3.2 model:

```bash
ollama pull llama3.2
```

Make sure Ollama is running before starting the chatbot.

### Step 4: Configure MySQL Database

1. Open XAMPP Control Panel.
2. Start Apache and MySQL.
3. Open phpMyAdmin.
4. Create a database named:

```sql
CREATE DATABASE intellibot_db;
```

5. Import the database SQL file if one is included in the repository.
6. Configure your MySQL connection details in the application.

**Note:** Never upload your real database password or private credentials to GitHub.

### Step 5: Run the Application

Open the terminal inside the project folder:

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000/
```

---

## 🗄️ Database

IntelliBot uses MySQL to store:

- User information
- Conversation details
- User messages
- AI assistant responses
- Message timestamps

Main database tables:

- `users`
- `conversations`
- `messages`

---

## 🔮 Future Enhancements

- User registration and login system.
- Upload and understand images.
- PDF and Word document support.
- File upload integration with AI.
- Multiple AI model support.
- Improved chatbot response speed.
- Deploy the application online.
- Mobile-friendly improvements.

---

## 🎯 Project Objective

The main objective of IntelliBot is to develop a personal AI assistant that allows users to interact with an AI model through a web-based interface while maintaining conversation history using a database.

This project is also developed to gain practical knowledge of Python Full Stack Development, database connectivity, REST APIs, and local AI integration.

---

## 👨‍💻 Developer

**Developed as a Python Full Stack Development project.**

**Project Name:** IntelliBot – AI Chatbot

**Technologies:** Python, Flask, MySQL, HTML, CSS, JavaScript, Ollama.

---

## 📜 License

This project is intended for educational and learning purposes.