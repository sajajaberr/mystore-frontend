# MyStore - Angular E-Commerce Application

## Description

MyStore is a modern e-commerce web application built with Angular that provides a complete online shopping experience. Users can browse a catalog of products, view detailed product information, add items to their shopping cart with customizable quantities, and complete their purchase through a comprehensive checkout process.

The application demonstrates key Angular concepts including:

- Standalone components architecture
- Service-based state management
- Reactive forms with validation
- Component communication using @Input and @Output decorators
- Event handling with ngModelChange
- Routing and navigation
- HTTP client for data fetching

## Features

- **Product Catalog**: Browse a grid of available products with images, descriptions, and prices
- **Product Details**: View detailed information about individual products
- **Shopping Cart**: Add, update, and remove items with real-time price calculations
- **Checkout Form**: Complete purchase with client-side form validation
- **Order Confirmation**: Receive confirmation with order summary after checkout

## Project Structure

```
src/app/
├── components/
│   ├── product-list/          # Main product catalog page
│   ├── product-item/           # Individual product card component
│   ├── product-item-detail/    # Detailed product view
│   ├── cart/                   # Shopping cart page
│   ├── checkout/               # Checkout form
│   └── confirmation/           # Order confirmation page
├── models/
│   └── product.ts              # Product interface/model
├── services/
│   ├── product.service.ts      # Product data management
│   └── cart.service.ts         # Shopping cart state management
├── app.component.ts            # Root component
├── app.config.ts               # Application configuration
└── app.routes.ts               # Route definitions
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (v17 or higher)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
   npm install
```

### Development Server

Run the development server:

```bash
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The application will automatically reload if you change any source files.

### Build

Build the project for production:

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## Usage

1. **Browse Products**: View all available products on the home page
2. **View Details**: Click "View Details" to see more information about a product
3. **Add to Cart**: Select quantity and click "Add to Cart"
4. **Manage Cart**: View your cart by clicking the cart icon in the navigation
5. **Checkout**: Proceed to checkout and fill in your information
6. **Confirmation**: Review your order confirmation after completing the purchase

## Technologies Used

- **Angular 17+**: Frontend framework with standalone components
- **TypeScript**: Programming language
- **RxJS**: Reactive programming library
- **Angular Router**: Navigation and routing
- **Angular Forms**: Reactive forms with validation
- **HttpClient**: HTTP communication

## Key Angular Concepts Demonstrated

- **Standalone Components**: Modern Angular architecture without NgModules
- **Component Communication**: Using @Input and @Output decorators
- **Event Binding**: Using ngModelChange for form controls
- **Services**: Singleton services for state management
- **Observables**: Asynchronous data handling with RxJS
- **Routing**: Navigation between different views
- **Form Validation**: Client-side validation for user inputs
- **Change Detection**: Manual change detection when needed

## Author

Built as part of the Udacity Angular Fundamentals Nanodegree Program.

## License

This project is licensed for educational purposes.
