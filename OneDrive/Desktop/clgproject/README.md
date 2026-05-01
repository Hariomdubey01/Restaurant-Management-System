# Restaurant Management & Ordering Platform MVP

A full-stack web application that enables restaurant owners to manage their business and customers to place orders using a unique restaurant ID (RID).

## Features

### Restaurant Owner Features
- **Authentication**: Register and login with auto-generated RID
- **Dashboard**: View today's orders, revenue, and recent activity
- **Menu Management**: Add, edit, delete dishes with availability toggle
- **Order Management**: Track orders through status pipeline (Pending → Preparing → Ready → Served)
- **Billing**: View completed orders and mark as paid

### Customer Features
- **Authentication**: Register and login as customer
- **Restaurant Access**: Enter RID to access restaurant menu
- **Menu Browsing**: View dishes by category, add to cart
- **Order Placement**: Checkout and submit orders
- **Order Tracking**: Real-time status updates with progress indicator

## Tech Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Supabase
- **Authentication**: JWT tokens
- **Styling**: Custom CSS with modern design system

## Design System

- **Colors**: Navy blue (#1A2B4A), Gold accent (#F5A623), Clean whites and greys
- **Typography**: Inter font family with clear hierarchy
- **Layout**: Card-based UI, generous whitespace, subtle shadows
- **Components**: Status badges, toggle switches, responsive grid

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Supabase account (free)
- npm or yarn

### Installation

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd restaurant-management-platform
   npm run install-all
   ```

2. **Setup Supabase**
   - Follow the detailed guide in `SUPABASE_SETUP.md`
   - Create a Supabase project
   - Get your project credentials
   - Run the database schema

3. **Configure environment variables**
   ```bash
   cd server
   cp .env.example .env
   ```
   
   Update `server/.env` with your Supabase credentials:
   ```
   PORT=5000
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_ANON_KEY=your_anon_public_key
   SUPABASE_SERVICE_KEY=your_service_role_key
   JWT_SECRET=your_secure_jwt_secret_here
   NODE_ENV=development
   ```

4. **Start the application**
   ```bash
   # From root directory - starts both server and client
   npm run dev
   
   # Or start individually:
   # Server (from server directory)
   cd server && npm run dev
   
   # Client (from client directory) 
   cd client && npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Usage Guide

### For Restaurant Owners

1. **Register** as a restaurant owner
2. **Get your RID** from the dashboard (auto-generated)
3. **Add menu items** in Menu Management
4. **Share your RID** with customers
5. **Manage orders** as they come in
6. **Track revenue** in the Billing section

### For Customers

1. **Register** as a customer
2. **Get the RID** from the restaurant staff
3. **Enter RID** on the home page
4. **Browse menu** and add items to cart
5. **Place order** and track status

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Restaurants
- `GET /api/restaurants/:rid` - Get restaurant and menu by RID

### Menu (Owner only)
- `GET /api/menu` - Get restaurant's menu items
- `POST /api/menu` - Add menu item
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item

### Orders
- `POST /api/orders` - Place order (Customer)
- `GET /api/orders/restaurant` - Get restaurant orders (Owner)
- `GET /api/orders/customer` - Get customer orders (Customer)
- `PATCH /api/orders/:id/status` - Update order status (Owner)
- `PATCH /api/orders/:id/paid` - Mark as paid (Owner)
- `GET /api/orders/stats/dashboard` - Dashboard stats (Owner)

## Project Structure

```
restaurant-management-platform/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Auth/       # Login/Register
│   │   │   ├── Owner/      # Owner dashboard, menu, orders
│   │   │   ├── Customer/   # Customer home, menu, tracking
│   │   │   └── Layout/     # Layout components
│   │   ├── contexts/       # React contexts (Auth)
│   │   └── App.js
│   └── package.json
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   └── index.js
└── package.json
```

## Development Notes

- **Polling**: Order status updates use 30-second polling (no WebSockets for MVP)
- **Authentication**: JWT tokens stored in localStorage
- **Responsive**: Mobile-friendly design
- **Error Handling**: Basic error states and loading indicators
- **Validation**: Form validation on both client and server

## Future Enhancements

- QR code generation and scanning
- Real-time updates with WebSockets
- Image upload for menu items
- Payment integration
- Order history and analytics
- Multi-location support
- Push notifications

## License

MIT License