# Destiny 3D Prints Marketplace

A modern e-commerce website for selling Destiny-themed 3D printed weapons, armor, and collectibles. Built with React, TypeScript, and ShadCN UI.

## Features

- **Homepage**: Beautiful hero section with featured products
- **Shop**: Full product catalog with filtering and sorting
- **About**: Information about the business and process
- **Request Print**: Custom order form for personalized items
- **Shopping Cart**: Full cart management with quantity controls
- **Checkout**: Complete checkout flow with order summary
- **Responsive Design**: Works seamlessly on desktop and mobile

## Tech Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **ShadCN UI**: High-quality, accessible UI components
- **Lucide React**: Beautiful icon set

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── assets/          # Image assets
├── components/      # Reusable components
│   ├── ui/         # ShadCN UI components
│   └── Header.tsx  # Navigation header
├── context/        # React Context (Cart state)
├── data/           # Static data (products)
├── lib/            # Utility functions
├── pages/          # Page components
│   ├── Home.tsx
│   ├── Shop.tsx
│   ├── About.tsx
│   ├── Request.tsx
│   ├── Cart.tsx
│   └── Checkout.tsx
├── types/          # TypeScript type definitions
├── App.tsx         # Main app component
├── main.tsx        # Application entry point
└── index.css       # Global styles
```

## Features Breakdown

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent cart state using Context API
- Real-time total calculation
- Free shipping over $100

### Product Catalog
- Filter by category
- Sort by name and price
- Detailed product information
- High-quality product images

### Custom Requests
- Form for custom print requests
- Category selection
- Size and budget preferences
- Success confirmation

### Checkout
- Contact information collection
- Shipping address form
- Payment information (demo mode)
- Order summary
- Success confirmation

## Customization

### Adding Products

Edit `src/data/products.ts` to add or modify products:

```typescript
{
  id: '9',
  name: 'Your Product Name',
  description: 'Product description',
  price: 99.99,
  image: '/src/assets/your-image.jpg',
  category: 'Weapons',
}
```

### Styling

The project uses Tailwind CSS with a custom earth-tone color palette:
- Primary colors: Browns and tans (#4b433b to #dbd9d8)
- `tailwind.config.js` - Tailwind configuration
- `src/index.css` - CSS variables for ShadCN UI theme

### Branding

- Logo: Destiny Raid Symbol (`src/assets/RaidSymbol.png`)
- Decorative images are stored in `src/assets/` directory
- Product images use placeholder URLs (replace with actual product photos)

## License

This is a fan-made project. Destiny and all related content are trademarks of Bungie.

## Acknowledgments

- Bungie for creating Destiny
- ShadCN for the beautiful UI components
- The Destiny community for inspiration

