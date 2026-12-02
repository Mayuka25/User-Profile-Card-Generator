# 🎨 User Profile Card Generator

A modern, responsive, full-stack web application that allows users to create personalized digital profile cards by entering their details, uploading profile pictures, and customizing card themes.

Built using Python Flask, HTML, CSS, and JavaScript, this application demonstrates backend processing, POST requests, data validation, and frontend-backend communication.

---

## 🎥 Project Demo

▶️ [Watch Demo Video on YouTube](https://youtu.be/7fjSNSCITq4)

---

## ✨ Features

### 👤 Profile Customization
- Enter full name and profession.
- Add location and personal bio.
- Add multiple skills.
- Upload profile images directly from your computer.
- Support for JPG, PNG, and WEBP formats.

### 🎨 Theme Customization
- Purple theme.
- Ocean blue theme.
- Midnight dark theme.
- Instant profile card preview.

### 📥 Export & Sharing
- Download profile cards as PNG images.
- Copy profile details to clipboard.
- Remove or replace uploaded images.
- Generated profile cards display all submitted information.

### 🔒 Backend Validation
- Flask-based POST request handling.
- Required field validation.
- Input length restrictions.
- Image format validation.
- Maximum 5 MB image upload limit.
- JSON-based frontend-backend communication.

### 📱 User Interface
- Modern dark-themed design.
- Responsive layout.
- Interactive form elements.
- Smooth transitions and animations.
- Real-time bio character counter.
- Clean and intuitive user experience.

---

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- HTML2Canvas

**Backend**
- Python
- Flask

**Data Communication**
- Fetch API
- JSON
- HTTP POST Requests

**Development Tools**
- Visual Studio Code
- Git
- GitHub

---

## 📂 Project Structure

```text
User-Profile-Card-Generator/
│
├── app.py
├── requirements.txt
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the application locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Mayuka25/User-Profile-Card-Generator.git
```

### 2. Navigate to the Project Directory

```bash
cd User-Profile-Card-Generator
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app.py
```

### 5. Open in Browser

```text
http://127.0.0.1:5000
```

Start creating your personalized digital profile card!

---

## 🔄 How It Works

1. Users enter their personal information through the form.
2. Users upload a profile image and select a preferred theme.
3. JavaScript collects the form data.
4. The Fetch API sends the data to the Flask backend through a POST request.
5. Flask validates and processes the submitted information.
6. The backend returns the generated profile data in JSON format.
7. JavaScript dynamically displays the profile card.
8. Users can download the card as a PNG image or copy their profile details.

---

## 🎯 Project Objective

The objective of this project is to develop a form-based web application that demonstrates HTTP POST request handling, backend data processing, input validation, image upload handling, and dynamic frontend rendering using Flask and JavaScript.

---

## 👩‍💻 Developed By

**Mayuka M**

Electronics and Communication Engineering Student

GitHub: [Mayuka25](https://github.com/Mayuka25)

---

⭐ If you find this project useful, consider giving it a star!
