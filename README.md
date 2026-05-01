# Florish - Online Flower E-commerce Platform

## Project Overview
Florish is a complete online flower e-commerce platform built with HTML, CSS, JavaScript, PHP, and MySQL. It allows customers to browse and purchase flowers, while providing an admin and florist dashboard for management.

## Features

### Customer Features
- ✅ User registration and login
- ✅ Browse flower products by category
- ✅ Add products to shopping cart
- ✅ Place orders
- ✅ View order history and status
- ✅ Customer dashboard with order tracking
- ✅ Product search and filtering
- ✅ Contact form

### Admin Features
- ✅ Dashboard with analytics
- ✅ View all orders and revenue
- ✅ Manage users
- ✅ View system statistics
- ✅ Product management

### Florist Features
- ✅ Dashboard with pending orders
- ✅ View order details
- ✅ Update order status
- ✅ Monthly revenue tracking
- ✅ Inventory management

## Technology Stack

### Frontend
- HTML5
- CSS3 (Responsive Design)
- JavaScript (Vanilla JS)
- LocalStorage for client-side data management

### Backend
- PHP 7.4+
- MySQL 5.7+
- RESTful API architecture

### Database
- MySQL with structured schema
- 7 main tables: users, products, orders, order_items, cart, reviews, payment_records

## Project Structure

```
FLORISH/
├── index.html                 # Home page
├── login.html                 # Login page
├── signup.html                # User registration
├── about.html                 # About page
├── contact.html               # Contact form
├── main.js                    # Main JavaScript
│
├── css/
│   └── style.css              # All styles
│
├── api/
│   ├── config.php             # Database configuration
│   ├── products.php           # Products API
│   ├── orders.php             # Orders API
│   └── users.php              # Users/Auth API
│
├── database/
│   └── schema.sql             # Database schema
│
├── customer/
│   ├── dashboard.html         # Customer dashboard
│   ├── shop.html              # Product shop
│   ├── cart.html              # Shopping cart
│   ├── orders.html            # Order history
│   └── product.html           # Product details
│
├── florist/
│   └── dashboard.html         # Florist dashboard
│
├── admin/
│   └── dashboard.html         # Admin dashboard
│
└── images/
    ├── Rose.jpg               # Product images
    ├── Tulip.jpg
    └── Lily.jpg
```

## Installation & Setup

### 1. Database Setup

```sql
-- Import the database schema
mysql -u root -p < database/schema.sql

-- Or manually create the database:
CREATE DATABASE florish_db;
USE florish_db;
-- Then run the SQL statements from database/schema.sql
```

### 2. Server Setup

Ensure you have:
- PHP 7.4 or higher installed
- MySQL server running
- Local server (Apache/Nginx) or use PHP built-in server

For PHP built-in server:
```bash
php -S localhost:8000
```

### 3. Configuration

Update `api/config.php` with your database credentials:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', 'your_password');
define('DB_NAME', 'florish_db');
```

### 4. File Upload

Place flower images in the `images/` folder:
- Rose.jpg
- Tulip.jpg
- Lily.jpg

## Usage

### For Customers
1. Visit `index.html`
2. Click "Sign Up" to create account or "Login" if already registered
3. Browse flowers in the shop
4. Add items to cart
5. Proceed to checkout
6. View orders in dashboard

### For Florists
1. Login with florist role
2. Access florist dashboard
3. View pending orders
4. Update order status
5. Track monthly revenue

### For Admin
1. Login with admin role
2. Access admin dashboard
3. View all orders and users
4. Monitor system statistics

## API Endpoints

### Products
```
GET  /api/products.php?action=getAll
GET  /api/products.php?action=getById&id=1
GET  /api/products.php?action=getByCategory&category=roses
POST /api/products.php?action=create
PUT  /api/products.php?action=update&id=1
DELETE /api/products.php?action=delete&id=1
```

### Orders
```
GET  /api/orders.php?action=getAll
GET  /api/orders.php?action=getByCustomer&customer_id=1
GET  /api/orders.php?action=getById&id=1
POST /api/orders.php?action=create
PUT  /api/orders.php?action=updateStatus&id=1
```

### Users/Auth
```
POST /api/users.php?action=register
POST /api/users.php?action=login
GET  /api/users.php?action=getProfile&user_id=1
PUT  /api/users.php?action=updateProfile&user_id=1
GET  /api/users.php?action=getAllUsers
```

## Database Schema

### users
- id, fullname, email, phone, address, password, role, created_at, updated_at

### products
- id, name, description, category, price, quantity, image_url, florist_id, created_at, updated_at

### orders
- id, order_number, customer_id, total_amount, status, delivery_address, delivery_date, created_at, updated_at

### order_items
- id, order_id, product_id, quantity, unit_price, subtotal

### cart
- id, user_id, product_id, quantity, added_at

### reviews
- id, product_id, customer_id, rating, comment, created_at

## Features to Add (Future Enhancements)

- [ ] Payment gateway integration (Stripe, SSLCommerz)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Advanced product filtering
- [ ] Product recommendations
- [ ] User reviews and ratings
- [ ] Wishlist functionality
- [ ] Delivery tracking
- [ ] Inventory alerts
- [ ] Marketing campaigns
- [ ] Analytics reports
- [ ] Mobile app

## Security Considerations

- Use HTTPS in production
- Hash passwords with bcrypt
- Implement input validation and sanitization
- Use prepared statements for SQL queries
- Implement CORS properly
- Add rate limiting for APIs
- Validate file uploads
- Implement authentication middleware

## Browser Compatibility
- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers

## Default Sample Data

The database comes with 12 sample products:
- Red Roses Bouquet (৳ 450)
- White Roses (৳ 500)
- Pink Roses Bouquet (৳ 480)
- Yellow Tulips (৳ 400)
- Red Tulips Bouquet (৳ 650)
- Mixed Tulips (৳ 550)
- White Lilies (৳ 500)
- Pink Lilies (৳ 520)
- Mixed Lilies (৳ 600)
- Premium Mixed Bouquet (৳ 999)
- Wedding Bouquet (৳ 1500)
- Anniversary Bouquet (৳ 1200)

## Troubleshooting

### Database Connection Error
- Check MySQL is running
- Verify credentials in config.php
- Ensure florish_db database is created

### Images Not Loading
- Place image files in the images/ folder
- Check file permissions
- Verify image URLs in code

### Cart Not Working
- Clear browser cache
- Check localStorage support
- Verify JavaScript is enabled

### Login Issues
- Clear cookies/session
- Check user exists in database
- Verify password is correct

## Contact & Support
For issues and support:
- Email: support@florish.com
- Phone: +880 1700 000000
- Address: 123 Flower Street, Dhaka, Bangladesh

## License
This project is open source and available under the MIT License.

## Contributors
- Development Team
- Quality Assurance Team
- Design Team

---
**Last Updated:** December 2025
**Version:** 1.0.0
