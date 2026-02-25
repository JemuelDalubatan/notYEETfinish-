# 🚀 Quick Start - MEAN Stack Mode

## 3 Simple Steps to Run Your MEAN Stack ATM

### Step 1: Start MongoDB
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Step 2: Start Backend Server
```bash
# First time only - seed the database
npm run seed

# Start the server
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 3000
📡 API available at http://localhost:3000/api
```

### Step 3: Open Frontend
- Open `index.html` in your browser
- Login with: **1234567890** / **1234**
- Try transactions!

---

## Toggle Between Modes

Edit `config.js`:

```javascript
// For MEAN Stack (with backend)
USE_BACKEND: true

// For localStorage (no backend needed)
USE_BACKEND: false
```

---

## Verify It's Working

### Check Backend:
```bash
# Test API health
curl http://localhost:3000/api/health
```

### Check Database:
```bash
mongosh
use securebank-atm
db.users.find()
db.transactions.find()
```

### Check Frontend:
- Open browser DevTools (F12)
- Go to Console tab
- Look for API request logs
- No errors = working! ✅

---

## Common Issues

**"Cannot connect to MongoDB"**
→ Run `net start MongoDB`

**"Port 3000 already in use"**
→ Change PORT in `.env` file

**"Failed to fetch"**
→ Make sure server is running (`npm run dev`)

---

## That's It!

Your MEAN Stack ATM is now running! 🎉

For more details, see `MEAN_STACK_INTEGRATION_GUIDE.md`
