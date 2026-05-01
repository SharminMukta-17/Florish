# Florish - Quick Setup Guide

## Step-by-Step Installation

### Prerequisites
- PHP 7.4 or higher
- MySQL 5.7 or higher
- A text editor (VS Code recommended)
- Web browser

### Step 1: Extract Files
```
Extract FLORISH.zip to your web server directory:
- On XAMPP: C:\xampp\htdocs\FLORISH
- On WAMP: C:\wamp\www\FLORISH
- On LAMP: /var/www/html/FLORISH
```

### Step 2: Create Database

**Method A: Using phpMyAdmin**
1. Open phpMyAdmin (usually http://localhost/phpmyadmin)
2. Click "New" to create a new database
3. Enter database name: `florish_db`
4. Click "Create"
5. Select the database
6. Go to "SQL" tab
7. Copy and paste contents of `database/schema.sql`
8. Click "Go"

**Method B: Using Command Line**
```bash
mysql -u root -p
CREATE DATABASE florish_db;
USE florish_db;
SOURCE /path/to/database/schema.sql;
```

### Step 3: Configure Database Connection

Edit `api/config.php`:
```php
define('DB_HOST', 'localhost');   // Your DB host
define('DB_USER', 'root');        // Your DB username
define('DB_PASS', '');            // Your DB password
define('DB_NAME', 'florish_db');  // Database name
```

### Step 4: Start Web Server

**Option A: Using XAMPP/WAMP**
1. Start Apache and MySQL from control panel
2. Open http://localhost/FLORISH/index.html

**Option B: Using PHP Built-in Server**
```bash
cd FLORISH
php -S localhost:8000
```
Then open http://localhost:8000

### Step 5: Test the Application

1. Open http://localhost/FLORISH/
2. Click "Sign Up"
3. Create a test account
4. Login and browse products
5. Add items to cart
6. Place an order

## Test Accounts

You can create test accounts through the signup page, or manually insert into database:

```sql
-- Insert test customer
INSERT INTO users (fullname, email, phone, address, password, role) 
VALUES ('Test Customer', 'customer@test.com', '01700000000', '123 Test St', 
        SHA2('password123', 256), 'customer');

-- Insert test florist
INSERT INTO users (fullname, email, phone, address, password, role) 
VALUES ('Test Florist', 'florist@test.com', '01700000001', '456 Flower St', 
        SHA2('password123', 256), 'florist');

-- Insert test admin
INSERT INTO users (fullname, email, phone, address, password, role) 
VALUES ('Test Admin', 'admin@test.com', '01700000002', '789 Admin St', 
        SHA2('password123', 256), 'admin');
```

## File Permissions

Ensure these directories are writable:
```bash
chmod 755 api/
chmod 755 database/
chmod 755 customer/
chmod 755 admin/
chmod 755 florist/
chmod 755 images/
```

## Folder Structure Checklist

- [ ] FLORISH/index.html
- [ ] FLORISH/login.html
- [ ] FLORISH/signup.html
- [ ] FLORISH/about.html
- [ ] FLORISH/contact.html
- [ ] FLORISH/main.js
- [ ] FLORISH/css/style.css
- [ ] FLORISH/api/config.php
- [ ] FLORISH/api/products.php
- [ ] FLORISH/api/orders.php
- [ ] FLORISH/api/users.php
- [ ] FLORISH/database/schema.sql
- [ ] FLORISH/customer/dashboard.html
- [ ] FLORISH/customer/shop.html
- [ ] FLORISH/customer/cart.html
- [ ] FLORISH/customer/orders.html
- [ ] FLORISH/admin/dashboard.html
- [ ] FLORISH/florist/dashboard.html
- [ ] FLORISH/images/Rose.jpg
- [ ] FLORISH/images/Tulip.jpg
- [ ] FLORISH/images/Lily.jpg

## Troubleshooting

### Issue: "Database connection failed"
**Solution:**
- Check MySQL is running
- Verify credentials in config.php
- Check database name is correct
- Verify user has permissions

### Issue: "Blank pages or PHP errors"
**Solution:**
- Enable PHP error display: Add `ini_set('display_errors', 1);` to config.php
- Check error logs
- Ensure all PHP files are in api/ folder

### Issue: "Images not loading"
**Solution:**
- Add image files (Rose.jpg, Tulip.jpg, Lily.jpg) to images/ folder
- Verify file paths in HTML
- Check file permissions (chmod 644)

### Issue: "Cart not persisting"
**Solution:**
- Check browser allows localStorage
- Clear cache and cookies
- Try incognito/private mode

### Issue: "Login not working"
**Solution:**
- Verify user exists in database
- Check passwords match
- Clear browser cookies
- Check for JavaScript errors in console

## Feature Access URLs

| Feature | URL |
|---------|-----|
| Home Page | / |
| Login | /login.html |
| Sign Up | /signup.html |
| Shop | /customer/shop.html |
| Cart | /customer/cart.html |
| Customer Dashboard | /customer/dashboard.html |
| Admin Dashboard | /admin/dashboard.html |
| Florist Dashboard | /florist/dashboard.html |

## API Testing

You can test APIs using Postman or curl:

```bash
# Get all products
curl http://localhost:8000/api/products.php?action=getAll

# Get products by category
curl http://localhost:8000/api/products.php?action=getByCategory&category=roses

# Create order
curl -X POST http://localhost:8000/api/orders.php?action=create \
  -H "Content-Type: application/json" \
  -d '{"customer_id":1,"items":[{"product_id":1,"quantity":2}]}'
```

## Database Tables Summary

| Table | Purpose |
|-------|---------|
| users | Store user information and credentials |
| products | Flower product catalog |
| orders | Customer orders |
| order_items | Items in each order |
| cart | Temporary shopping cart |
| reviews | Product reviews and ratings |

## Next Steps

1. **Deploy to Live Server**
   - Get domain and hosting
   - Upload files via FTP/SSH
   - Create database on hosting
   - Update config.php for live server

2. **Add Payment Gateway**
   - Integrate Stripe or SSLCommerz
   - Add payment processing
   - Update order status on payment

3. **Setup Email Notifications**
   - Configure SMTP
   - Send order confirmations
   - Send delivery notifications

4. **Monitor & Maintain**
   - Regular database backups
   - Monitor server logs
   - Update security patches
   - Track user feedback

## Support & Documentation

- Full documentation: README.md
- API documentation: Each .php file has inline comments
- Database schema: database/schema.sql
- Styling guide: css/style.css

---
**Created:** December 2025
**Project:** Florish E-commerce Platform
