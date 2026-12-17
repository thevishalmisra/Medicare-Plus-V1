# 💊 SPD - Smart Pill Dispenser  

An AI-powered **Smart Pill Dispenser** that digitizes prescriptions, generates structured medication schedules, and reminds patients via **browser notifications and hardware alerts (Arduino)**. Built with **React, Node.js, and Flask AI services**.  

---

## 📂 Project Structure  
SPD-Smart-Pill-Dispenser
┣ 📂 backend # Node.js backend (API, scheduling, notifications)
┣ 📂 frontend # React dashboard (patient interface)
┣ 📂 AI_model # Flask (Python) service for OCR + AI logic
┣ 📜 README.md # Project documentation


---

## 🚀 Features  
- 🔍 **Prescription Parsing**  
  - Extracts medicine names, dosages, and frequencies from uploaded prescriptions.  
  - Uses **OCR (Tesseract)** and **regex-based NLP** for parsing.  

- 🤖 **AI Model (Flask)**  
  - Assigns intelligent time slots (*e.g., twice a day → 9AM & 9PM*).  
  - Flags critical medicines like **insulin**.  
  - Simulates adherence prediction.  

- 🔔 **Smart Reminders**  
  - Real-time **browser notifications** via backend.  
  - **Arduino hardware alerts (buzzer/servo motor)** for pill dispensing.  

- 💊 **Patient Dashboard (React)**  
  - Interactive UI to view medication schedules.  
  - Mark doses as **taken/missed**.  
  - Track past adherence history.  

---

## 🛠️ Tech Stack  
- **Frontend**: React.js  
- **Backend**: Node.js + Express  
- **AI Layer**: Flask (Python)  
- **OCR**: Tesseract.js  
- **Hardware**: Arduino (buzzer + servo motor for dispensing)  

---

## ⚡ Getting Started  

### 1️⃣ Clone Repository  
```bash
git clone https://github.com/Shubhamsingh-1611/SPD-Smart-Pill-Dispenser.git
cd SPD-Smart-Pill-Dispenser
```


### 2️⃣ Backend Setup (Node.js)
```bash
-cd backend
-npm install
npm start
```

### 3️⃣ Frontend Setup (React)
```bash
cd frontend
npm install
npm start
```

###4️⃣ AI Service Setup (Flask)
```bash
cd AI_model
pip install -r requirements.txt
python app.py
```
🤝 Contributing

Contributions are welcome!

Fork the repo 🍴

Create a new branch 🌱

Submit a PR ✅





