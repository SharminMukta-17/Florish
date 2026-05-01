# Florish - Testing & Deployment Guide

## Pre-Launch Testing Checklist

### 1. Frontend Testing

#### Navigation & Links
- [ ] Home page loads correctly
- [ ] Navbar links work on all pages
- [ ] Responsive design on mobile (320px, 768px, 1200px+)
- [ ] All buttons are clickable and functional

#### User Authentication
- [ ] Sign up form validates input
- [ ] Login redirects to correct dashboard
- [ ] Logout works from all pages
- [ ] Session persists after page refresh
- [ ] Duplicate email registration blocked

#### Shopping Features
- [ ] Products display correctly
- [ ] Filter by category works
- [ ] Sort by price/name works
- [ ] Add to cart increments count
- [ ] Remove from cart works
- [ ] Cart persists after refresh
- [ ] Checkout calculates total correctly

#### Dashboards
- [ ] Customer dashboard shows correct data
- [ ] Admin dashboard shows analytics
- [ ] Florist dashboard shows pending orders
- [ ] Order history displays correctly

### 2. Backend Testing

#### Database
- [ ] Database connection successful
- [ ] All tables created
- [ ] Sample data inserted
- [ ] Foreign key relationships work

#### API Endpoints

**Products API**
```bash
# Test GET all products
curl "http://localhost:8000/api/products.php?action=getAll"

# Test GET by category
curl "http://localhost:8000/api/products.php?action=getByCategory&category=roses"

# Test product creation
curl -X POST "http://localhost:8000/api/products.php?action=create" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Flower","price":500,"category":"roses","quantity":10}'
```

**Orders API**
```bash
# Test GET all orders
curl "http://localhost:8000/api/orders.php?action=getAll"

# Test order creation
curl -X POST "http://localhost:8000/api/orders.php?action=create" \
  -H "Content-Type: application/json" \
  -d '{"customer_id":1,"items":[{"product_id":1,"quantity":2,"unit_price":450}],"total_amount":900}'
```

**Users API**
```bash
# Test user registration
curl -X POST "http://localhost:8000/api/users.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{"fullname":"Test User","email":"test@example.com","password":"pass123","role":"customer"}'

# Test login
curl -X POST "http://localhost:8000/api/users.php?action=login" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123"}'
```

### 3. Performance Testing

#### Page Load Times
- [ ] Home page loads in < 2 seconds
- [ ] Shop page loads in < 2 seconds
- [ ] Dashboard loads in < 1.5 seconds
- [ ] API responses within 500ms

#### Optimization
- [ ] CSS is minified (optional)
- [ ] JavaScript is optimized
- [ ] Images are compressed
- [ ] No console errors

### 4. Security Testing

- [ ] No sensitive data in localStorage
- [ ] HTTPS ready (when deployed)
- [ ] Input validation on all forms
- [ ] SQL injection prevention (prepared statements)
- [ ] XSS protection
- [ ] CSRF tokens (if implementing later)

### 5. Browser & Device Testing

**Desktop Browsers**
- [ ] Chrome (Latest)
- [ ] Firefox (Latest)
- [ ] Safari (Latest)
- [ ] Edge (Latest)

**Mobile Devices**
- [ ] iPhone 12
- [ ] Android device
- [ ] Tablet (iPad)
- [ ] Landscape orientation

**Screen Sizes**
- [ ] 320px (Mobile Small)
- [ ] 480px (Mobile)
- [ ] 768px (Tablet)
- [ ] 1024px (Laptop)
- [ ] 1920px (Desktop)

## Test Scenarios

### Scenario 1: Complete Customer Journey

1. **Signup**
   - Open signup.html
   - Fill form with valid data
   - Verify account created
   - [ ] Pass

2. **Login**
   - Go to login.html
   - Enter credentials
   - Verify redirects to dashboard
   - [ ] Pass

3. **Browse Products**
   - Click Shop link
   - View all products
   - Filter by category
   - Sort products
   - [ ] Pass

4. **Add to Cart**
   - Add 3 different products
   - Verify cart count updates
   - Add same product again
   - Verify quantity increases
   - [ ] Pass

5. **Checkout**
   - Go to cart
   - Verify total calculated
   - Click Proceed to Checkout
   - Verify order created
   - [ ] Pass

6. **View Orders**
   - Go to Orders page
   - Verify order appears with correct details
   - Check order status
   - [ ] Pass

### Scenario 2: Admin Management

1. **Admin Login**
   - Login as admin
   - Verify dashboard loads
   - [ ] Pass

2. **View Analytics**
   - Check total orders count
   - Check revenue calculation
   - Check user count
   - [ ] Pass

3. **View Orders**
   - Access orders section
   - Filter by status
   - View order details
   - [ ] Pass

### Scenario 3: Florist Workflow

1. **Florist Login**
   - Login as florist
   - Verify dashboard loads
   - [ ] Pass

2. **View Orders**
   - Check pending orders
   - Verify order details
   - [ ] Pass

3. **Update Status**
   - Change order status
   - Verify status updates
   - [ ] Pass

## Bug Report Template

```
TITLE: [Component] Brief description

SEVERITY: Critical / High / Medium / Low

ENVIRONMENT:
- Browser: 
- OS: 
- Device: 

STEPS TO REPRODUCE:
1. 
2. 
3. 

EXPECTED RESULT:

ACTUAL RESULT:

SCREENSHOTS/LOGS:
```

## Performance Metrics to Monitor

| Metric | Target | Actual |
|--------|--------|--------|
| Home Page Load | <2s | |
| Shop Load | <2s | |
| API Response | <500ms | |
| Cart Operations | <100ms | |
| Search | <1s | |
| Mobile Home | <3s | |

## Deployment Checklist

### Before Going Live

**Code**
- [ ] All console errors fixed
- [ ] No debugging code left
- [ ] Sensitive data removed from code
- [ ] Constants reviewed

**Database**
- [ ] Production database created
- [ ] Backup automated
- [ ] Indexes created
- [ ] Credentials updated

**Security**
- [ ] HTTPS certificate installed
- [ ] Database password changed
- [ ] API authentication implemented
- [ ] CORS configured properly
- [ ] Rate limiting enabled
- [ ] File uploads validated

**Configuration**
- [ ] config.php updated for production
- [ ] Error logging enabled
- [ ] File permissions set (644 for files, 755 for directories)
- [ ] Backup strategy in place

**Infrastructure**
- [ ] Domain configured
- [ ] DNS records updated
- [ ] SSL certificate valid
- [ ] Firewall configured
- [ ] Backups scheduled

### Post-Deployment

- [ ] Verify site accessible
- [ ] Run smoke tests
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Verify email notifications (if added)
- [ ] Test payment processing
- [ ] Monitor server resources

## Monitoring & Maintenance

### Daily
- [ ] Check error logs
- [ ] Monitor active users
- [ ] Verify backups completed

### Weekly
- [ ] Analyze user behavior
- [ ] Review performance metrics
- [ ] Check server health
- [ ] Review security logs

### Monthly
- [ ] Database optimization
- [ ] Security updates
- [ ] Performance analysis
- [ ] Backup verification
- [ ] User feedback review

## Performance Optimization Tips

1. **Database**
   - Add indexes to frequently queried columns
   - Use pagination for large result sets
   - Archive old orders

2. **Frontend**
   - Implement lazy loading for images
   - Cache static assets
   - Minimize CSS/JS
   - Use CDN for assets

3. **Backend**
   - Implement caching
   - Use connection pooling
   - Optimize queries
   - Implement rate limiting

4. **Server**
   - Enable gzip compression
   - Use browser caching headers
   - Implement CDN
   - Monitor resource usage

## Rollback Plan

If issues occur after deployment:

```bash
# Restore previous version
git checkout previous-version

# Restore database backup
mysql -u root -p florish_db < backup.sql

# Clear cache
rm -rf /var/www/html/FLORISH/cache/*

# Restart services
systemctl restart apache2 mysql
```

## Version Control

Recommended Git workflow:

```bash
# Development branch
git checkout -b feature/new-feature

# Commit changes
git commit -m "Add new feature"

# Create pull request
git push origin feature/new-feature

# After review, merge to main
git checkout main
git merge feature/new-feature

# Tag release
git tag -a v1.0.0 -m "Release v1.0.0"
```

## Continuous Integration (Optional)

Setup CI/CD pipeline for:
- Automated testing
- Code quality checks
- Database migrations
- Automatic deployment

## Monitoring Tools

Recommended tools to setup:
- Google Analytics (user tracking)
- New Relic (performance monitoring)
- Sentry (error tracking)
- Uptime Robot (availability monitoring)

---
**Document Version:** 1.0
**Last Updated:** December 2025
