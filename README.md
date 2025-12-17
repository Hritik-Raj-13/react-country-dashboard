# Countries Dashboard - React Assignment Project

A React application that demonstrates authentication flow and data browsing capabilities using the REST Countries API.

## Features

### Authentication
- **Mock Authentication System**: Signup and login flows with simulated JWT token generation
- **Protected Routes**: Dashboard only accessible to authenticated users
- **Session Management**: Token stored in localStorage
- **Logout Functionality**: Clear session and redirect to login

### Data Dashboard
- **REST Countries API Integration**: Fetches comprehensive country data
- **Interactive Data Table** with:
  - **Sorting**: Click column headers to sort by Name, Population, Region, or Capital
  - **Filtering**: Real-time search by country name
  - **Pagination**: Navigate through results with 10 items per page
- **Complex Data Handling**:
  - Nested data flattened for table display (languages, currencies, capitals)
  - Detailed modal view for each country showing:
    - National flag and coat of arms
    - Complete country information
    - Interactive map links (Google Maps & OpenStreetMap)

## Technology Stack

- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Language**: TypeScript
- **API**: REST Countries API (https://restcountries.com)

## Getting Started

### Prerequisites
- Node.js 18+ installed on your system

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd <project-folder>
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Usage

1. **First Time Users**: Click "Sign up" to create an account (mock authentication)
2. **Login**: Use any email and password to log in
3. **Browse Countries**: View, sort, filter, and explore country data
4. **View Details**: Click the info icon on any row to see detailed information
5. **Logout**: Click the logout button in the header

## Project Structure

```
├── app/
│   ├── page.tsx                 # Root redirect page
│   ├── login/page.tsx          # Login page
│   ├── signup/page.tsx         # Signup page
│   ├── dashboard/page.tsx      # Protected dashboard page
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── countries-table.tsx     # Main data table component
│   ├── country-details-modal.tsx # Country details modal
│   └── ui/                     # shadcn/ui components
└── README.md
```

## Key Implementation Details

### Mock Authentication
- JWT tokens are simulated using base64 encoding
- Tokens stored in localStorage with user information
- Route protection checks for token presence

### Data Handling
- Countries data fetched from REST Countries API
- Complex nested data (languages, currencies) flattened for display
- Efficient client-side sorting and filtering
- Pagination implemented for better performance

### UI/UX Decisions
- Clean, modern interface using shadcn/ui components
- Responsive design for mobile and desktop
- Loading states for better user experience
- Error handling with retry functionality
- Interactive modal for detailed country information

## Assignment Submission

**Developed by**: [Your Name]  
**For**: Pixfirst - Roshan Shrivastava  
**Repository**: [GitHub URL]

## License

This is an assignment project created for educational purposes.
