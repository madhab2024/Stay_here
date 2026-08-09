# 💻 StayHere Frontend - React Client Application

The frontend of StayHere is a premium single-page application (SPA) built using React 19 and compiled using Vite (configured with `rolldown-vite` for Rust-native bundling performance). Styling is built on Tailwind CSS v4, dynamic UI components are supported by Radix UI primitives, forms are managed with Formik & Yup, and custom animated interfaces are created using Framer Motion and GSAP.

---

## 🛠️ Technology Stack & Dependencies

The frontend environment uses modern libraries to achieve high performance and premium styling:

*   **Core Framework**: React 19 (Hooks, Context, Dynamic Suspense loaders)
*   **Compiler/Bundler**: Vite with a performance override to `rolldown-vite` (Rust-based bundler)
*   **Styling Engine**: Tailwind CSS v4 (native `@tailwindcss/vite` integration), `class-variance-authority`, `tailwind-merge`
*   **Components & Icons**: Radix UI (Primitives: Avatar, Dialog, Dropdown, Select, Label, Slot) and Lucide React
*   **Authentication Integration**: Firebase Client SDK (OAuth & Google Login verification)
*   **Forms & Validation**: Formik + Yup schemas (for client-side form validation and multi-step inputs)
*   **Animations**: Framer Motion (page transitions, exit animations) and GSAP (interactive micro-animations)
*   **API Client**: Axios (configured with interceptors, base URLs, and CORS credentials)

---

## 📂 Frontend Architecture

The React source code is organized into feature-driven and reuse-oriented folders:

```text
frontend/src/
├── api/             # Axios instance setups and API routing interceptors
├── assets/          # Static files, SVG icons, and branding media
├── auth/            # AuthContext, ProtectedRoute wrapper, and Firebase helpers
├── components/      # Global shared UI blocks (buttons, loaders, search forms)
├── config/          # Environment configuration loaders
├── context/         # React state contexts (LoaderContext, PropertyContext)
├── features/        # Component-level hooks and isolated feature states
├── hooks/           # Global custom hooks (e.g. useLoader, useAuth)
├── layouts/         # Layout grids for specific roles (Customer, Owner, Admin)
├── lib/             # Third-party styling utilities (e.g. tailwindMerge, cn helpers)
├── pages/           # High-level route views (grouped by role)
│   ├── admin/       # Dashboard, Users manager, Host approvals
│   ├── auth/        # Login and Register screens
│   ├── customer/    # Home, search listings, detail cards, bookings checkout
│   ├── owner/       # Host dashboard, listing editor, room pricing manager
│   └── profile/     # Profile tabs and wishlist views
├── services/        # API request functions (Auth, Properties, Bookings services)
├── App.jsx          # Router paths configuration and transition wrappers
└── main.jsx         # React application bootstrapping
```

---

## 🔐 Client-side Routing & Role Authorization

All client-side routes are configured in [App.jsx](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/App.jsx) and guarded using the custom [ProtectedRoute.jsx](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/auth/ProtectedRoute.jsx) wrapper.

### Routes Configuration Table

| Target Page Component | Browser URL Route | Allowed Roles | Guarded | Layout Wrapper |
| :--- | :--- | :--- | :---: | :--- |
| **Login** | `/login` | Public | ❌ | None |
| **Register** | `/register` | Public | ❌ | None |
| **Home (Customer)** | `/customer` | Public | ❌ | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **Explore Properties**| `/customer/properties` | Public | ❌ | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **Property Details** | `/customer/property/:id`| Public | ❌ | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **Saved Listings** | `/customer/saved` (Wishlist) | `customer`, `owner`, `admin`|  | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **Trips / Bookings** | `/customer/trips` | `customer`, `owner`, `admin`|  | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **Booking Checkout** | `/customer/book` | `customer`, `owner`, `admin`|  | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **User Profile** | `/customer/profile` | `customer`, `owner`, `admin`|  | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **Become Host Form** | `/customer/become-host` | `customer`, `owner`, `admin`|  | [CustomerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/CustomerLayout.jsx) |
| **Owner Dashboard** | `/owner/dashboard` | `owner` |  | [OwnerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/OwnerLayout.jsx) |
| **Owner Listings** | `/owner/properties` | `owner` |  | [OwnerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/OwnerLayout.jsx) |
| **Manage Rooms Inventory**| `/owner/properties/:id/rooms`| `owner` |  | [OwnerLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/OwnerLayout.jsx) |
| **Admin Dashboard** | `/admin/dashboard` | `admin` |  | [AdminLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/AdminLayout.jsx) |
| **Users Manager** | `/admin/users` | `admin` |  | [AdminLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/AdminLayout.jsx) |
| **Properties Audit** | `/admin/properties` | `admin` |  | [AdminLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/AdminLayout.jsx) |
| **Host Applications** | `/admin/host-applications` | `admin` |  | [AdminLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/AdminLayout.jsx) |
| **Global Settings** | `/admin/settings` | `admin` |  | [AdminLayout](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/layouts/AdminLayout.jsx) |

---

## 🗃️ Application State Management

1.  **Authentication Provider (`AuthProvider`)**:
    *   **File Location**: [AuthContext.jsx](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/auth/AuthContext.jsx)
    *   Tracks authenticated session `user` schema profile details, JWT Bearer `token`, and current session `role`.
    *   Synchronizes active state variables to browser `localStorage` dynamically.
    *   Exposes helpers: `login()`, `logout()`, `updateUser()`, and `upgradeToOwner()` (triggers Host application approval role updates).
2.  **Loader Provider (`LoaderProvider`)**:
    *   **File Location**: [LoaderContext.jsx](file:///c:/Users/monda/Desktop/Projects/stay_here/frontend/src/context/LoaderContext.jsx)
    *   Provides global control over a screen-blocking load visualizer during long-running async calls (e.g. database imports, Cloudinary file uploads).
    *   Accessed via custom react hook `useLoader`.

---

## ⚙️ Development & Build Configs

### Setup Local Server
1.  Make sure backend API is active on port `5000`.
2.  Verify `.env` configuration file is present inside `frontend/`.
3.  Launch local hot-reload dev compiler:
    ```bash
    npm run dev
    ```

### Production Build compilation
The build process compiles assets, minifies files, and places output in the `dist` directory:
```bash
npm run build
```

---

## 🌐 Production Server & Nginx SPA Routing

When deployed to production, single-page client routing (React Router) requires configuring rewrite fallbacks. Otherwise, reloading any subpath (e.g. `http://domain.com/owner/dashboard`) returns a `404 Not Found` error.

The project includes an Nginx configuration file (`frontend/nginx.conf`) that redirects all query request fallbacks directly to `index.html`:

```nginx
server {
    listen 80;
    server_name localhost;

    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;  # React SPA fallback router
    }

    error_page 500 502 503 504 /50x.html;
    location = /50x.html {
        root /usr/share/nginx/html;
    }
}
```

This is automatically packed and loaded when running the containerized build via [docker-compose.yml](file:///c:/Users/monda/Desktop/Projects/stay_here/docker-compose.yml).
