# MongoDB Setup - Current Status

## ⚠️ Connection Issue

### What Works:
✅ `mongosh` command connects directly to MongoDB Atlas

### What Doesn't Work:
❌ Backend server (Node.js/Mongoose) cannot connect to MongoDB Atlas
❌ Error: "Could not connect to any servers in your MongoDB Atlas cluster"
❌ Mobile app cannot fetch data from backend

## 📋 Possible Causes

Since mongosh connects but Node.js doesn't, the issue might be:

1. **Different IP Addresses**
   - mongosh might be using VPN/proxy IP
   - Node.js process using different IP
   - MongoDB Atlas whitelist only allows mongosh IP

2. **Connection String Issue**
   - mongosh might use different format
   - Node.js needs exact format with Mongoose

3. **Firewall/Network Issue**
   - mongosh connects on port X
   - Node.js connects on different port
   - Corporate firewall blocking Node.js

## 🔍 What You Need to Check

### Check Your Current IP
```bash
# For mongosh context
curl ifconfig.me

# For Node.js context (might differ)
node -e "const https = require('https'); https.get('https://ifconfig.me', res => { res.on('data', d => process.stdout.write(d)); });"
```

### Check MongoDB Atlas Settings
1. Go to https://cloud.mongodb.com
2. Cluster0 → Security → Network Access
3. **Important**: Look at the IP whitelist entry:
   - Is it set to `0.0.0.0/0` (all IPs allowed)?
   - Or a specific IP like `1.2.3.4/32`?

### Check Connection String
In `backend/.env`:
```
MONGO_URI=mongodb+srv://12535_db_user:u3LuRzXk9yYziGuG@cluster0.zqjzh1y.mongodb.net/hackathon_db?retryWrites=true&w=majority
```

## 🛠️ Solutions to Try

### Option 1: Allow All IPs (Quick Fix)
```
1. MongoDB Atlas: Cluster0 → Security → Network Access
2. Edit or create IP whitelist entry
3. Set to: 0.0.0.0/0 (allows all IPs)
4. Click Confirm
5. Wait 2 minutes
6. Try backend again: cd backend && npm start
```

### Option 2: Use Local MongoDB (Alternative)
If you have MongoDB installed locally:
```
1. Start local MongoDB: mongod
2. Update backend/.env:
   MONGO_URI=mongodb://localhost:27017/hackathon_db
3. Start backend: npm start
```

### Option 3: Check MongoDB User Permissions
The user `12535_db_user` might need specific permissions:
1. MongoDB Atlas: Database Access
2. Check user `12535_db_user` has role: `dbOwner` or `readWriteAnyDatabase`
3. Try resetting the password

## ✅ Success Checklist

After trying fixes:

```bash
# Terminal 1: Test connection
cd backend && npm start
# Should show: ✅ Mongoose connected to MongoDB

# Terminal 2: Test API (in another terminal)
curl http://localhost:3000/api/hackathons
# Should show: {"success":true,"data":[...]}

# Terminal 3: Test mobile app
npm start
# Press 'i' for iOS
# Should load WITHOUT error
```

## 🚀 Next Steps

1. **Check MongoDB whitelist** - verify 0.0.0.0/0 is set
2. **Try Option 1** (allow all IPs) - fastest solution
3. **Run backend again** - should connect now
4. **Test API** - curl should return data
5. **Mobile app** - should show data from MongoDB

Let me know what you see in MongoDB Atlas settings!
