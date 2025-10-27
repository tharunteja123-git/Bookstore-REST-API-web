 Bookstore Management System

Overview:
The **Bookstore Management System** is a full-stack web application built using **Django REST Framework** (backend) and **React.js** (frontend).  
It allows users to manage books — including **adding, viewing, updating, deleting**, and **searching** for books — through a modern, responsive web interface.


Abstract:
This project demonstrates the integration of a REST API backend with a modern React frontend.  
It provides a complete CRUD (Create, Read, Update, Delete) functionality for managing a bookstore inventory, including user authentication and secure data handling.


##  Tech Stack
**Frontend:**  
- React.js (Vite)  
- Axios (for API communication)  
- Tailwind CSS / Custom CSS for styling  

**Backend:**  
- Django  
- Django REST Framework (DRF)  
- SQLite / PostgreSQL (Database)

**Tools:**  
- VS Code  
- Postman (API testing)  
- Git & GitHub (Version control)  


##  Features
-  User Registration & Login  
-  Add, Edit, Delete Books  
-  Search and Filter Books  
-  REST API with token-based authentication  
-  Persistent Database (SQLite by default)  
-  Clean, responsive user interface  


##  Installation & Setup

###  Clone the Repository
```bash
git clone https://github.com/<your-username>/bookstore.git
cd bookstore
cd backend
python -m venv venv
venv\Scripts\activate       # (Windows)
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
cd ../bookstore-frontend
npm install
npm run dev
| Method | Endpoint              | Description         |
| ------ | --------------------- | ------------------- |
| POST   | `/api/auth/register/` | Register a new user |
| POST   | `/api/auth/login/`    | User login          |
| GET    | `/api/books/`         | List all books      |
| POST   | `/api/books/`         | Add a new book      |
| GET    | `/api/books/{id}/`    | Get book details    |
| PUT    | `/api/books/{id}/`    | Update book         |
| DELETE | `/api/books/{id}/`    | Delete book         |

