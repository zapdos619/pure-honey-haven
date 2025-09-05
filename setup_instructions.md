# Pure Honey Haven - E-commerce Website

A complete e-commerce solution for your honey business in Bangladesh. This system includes a product showcase website with WhatsApp/Facebook integration for orders.

## Features

- 🍯 Product catalog with database storage
- 📱 Mobile-responsive design
- 🛒 Order via WhatsApp/Facebook Messenger
- 🔧 Admin panel for product management
- 🇧🇩 Optimized for Bangladesh market
- 💾 SQLite database (easy setup)

## Project Structure

```
pure-honey-haven/
├── server.js              # Backend server
├── package.json           # Dependencies
├── honey_store.db         # SQLite database (auto-created)
└── public/
    ├── index.html         # Main website
    └── admin.html         # Admin panel
```

## Installation & Setup

### 1. Install Node.js
Download and install Node.js from https://nodejs.org (version 14 or higher)

### 2. Create Project Directory
```bash
mkdir pure-honey-haven
cd pure-honey-haven
```

### 3. Save Files
Create the following files in your project directory:
- `server.js` (Backend code)
- `package.json` (Dependencies)
- Create `public/` folder
- Save `index.html` in `public/` folder
- Save `admin.html` in `public/` folder

### 4. Install Dependencies
```bash
npm install
```

### 5. Configure Contact Details
Edit `public/index.html` and update the CONFIG section:

```javascript
const CONFIG = {
    whatsappNumber: '8801XXXXXXXXX', // Your WhatsApp number
    facebookPageUsername: 'purehoneyhaven', // Your Facebook page username
};
```

### 6. Start the Server
```bash
npm start
```

Or for development (auto-restart on changes):
```bash
npm run dev
```

### 7. Access Your Website
- **Main Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## Configuration

### WhatsApp Integration
- Get your WhatsApp number in international format (e.g., 8801712345678)
- Update `whatsappNumber` in the CONFIG section

### Facebook Integration
- Get your Facebook page username from your page URL
- Update `facebookPageUsername` in the CONFIG section

## Using the Admin Panel

1. Visit http://localhost:3000/admin
2. Add products with:
   - Product name and price (required)
   - Weight, origin, stock quantity
   - Image URL and description
3. Manage existing products (edit/delete)
4. View statistics

## Sample Products Included

The system comes with 6 sample honey products from different regions of Bangladesh:
- Sundarban Raw Honey
- Litchi Honey
- Black Cumin Honey
- Mustard Flower Honey
- Mixed Forest Honey
- Coconut Blossom Honey

## Database

The system uses SQLite database which is:
- Automatically created on first run
- Stored as `honey_store.db` file
- No complex setup required
- Perfect for small to medium businesses

## Deployment Options

### Local Hosting (Recommended for start)
- Keep running on your computer
- Share via local network
- Use services like ngrok for external access

### Cloud Hosting
- **Heroku**: Easy deployment with git
- **DigitalOcean**: VPS hosting
- **Vercel**: Serverless deployment
- **Railway**: Simple cloud deployment

### Bangladesh Hosting
- **ExonHost**: Local hosting provider
- **WebHouse**: Bangladesh-based hosting
- **HostMight**: Local VPS services

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Add new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Customization

### Colors and Branding
Edit the CSS in `public/index.html` to match your brand colors.

### Add More Product Fields
Modify the database schema in `server.js` and update the admin panel accordingly.

### Payment Integration
Later you can add bKash, Nagad, or other payment gateways by modifying the order flow.

## Security Notes

- This is a basic setup for getting started
- For production, add user authentication for admin panel
- Consider adding HTTPS/SSL certificates
- Implement rate limiting and input validation

## Support

For technical support or customization:
- Check the console for error messages
- Ensure all files are in correct locations
- Verify Node.js and npm are properly installed

## Next Steps

1. Start with this basic setup
2. Test with your actual products
3. Share with customers and get feedback
4. Gradually add features like:
   - Customer accounts
   - Payment integration
   - Inventory alerts
   - Order tracking
   - Email notifications

---

**Made for Pure Honey Haven** 🍯
*Supporting local Bangladesh honey producers*