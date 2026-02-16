# Deployment Guide - Phase 3 Todo Backend

## 🚀 Deployment Checklist

### Pre-deployment Steps

- [ ] All code reviewed and tested
- [ ] Dependencies updated
- [ ] Environment variables configured
- [ ] Database backups enabled
- [ ] Error logging configured
- [ ] Rate limiting configured
- [ ] CORS origins configured
- [ ] SSL/TLS certificates obtained

## 🔐 Security Configuration

### 1. Environment Variables (CRITICAL)

Use a secrets management system (AWS Secrets Manager, Azure Key Vault, etc.):

```env
# Never commit these values
NODE_ENV=production
JWT_SECRET=<generate-strong-random-string>
JWT_EXPIRY=7d

# Change from default
MONGODB_URI=<production-mongodb-uri>
CORS_ORIGIN=https://yourdomain.com

# Optional
LOG_LEVEL=warn
```

**Generate Strong JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. HTTPS/TLS

Ensure your server uses HTTPS:
- Get certificate from Let's Encrypt or your provider
- Configure in reverse proxy (nginx, Apache)
- Redirect HTTP to HTTPS

### 3. CORS Configuration

```env
# Only allow your frontend domain
CORS_ORIGIN=https://yourdomain.com
```

### 4. Helmet Security Headers

Already configured in `src/index.js`:
```javascript
app.use(helmet()); // Sets security headers
```

## 📊 Deployment Options

### Option 1: Heroku

**Steps:**
1. Install Heroku CLI
2. Create app: `heroku create your-app-name`
3. Set environment variables: `heroku config:set JWT_SECRET=...`
4. Add MongoDB addon: `heroku addons:create mongolab`
5. Deploy: `git push heroku main`

**Procfile:**
```
web: npm start
```

### Option 2: AWS EC2

**Steps:**
1. Launch EC2 instance (Node.js AMI)
2. Install Node.js: `sudo apt-get install nodejs npm`
3. Clone repository: `git clone ...`
4. Install dependencies: `npm install --production`
5. Set environment variables
6. Start with PM2: `pm2 start src/index.js`
7. Configure nginx as reverse proxy

**Nginx Config:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 3: Digital Ocean App Platform

**Steps:**
1. Create new app on Digital Ocean
2. Connect GitHub repository
3. Configure environment variables
4. Set build command: `npm install`
5. Set run command: `npm start`
6. Deploy

### Option 4: Railway.app

**Steps:**
1. Connect GitHub and authorize
2. Select repository
3. Add environment variables
4. Deploy automatically on push

### Option 5: Docker + Kubernetes

**Dockerfile:**
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY src ./src

EXPOSE 5000

CMD ["npm", "start"]
```

**Build and push:**
```bash
docker build -t your-app:latest .
docker tag your-app:latest your-registry/your-app:latest
docker push your-registry/your-app:latest
```

## 📦 Database Setup

### MongoDB Atlas Cloud

1. **Create Account**: https://www.mongodb.com/cloud/atlas
2. **Create Cluster**: Select region closest to servers
3. **Create Database User**: Set username and password
4. **Get Connection String**:
   ```
   mongodb+srv://user:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
   ```
5. **Set in Environment Variable**:
   ```env
   MONGODB_URI=mongodb+srv://user:password@...
   ```

### Backup Strategy

```javascript
// Automate backups
// Option 1: MongoDB Atlas automatic backup (enabled by default)
// Option 2: Use mongodb-backup npm package
// Option 3: Use mongodump regularly

// Example with cron:
// 0 2 * * * mongodump --uri="..." --archive=/backups/backup-$(date +\%Y\%m\%d).gz --gzip
```

## 🔍 Monitoring & Logging

### Application Logs

```javascript
// Use environment variable for log level
const LOG_LEVEL = process.env.LOG_LEVEL || 'info';

// Morgan HTTP logging already configured
app.use(morgan('combined')); // logs to stdout

// Custom logging
console.log(`[${new Date().toISOString()}] ERROR: ...`);
```

### Error Monitoring (Sentry Example)

```javascript
// npm install @sentry/node
const Sentry = require("@sentry/node");

Sentry.init({ 
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1 
});

app.use(Sentry.Handlers.errorHandler());
```

### Performance Monitoring

Monitor these metrics:
- Response times
- Error rates
- Database query times
- Memory usage
- CPU usage
- Request count

## 🚨 Health Checks

### Kubernetes Liveness Probe

```yaml
livenessProbe:
  httpGet:
    path: /api/health
    port: 5000
  initialDelaySeconds: 30
  periodSeconds: 10
```

### Readiness Probe

```yaml
readinessProbe:
  httpGet:
    path: /api/health
    port: 5000
  initialDelaySeconds: 10
  periodSeconds: 5
```

## 🔄 Continuous Integration/Deployment (CI/CD)

### GitHub Actions Example

**.github/workflows/deploy.yml:**
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install dependencies
        run: npm install
        working-directory: ./backend
      
      - name: Run tests
        run: npm test
        working-directory: ./backend
      
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.13.15
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
          appdir: "backend"
```

## 📋 Post-deployment Verification

### 1. Check Health Endpoint
```bash
curl https://your-domain.com/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### 2. Test Authentication
```bash
curl -X POST https://your-domain.com/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test"}'
```

### 3. Test Todo Creation
```bash
curl -X POST https://your-domain.com/api/todos \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"title":"test"}'
```

### 4. Monitor Logs
```bash
# Heroku
heroku logs --tail

# EC2
tail -f /var/log/app.log

# Docker
docker logs -f container-name
```

## 🔧 Scaling Strategies

### Horizontal Scaling (Multiple Instances)

1. **Load Balancer**: Distribute traffic
   - HAProxy
   - Nginx
   - AWS ELB

2. **Session Management**: Store sessions in Redis
   ```javascript
   // Use express-session with Redis store
   const RedisStore = require('connect-redis').default;
   app.use(session({
     store: new RedisStore({ client: redisClient })
   }));
   ```

### Vertical Scaling (Bigger Instance)

- Upgrade server specifications
- Increase RAM and CPU
- Upgrade database tier

### Database Optimization

```javascript
// Add database indexes
todoSchema.index({ userId: 1, isArchived: 1 });

// Use pagination to reduce data transfer
limit: Math.min(query.limit, 100)

// Cache frequently accessed data
// Monitor slow queries
```

## 🚨 Incident Response

### Common Issues & Solutions

**High Memory Usage:**
- Check for memory leaks
- Monitor with: `ps aux | grep node`
- Restart service

**Database Connection Errors:**
- Check connection string
- Verify database is running
- Check firewall rules

**High Error Rate:**
- Check logs
- Verify API key/tokens
- Check database availability

**Slow Response Times:**
- Check database queries
- Monitor CPU usage
- Increase instance size
- Check for DDoS attacks

## 📝 Maintenance Schedule

### Daily
- Monitor error logs
- Check application health
- Monitor resource usage

### Weekly
- Review performance metrics
- Update security patches
- Test backups

### Monthly
- Database optimization
- Performance analysis
- Security audit

### Quarterly
- Dependency updates
- Load testing
- Disaster recovery drill

## 🔐 Production Best Practices

1. **Never commit secrets** to version control
2. **Use strong JWT_SECRET** (32+ random characters)
3. **Enable HTTPS** everywhere
4. **Monitor all errors** and alerts
5. **Backup database** regularly
6. **Keep dependencies** updated
7. **Use rate limiting** for API
8. **Log all requests** for audit trail
9. **Test before deploying** to production
10. **Have rollback plan** for each deployment

## 📞 Support & Documentation

For deployment-specific issues:
1. Check application logs
2. Verify environment variables
3. Test database connection
4. Review API_DOCUMENTATION.md
5. Check server resource usage

## ✅ Final Checklist

- [ ] All environment variables set
- [ ] Database backup plan in place
- [ ] SSL/TLS certificates configured
- [ ] CORS properly configured
- [ ] Error monitoring configured
- [ ] Health checks working
- [ ] Logging implemented
- [ ] Rate limiting configured
- [ ] Security headers enabled
- [ ] All tests passing
- [ ] Performance baseline established
- [ ] Rollback plan documented

---

**Ready for Production!** 🚀
