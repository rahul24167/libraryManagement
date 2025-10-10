# 📚 Book Management System  

A complete **Book Management System** built using **Node.js**, **Next.js**, and **Supabase** (for database and cloud storage).  
This project allows users to register, log in, borrow or return books, form groups for collective borrowing, and manage penalties for late or damaged returns.

---

## 🚀 Tech Stack  

| Layer | Technology |
|-------|-------------|
| **Frontend** | Next.js (React) |
| **Backend** | Node.js (Express.js) |
| **Database** | Supabase (PostgreSQL) |
| **Authentication** | JWT (JSON Web Token) |
| **Cloud & File Storage** | Supabase Cloud |

---

## Features  

### 👤 User Authentication  
- Register and log in securely using **JWT authentication**.  
- Passwords are encrypted before storage.  
- Session validation for all user-protected routes.  

### 📘 Book Borrowing & Return  

#### 🧍 Individual Borrowing  
- Each user can **borrow only one book at a time**.  
- A maximum of **3 copies per book** are available.  
- **Borrowing Duration:** 30 days.  
- If not returned within the limit, the book is marked as **missing**, and a fine is automatically applied.

#### 👥 Group Borrowing  
- Users can create or join a **group of 3–6 members**.  
- **Borrowing Duration:** 6 months (180 days).  
- The same fine rules apply for late or missing returns.

---

| Condition | Fine |
|------------|------|
|  Missing Book (not returned / returned after due date) | **200% of book price** |
|  Late Return | **₹50 per day after the deadline** |
|  Small Damage | **10% of book price** |
|  Large Damage | **50% of book price** |

---

### 👥 Group Section  

- **View  Groups:** Users can View Groups 
- **Admin Upload:** Admin can upload group data to the system.  

### 🧾 Return Section  

- Users can **view borrowed books** and initiate returns.  
- **Penalty calculation** based on:
  - Return date
  - Individual or Group   



### 🧑‍💼 Admin Functionalities  

- Upload new books into the library system.  
- View all users, books, and groups.
  

## 🧩 Backend-Completed Features (Frontend Integration Pending)

✅ Backend logic implemented for:  
1. **Create Group**  
2. **Delete Group**  
3. **Add Comment & Review**  
4. **Admin Book Upload**  
5. **Join Group Members (3–6 members limit)**  

🔄 Frontend (Next.js) integration pending for the above functionalities.

---

## 🛠️ Setup Instructions  

### 1. Clone the Repository  
```bash
git clone https://github.com/rahul24167/libraryManagement.git

2. Frontend Setup
cd library-app
npm i -f
npm run dev

3. Backend :
cd backend
npm i -f
nodemon app.js / node app.js



