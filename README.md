# 🏥 Patient Directory – Frontend Task

This project is a **Next.js + TypeScript + TailwindCSS** application that displays a list of patients in both **Table View** and **Card View**.  
It implements **search, filter, sort, and pagination** functionality using a local API endpoint.  
The UI is designed to closely match the given Figma design.

---

## 🚀 Tech Stack
- **Next.js 13 (App Router)**
- **TypeScript**
- **TailwindCSS**
- **jsPDF** (for PDF export)

---

## ✨ Features
- 📋 **Table View** – Patients listed with ID, Name, Age, Medical Issue, Address, Phone, and Email.
- 🃏 **Card View** – Responsive card layout with photo, details, and colored issue badges.
- 🔍 **Search** – Filter patients by name.
- 🎯 **Filter** – Filter by medical issue.
- ↕️ **Sort** – Sort by name or age.
- 📄 **Pagination** – Navigate patient list page by page.
- ⬇️ **Download PDF** – Export current patient list to PDF.
- ➕ **Add Button** – Placeholder for adding new patients (can be extended with a modal form).
- 🎨 **Responsive Design** – Works across desktops and smaller screens with horizontal scroll for tables.

---

## 📂 Project Structure
frontend-task/
├─ app/
│ ├─ api/
│ │ └─ patients/
│ │ └─ route.ts # API endpoint serving patient data
│ ├─ components/ # Reusable UI components
│ │ ├─ Header.tsx
│ │ ├─ Tabs.tsx
│ │ ├─ Filters.tsx
│ │ ├─ PatientTable.tsx
│ │ ├─ PatientRow.tsx
│ │ ├─ PatientCard.tsx
│ │ ├─ Pagination.tsx
│ │ └─ Badge.tsx
│ ├─ types.ts # Shared TypeScript types (Patient, Contact)
│ ├─ globals.css # Tailwind base styles
│ └─ page.tsx # Main entry page
├─ public/
│ ├─ data/patients.json # Mock data (provided)
│ └─ default-avatar.png # Fallback avatar
├─ tailwind.config.js
├─ tsconfig.json
├─ package.json
└─ README.md


---

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/frontend-task.git
   cd frontend-task


Install dependencies:

npm install


Run the development server:

npm run dev


Open the app in your browser:

http://localhost:3000

🧪 API Endpoint

The app serves patient data via:

GET /api/patients


Query parameters:

page → number (default: 1)

limit → number (default: 10)

search → string (filter by name)

issue → string (filter by medical issue)

sort → name or age

Example:

/api/patients?page=1&limit=10&search=John&issue=Fever&sort=age

📊 Future Improvements

✅ Add modal form for + Add button to create new patients.

✅ Improve PDF export with styled table layout.

✅ Add responsive column resizing for smaller screens.

✅ Integrate with a real backend API.

👨‍💻 Author

Developed as part of a frontend task challenge using Next.js, TypeScript, and TailwindCSS.


---

✅ This README gives a **clear overview** of your project, how to run it, and what features it has.  

👉 Do you also want me to add **example screenshots** (Table View + Card View) section to the README so it looks even more professional?
