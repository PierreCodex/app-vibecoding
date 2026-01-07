# **App Name**: Retail Inventory System

## Core Features:

- Product Table View: Display products in a paginated table with columns for Code, Product, Category, Sale Price, Stock, and Actions (Edit/Delete).
- Product Creation/Edition Modal: Clean form using Tailwind CSS Grid for product creation and edition. Includes fields for all product properties.
- Barcode Scanner Integration: Integrate a barcode scanner using `html5-qrcode`. Open a modal with camera access upon button click. Automatically input scanned code into the 'Code' field.
- Category Management: CRUD operations for managing product categories. Display categories in dropdown selects within the product form.
- Brand Management: CRUD operations for managing product brands. Display brands in dropdown selects within the product form.
- Unit of Measure Management: CRUD operations for managing units of measure.  Display units of measure in dropdown selects within the product form.
- Firestore Integration: Use Firestore to store and retrieve product data. Utilizes collections: `productos`, `categorias`, `marcas`, `unidades_medida`.

## Style Guidelines:

- Primary color: Moderate blue (#5271FF) to evoke trust and stability.
- Background color: Light grayish-blue (#F0F4FF).
- Accent color: Slightly purplish blue (#6A52FF) for interactive elements.
- Headline font: 'Space Grotesk', sans-serif, for headers.
- Body font: 'Inter', sans-serif, for body text and labels.
- Lucide React icons for a consistent and modern look.
- Responsive sidebar for easy navigation on desktop and mobile.
- Subtle animations for transitions and interactive elements to improve user experience.