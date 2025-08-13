# 🐦 Twitter Opinion Miner

> **Twitter Opinion Miner** is an AI-powered platform for extracting, analyzing, and visualizing public sentiment from tweets using advanced Natural Language Processing (NLP) techniques.
> It processes massive datasets, classifies sentiments, and presents them in interactive charts for real-time insights.

---

## 🎥 Project Introduction Video

https://github.com/user-attachments/assets/a2e6e184-53eb-41b9-936c-bbc07674da40

---

## 🚀 Features

- 🔐 **User Authentication**

  - Login, Logout, Forgot Password
  - JWT-based secure token authentication

- 📊 **Sentiment Analysis**

  - Positive, Negative, and Neutral classification
  - Trained with **1M Twitter datasets** for high accuracy

- 📈 **Interactive Data Visualization**

  - Dynamic graphs using **Chart.js**
  - Sentiment trends, word frequency, and hashtag analysis

- ⚡ **Real-time Tweet Processing**

  - Powered by **TwiKit**, **Celery**, and **Redis**
  - Supports streaming and batch processing

- 🧠 **Custom NLP Model**

  - Logistic Regression trained on Twitter data
  - Tokenization, stop-word removal, and stemming applied

---

## Routes

- Home

- sentiment-analysis - Analyze tweets by hashtag/user.

- track-user - Track a specific user's sentiment.

- login - User login.

- dashboard - User dashboard.

- result - Sentiment results visualization.

---

## 💡 Use Cases

- **Brand Monitoring** – Track customer feedback on social media
- **Political Analysis** – Gauge public sentiment for campaigns
- **Market Research** – Understand audience opinions before launching a product
- **Crisis Management** – Detect negative trends early and respond proactively

---

## 🛠 Tech Stack

### **Backend**

- Python
- Django & Django REST Framework (DRF)
- JWT Authentication
- TwiKit (Twitter scraping)
- Celery (task scheduling)
- Redis (task queue)
- Logistic Regression (ML model)
- NLP preprocessing (tokenization, stop-word removal, stemming)

### **Frontend**

- React (with Vite)
- Redux (state management)
- Axios (API requests)
- Tailwind CSS (UI styling)
- Chart.js (data visualization)

---

## 📂 Folder Structure

```
twitter_opinion_miner/
│
├── backend/
│   ├── api/                 # DRF API endpoints
│   ├── ml_model/            # NLP model & training scripts
│   ├── tasks/               # Celery tasks
│   ├── settings.py
│   ├── urls.py
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── redux/           # Redux store & slices
│   │   ├── components/      # UI components
│   │   ├── auth_sccreens/
|   │   ├── carts/
│   │   ├── features/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙ Installation

### **Backend Setup**

```bash
# Clone repository
git clone https://github.com/yourusername/twitter_opinion_miner.git
cd twitter_opinion_miner/backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start Redis (for Celery)
redis-server

# Run Celery
celery -A backend worker -l info

# Start Django server
python manage.py runserver
```

### **Frontend Setup**

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## ⚠ Disclaimer

This project is for **educational and research purposes only**.
It uses Twitter data fetched via public APIs & scraping tools and should comply with **Twitter’s Terms of Service**.
The dataset used for training does **not** contain personally identifiable information.

---

## 👨‍💻 About Developer

**Manish Yadav** – Full-Stack Developer & AI Enthusiast
Specialized in Python, Django,Fastapi,FLutter, React, NLP,Machine Learning,Ai,and Data Visualization,Automation Selenium,webscraping.
Passionate about building AI-powered tools that solve real-world problems.

- 🔗 [LinkedIn](https://www.linkedin.com/in/manishgk9)
- 💻 [GitHub](https://github.com/manishgk9/)
- 🔗 [GitHub](https://x.com/manishgk9/)
- ✉️ Reach out: `emanish365@gmail.com`

---

## 📜 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.

---
