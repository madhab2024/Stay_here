# 🏨 StayHere - Premium Hotel & Rental Booking Platform

StayHere is a modern, secure, full-stack lodging and rental booking application built using the MERN stack (MongoDB, Express, React, Node.js). It features a complete multi-role user ecosystem (Customer, Host/Owner, Admin), Google & Email authentication, Cloudinary-backed file uploads, real-time analytics, and advanced security middleware.

---

## 🏛️ System Architecture

The following diagram illustrates the interaction between the React frontend, Node/Express backend, MongoDB database, and external integrations (Firebase Auth, Cloudinary):

```mermaid
graph TD
    Client[React Frontend] <-->|HTTPS / JSON| API[Express API Server]
    API <-->|Mongoose ODM| DB[(MongoDB Atlas)]
    Client -->|Google OAuth Sign-In| Firebase[Firebase Auth Client SDK]
    API -->|Verify Token| FirebaseAdmin[Firebase Admin SDK]
    API -->|Multipart Upload| Cloudinary[Cloudinary Storage]
    
    subgraph Middleware Layer
        API --> Helm[Helmet Headers]
        API --> Rate[Rate Limiting]
        API --> Sanit[Mongo Sanitize & XSS Clean]
    end
```

---

## 🚀 Key Features

### 🔐 Authentication & Roles
*   **Dual Auth System**: Connect via email/password or OAuth via Google Auth (using Firebase Client & Admin SDK verification).
*   **Multi-Role Authorization**: Custom routes and middleware supporting four roles:
    *   **Customer**: Browse properties, book rooms, write reviews, and track booking history.
    *   **Host / Owner**: Apply for hosting, upload identification documents, and manage properties/room availability.
    *   **Admin**: Review and approve Host applications, manage listings, and audit system activities.

### 🏠 Property & Booking Management
*   **Dynamic Search**: Find hotels and rentals using geolocation and search parameters.
*   **Booking Pipeline**: Interactive room updates and booking processes.
*   **Review System**: Star-rating and text review capabilities for bookings.

### 🛡️ Security First Architecture
*   **Payload Sanitization**: Protection against NoSQL Injection (`express-mongo-sanitize`) and Cross-Site Scripting (`xss-clean`).
*   **Parameter Pollution Control**: Prevent parameter manipulation using `hpp`.
*   **Security Headers**: Integrated `helmet` to manage HTTP headers.
*   **API Rate Limiting**: Strict rate limiters for authentication (`/auth/login`, `/auth/register`) and global limits on normal API endpoints to protect against DDoS.

---

## 📂 Directory Structure

```text
stay_here/
├── backend/
│   ├── src/
│   │   ├── config/          # Database, Cloudinary, Firebase configs
│   │   ├── controllers/     # Authentication, Booking, Property controllers
│   │   ├── middlewares/     # Error handler, Role-based auth guards
│   │   ├── models/          # Mongoose Schemas (User, Property, Room, etc.)
│   │   ├── routes/          # API Route definitions
│   │   ├── utils/           # Winston Logger, helper functions
│   │   └── app.js           # Express app setup
│   ├── index.js             # Local standalone entry point
│   ├── Dockerfile           # Docker container configurations
│   ├── package.json
│   └── .env                 # Environment secrets
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable Radix UI & custom UI blocks
│   │   ├── pages/           # Customer, Host, Admin views
│   │   └── main.jsx         # App bootstrapping
│   ├── public/
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env                 # Public client configurations
├── docker-compose.yml       # Docker compose orchestration
└── README.md                # Project documentation
```

---

## 🗄️ Database Schema & Models

The data layer is managed with Mongoose ODM connected to MongoDB. Below are the key data models defined in the database:

### 1. User Model
Tracks account profiles, hashed passwords (for local email auth), Firebase UIDs (for Google SSO), roles, and saved wishlists.
*   **File Location**: [User.js](file:///c:/Users/monda/Desktop/Projects/stay_here/backend/src/models/User.js)
*   **Schema Structure**:
    *   `name`: String
    *   `email`: String (Unique, required, lowercase)
    *   `passwordHash`: String (Required if not using social login)
    *   `avatar`: String (Cloudinary URL or default)
    *   `firebaseUid`: String (Unique, sparse index)
    *   `roles`: Array of Strings (`['customer']` by default; allowed: `customer`, `owner`, `admin`)
    *   `savedProperties`: Ref array to `Property` model

### 2. Property Model
Represents lodging facilities listed by owners.
*   **File Location**: [Property.js](file:///c:/Users/monda/Desktop/Projects/stay_here/backend/src/models/Property.js)
*   **Schema Structure**:
    *   `ownerId`: Ref to `User` (Required)
    *   `name`: String (Required)
    *   `location`: String (City, State, Country)
    *   `propertyType`: String (e.g., Hotel, Villa)
    *   `address`: String
    *   `latitude` & `longitude`: Numbers
    *   `rating`: Number (Default `0`)
    *   `reviewCount`: Number (Default `0`)
    *   `coverImage`: String
    *   `amenities`: Array of Strings
    *   `status`: String (`pending`, `approved`, `rejected`; defaults to `pending`)
    *   *Virtual Field*: `rooms` (points dynamically to matching `Room` records)

### 3. Room Model
Represents individual inventory items within a parent property.
*   **File Location**: [Room.js](file:///c:/Users/monda/Desktop/Projects/stay_here/backend/src/models/Room.js)
*   **Schema Structure**:
    *   `propertyId`: Ref to `Property` (Required)
    *   `type`: String (e.g., Deluxe Room, Suite)
    *   `capacity`: `{ adults: Number, children: Number, total: Number }`
    *   `count`: Number (Available rooms of this type)
    *   `basePrice`: Number (Required)
    *   `amenities`: Array of Strings (e.g., WiFi, AC, TV)
    *   `extraCharges`: `{ extraBed: Number, cleaningFee: Number }`

### 4. Booking Model
Tracks reservations made by Customers.
*   **File Location**: [Booking.js](file:///c:/Users/monda/Desktop/Projects/stay_here/backend/src/models/Booking.js)
*   **Schema Structure**:
    *   `userId`: Ref to `User` (Required)
    *   `propertyId`: Ref to `Property` (Required)
    *   `roomId`: Ref to `Room` (Required)
    *   `checkIn`: Date (Required)
    *   `checkOut`: Date (Required)
    *   `status`: String (`confirmed`, `cancelled`, `completed`)
    *   `totalPrice`: Number

### 5. Host Application Model
Submissions by customers requesting Host privileges (role upgrades to `owner`).
*   **File Location**: [HostApplication.js](file:///c:/Users/monda/Desktop/Projects/stay_here/backend/src/models/HostApplication.js)
*   **Schema Structure**:
    *   `userId`: Ref to `User` (Required)
    *   `fullName` & `phone`: Strings
    *   `idType`: String (`aadhaar`, `pan`, `passport`, `driving_license`)
    *   `idNumber`: String
    *   `idFrontImage` & `idBackImage`: Strings (URLs)
    *   `selfieWithId`: String (URL)
    *   `accountHolderName`, `accountNumber`, `ifscCode`, `bankName`: Strings (For payment settlements)
    *   `status`: String (`pending`, `approved`, `rejected`)

---

## 🔌 API Endpoint Specifications

All endpoints are prefix-routed via `/api` and defined inside the [app.js](file:///c:/Users/monda/Desktop/Projects/stay_here/backend/src/app.js) bootstrapping middleware.

| Category | HTTP Method | Endpoint | Authorization | Description |
| :--- | :--- | :--- | :--- | :--- |
| **System** | `GET` | `/api/health` | Public | Server uptime and health check |
| **Auth** | `POST` | `/api/auth/register` | Rate Limited (Public) | Register new local email user |
| **Auth** | `POST` | `/api/auth/login` | Rate Limited (Public) | Generate JWT for local user |
| **Auth** | `POST` | `/api/auth/google` | Rate Limited (Public) | Firebase Token validation & Social Login |
| **Auth** | `GET` | `/api/auth/me` | Protected (JWT) | Retrieve current user profile |
| **Auth** | `PUT` | `/api/auth/profile` | Protected (JWT) | Update user profile data |
| **Auth** | `POST` | `/api/auth/become-host` | Protected (JWT) | Apply for owner role (handles files upload) |
| **Auth** | `GET` | `/api/auth/host-status` | Protected (JWT) | Check status of Host application |
| **Customer** | `GET` | `/api/customer/saved-properties` | Protected (JWT) | Retrieve wishlist properties |
| **Customer** | `POST` | `/api/customer/saved-properties/:id` | Protected (JWT) | Add property to wishlist |
| **Customer** | `DELETE` | `/api/customer/saved-properties/:id`| Protected (JWT) | Remove property from wishlist |
| **Properties**| `GET` | `/api/properties` | Public | Fetch approved properties with queries |
| **Properties**| `GET` | `/api/properties/:id` | Public | Retrieve a property details with virtual rooms |
| **Properties**| `POST` | `/api/properties` | Protected (`owner`) | Create a new property listing |
| **Properties**| `GET` | `/api/properties/mine` | Protected (`owner`) | Get properties listed by the authenticated host |
| **Rooms** | `GET` | `/api/properties/:propertyId/rooms` | Protected (`owner`) | Fetch rooms belonging to property |
| **Rooms** | `POST` | `/api/properties/:propertyId/rooms` | Protected (`owner`) | Insert new room type inventory |
| **Rooms** | `PATCH` | `/api/rooms/:roomId` | Protected (`owner`) | Edit pricing, count or amenities of a room |
| **Bookings** | `POST` | `/api/bookings` | Protected (JWT) | Create a reservation booking |
| **Bookings** | `GET` | `/api/bookings/mine` | Protected (JWT) | Get customer's booking reservations |
| **Bookings** | `GET` | `/api/bookings/owner` | Protected (`owner`) | Get bookings placed on properties owned by host |
| **Admin** | `GET` | `/api/admin/properties` | Protected (`admin`) | Audit listings database |
| **Admin** | `PATCH` | `/api/admin/properties/:id/approve` | Protected (`admin`) | Approve a property listing |
| **Admin** | `PATCH` | `/api/admin/properties/:id/reject` | Protected (`admin`) | Reject a property listing |
| **Admin** | `GET` | `/api/admin/host-applications` | Protected (`admin`) | Review all pending host requests |
| **Admin** | `PATCH` | `/api/admin/host-applications/:id/approve` | Protected (`admin`) | Approve application (upgrades user to `owner`) |
| **Admin** | `PATCH` | `/api/admin/host-applications/:id/reject` | Protected (`admin`) | Reject host application |

---

## 💾 Data Preparation & Seeding Pipeline

StayHere includes a Python data cleaning script to extract properties from a Goibibo dataset and seed them into MongoDB.

1. **Clean Dataset**:
   Run the cleaning script located in [data_prep/process_data.py](file:///c:/Users/monda/Desktop/Projects/stay_here/data_prep/process_data.py). This cleans the Goibibo CSV data:
   * Extracts city, state, country.
   * Standardizes site reviews and parsing ratings.
   * Outputs JSON records to `data_prep/properties_import.json`.
   ```bash
   cd data_prep
   python process_data.py
   ```
2. **Seed MongoDB**:
   The script [seed.js](file:///c:/Users/monda/Desktop/Projects/stay_here/backend/seed.js) reads the generated JSON data, modifies cover images with high-resolution Unsplash placeholders, maps records to the default owner profile, and seeds the `properties` and `rooms` collections.
   ```bash
   cd ../backend
   node seed.js
   ```

---

## ⚙️ Installation & Local Setup

### Prerequisites
*   Node.js (v18+)
*   MongoDB Instance (Local Community Server or Atlas Cloud Cluster)
*   Firebase Account (for credentials & Client Auth configurations)
*   Cloudinary Account (for storage uploads)

### Step 1: Configure & Launch Backend
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   npm install
   ```
2. Create a `.env` file in the `backend/` root directory:
   ```ini
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/stayhere
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   FRONTEND_URL=http://localhost:5173

   # Cloudinary Storage Configurations
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   ```
3. Save your Firebase Admin Service Account JSON file as `serviceAccountKey.json` directly inside the `backend/` folder.
4. Run the API server in hot-reload mode:
   ```bash
   npm run dev
   ```

### Step 2: Configure & Launch Frontend
1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   npm install
   ```
2. Create a `.env` file inside the `frontend/` directory:
   ```ini
   VITE_API_BASE_URL=http://localhost:5000
   VITE_GOOGLE_CLIENT_ID=your_google_client_id

   # Firebase Client configuration keys
   VITE_FIREBASE_API_KEY=your_firebase_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

---

## 🐳 Docker Orchestration

To boot the entire application (including an Nginx reverse proxy routing requests) automatically, execute from the root directory:

```bash
docker-compose up --build
```

*   **Frontend Client**: Port `80` (mapped to `http://localhost`)
*   **Backend API**: Port `5000` (mapped to `http://localhost:5000`)
