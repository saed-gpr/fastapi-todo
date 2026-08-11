# fastapi-todo

A full-stack Todo application built with **FastAPI** and **React + Vite**.

## demo

<img width="1427" height="734" alt="demo" src="https://github.com/user-attachments/assets/5fc4c89e-370f-4935-9baa-e0b987dba5a6" />

## 🚀 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/saed-gpr/fastapi-todo.git
cd fastapi-todo
````

---

## ⚙️ Backend — FastAPI

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate the virtual environment

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the FastAPI server

```bash
uvicorn app.main:app --reload
```

Backend will be available at:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

---

## 🎨 Frontend — React

Open a **new terminal** and go to the frontend directory:

```bash
cd frontend
```

### 6. Install dependencies

```bash
npm install
```

### 7. Start the development server

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

---

## 🌐 Access the Application

Make sure **both servers are running**:

| Service     | URL                                                      |
| ----------- | -------------------------------------------------------- |
| 🎨 Frontend | [http://localhost:5173](http://localhost:5173)           |
| ⚡ FastAPI   | [http://localhost:8000](http://localhost:8000)           |
| 📚 API Docs | [http://localhost:8000/docs](http://localhost:8000/docs) |

Then open:

**[http://localhost:5173](http://localhost:5173)**

---

## 📁 Project Structure

```text
fastapi-todo/
│
├── app/
│   └── main.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── requirements.txt
└── README.md
```

## 🛠️ Tech Stack

* **FastAPI**
* **Python**
* **SQLAlchemy**
* **SQLite**
* **React**
* **Vite**
* **JavaScript**

---

[Saed Gholipour](https://github.com/saed-gpr)
