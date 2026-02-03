# Retailer Hub

A comprehensive financial services platform designed for retailers to offer a wide range of digital services to their customers. This application provides an all-in-one solution for mobile recharges, bill payments, money transfers, banking services, insurance, travel bookings, and more.

## Features

### 🏦 Banking Services
- **AEPS (Aadhaar Enabled Payment System)**: Cash withdrawal and balance inquiry using Aadhaar
- **Money Transfer (DMT)**: Domestic money transfer services
- **MicroATM**: Banking services at your fingertips

### 📱 Recharge Services
- Mobile Recharge (Prepaid & Postpaid)
- DTH Recharge
- FASTag Recharge

### 💡 Utility Services
- Electricity Bill Payment
- Water Bill Payment
- Gas Bill Payment
- Broadband Bill Payment
- LPG Booking
- Credit Card Bill Payment

### ✈️ Travel Services
- IRCTC Train Booking
- Bus Booking

### 🛡️ Insurance Services
- Life Insurance
- Vehicle Insurance

### 🏛️ E-Governance Services
- PAN Card Services
- Aadhaar Services

### 💰 Wallet Management
- Load Wallet
- Transfer Money
- Wallet History & Statistics
- Transaction Reports

### 📊 Additional Features
- Dashboard with quick access to services
- Transaction History & Reports
- Profile Management with KYC Status
- Account Statistics
- Notifications
- Support Center
- Settings Management

## Tech Stack

This project is built with modern web technologies:

- **Vite** - Fast build tool and development server
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **React Router** - Client-side routing
- **shadcn/ui** - Beautiful and accessible UI components
- **Tailwind CSS** - Utility-first CSS framework
- **React Query (TanStack Query)** - Data fetching and state management
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Recharts** - Data visualization
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```sh
   git clone <YOUR_GIT_URL>
   cd retailer-hub
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Start the development server**
   ```sh
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
retailer-hub/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── dashboard/      # Dashboard-specific components
│   │   ├── layout/         # Layout components (Header, Sidebar, etc.)
│   │   ├── profile/         # Profile-related components
│   │   ├── reports/        # Report components
│   │   ├── wallet/         # Wallet components
│   │   └── ui/             # shadcn/ui components
│   ├── pages/              # Page components (routes)
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── App.tsx             # Main application component
├── public/                 # Static assets
└── package.json            # Dependencies and scripts
```

## Key Pages

- `/` - Dashboard (home page)
- `/login` - User authentication
- `/services` - Services overview
- `/wallet` - Wallet management
- `/reports` - Transaction reports
- `/profile` - User profile and settings
- `/transactions` - Transaction history
- `/support` - Customer support
- `/notifications` - User notifications

## Development

### Code Style

This project uses ESLint for code quality. Run `npm run lint` to check for issues.

### Component Library

The project uses [shadcn/ui](https://ui.shadcn.com/) components, which are built on top of Radix UI and styled with Tailwind CSS. Components are located in `src/components/ui/`.

### Styling

- Tailwind CSS is used for styling
- Custom theme configuration can be found in `tailwind.config.ts`
- Global styles are in `src/index.css`

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure code passes linting (`npm run lint`)
4. Submit a pull request

## License

This project is private and proprietary.

## Support

For support and inquiries, please contact the development team or visit the Support page within the application.
