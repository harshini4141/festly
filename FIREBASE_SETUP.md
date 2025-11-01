This project no longer uses Firebase. Setup and related files have been removed.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `festly` (or your preferred name)
4. Enable/Disable Google Analytics (optional)
5. Click **"Create project"**

---

## Step 2: Register Your Web App

1. In Firebase Console, click the **Web icon** (</>) to add a web app
2. Register app with nickname: `Festly Web App`
3. **Check** "Also set up Firebase Hosting" (optional but recommended)
4. Click **"Register app"**
5. Copy the Firebase configuration object (you'll need this)

Example config you'll receive:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "festly-xxxxx.firebaseapp.com",
  projectId: "festly-xxxxx",
  storageBucket: "festly-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

---

## Step 3: Enable Firebase Services

### A. Firestore Database
1. In Firebase Console, go to **Build > Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development)
4. Select a location (e.g., `us-central` or closest to you)
5. Click **"Enable"**

### B. Authentication
1. Go to **Build > Authentication**
2. Click **"Get started"**
3. Enable **Email/Password** sign-in method
4. Click **"Save"**

### C. Storage (for image uploads)
1. Go to **Build > Storage**
2. Click **"Get started"**
3. Start in **"Test mode"**
4. Click **"Next"** and **"Done"**

---

## Step 4: Install Firebase in Your Project

Open PowerShell in your project directory and run:

```powershell
cd e:\festly\frontend
npm install firebase
```

---

## Step 5: Create Firebase Configuration File

Create a new file: `frontend/src/firebase/config.js`

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase configuration (replace with your actual config)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
```

---

## Step 6: Set Up Firestore Security Rules

In Firebase Console, go to **Firestore Database > Rules** and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null;
    }
    
    // Bookings collection
    match /bookings/{bookingId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (resource.data.customerId == request.auth.uid || 
         resource.data.vendorId == request.auth.uid);
    }
    
    // Reviews collection
    match /reviews/{reviewId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        resource.data.customerId == request.auth.uid;
    }
    
    // Notifications collection
    match /notifications/{notificationId} {
      allow read: if request.auth != null && 
        resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Availability collection
    match /availability/{vendorId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == vendorId;
    }
  }
}
```

Click **"Publish"**.

---

## Step 7: Set Up Storage Security Rules

Go to **Storage > Rules** and replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /portfolio/{userId}/{fileName} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId
        && request.resource.size < 2 * 1024 * 1024 // 2MB limit
        && request.resource.contentType.matches('image/.*');
    }
  }
}
```

Click **"Publish"**.

---

## Step 8: Create Firebase Helper Functions

Create `frontend/src/firebase/auth.js`:

```javascript
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './config';

// Sign Up
export const signUp = async (email, password, userData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      ...userData,
      uid: user.uid,
      email: email,
      createdAt: new Date().toISOString()
    });
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Sign In
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    const userData = userDoc.data();
    
    return { success: true, user: userData };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Sign Out
export const logout = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Auth State Observer
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};
```

---

## Step 9: Create Firestore Helper Functions

Create `frontend/src/firebase/firestore.js`:

```javascript
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where,
  orderBy,
  onSnapshot 
} from 'firebase/firestore';
import { db } from './config';

// Add document
export const addDocument = async (collectionName, data) => {
  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...data,
      createdAt: new Date().toISOString()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Update document
export const updateDocument = async (collectionName, docId, data) => {
  try {
    await updateDoc(doc(db, collectionName, docId), data);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete document
export const deleteDocument = async (collectionName, docId) => {
  try {
    await deleteDoc(doc(db, collectionName, docId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get single document
export const getDocument = async (collectionName, docId) => {
  try {
    const docSnap = await getDoc(doc(db, collectionName, docId));
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    }
    return { success: false, error: 'Document not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get all documents
export const getAllDocuments = async (collectionName) => {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    const documents = [];
    querySnapshot.forEach((doc) => {
      documents.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: documents };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Query documents
export const queryDocuments = async (collectionName, conditions) => {
  try {
    let q = collection(db, collectionName);
    
    if (conditions) {
      const constraints = conditions.map(condition => 
        where(condition.field, condition.operator, condition.value)
      );
      q = query(q, ...constraints);
    }
    
    const querySnapshot = await getDocs(q);
    const documents = [];
    querySnapshot.forEach((doc) => {
      documents.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: documents };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Real-time listener
export const subscribeToCollection = (collectionName, callback) => {
  return onSnapshot(collection(db, collectionName), (snapshot) => {
    const documents = [];
    snapshot.forEach((doc) => {
      documents.push({ id: doc.id, ...doc.data() });
    });
    callback(documents);
  });
};
```

---

## Step 10: Create Storage Helper Functions

Create `frontend/src/firebase/storage.js`:

```javascript
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './config';

// Upload image
export const uploadImage = async (userId, file) => {
  try {
    const fileName = `${Date.now()}_${file.name}`;
    const storageRef = ref(storage, `portfolio/${userId}/${fileName}`);
    
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    
    return { success: true, url: downloadURL };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete image
export const deleteImage = async (imageUrl) => {
  try {
    const imageRef = ref(storage, imageUrl);
    await deleteObject(imageRef);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
```

---

## Step 11: Update Your Components

### Example: Update Login.jsx

```javascript
import { signIn } from '../firebase/auth';

// In your handleLogin function:
const handleLogin = async (e) => {
  e.preventDefault();
  setError('');
  
  const result = await signIn(loginForm.email, loginForm.password);
  
  if (result.success) {
    const user = result.user;
    localStorage.setItem('festly_current_user', JSON.stringify(user));
    
    // Redirect based on role
    if (user.role === 'admin') {
      navigate('/admin-dashboard');
    } else if (user.role === 'vendor') {
      navigate('/vendor-dashboard');
    } else {
      navigate('/customer-dashboard');
    }
  } else {
    setError(result.error);
  }
};
```

---

## Step 12: Environment Variables (Recommended)

Create `.env` file in `frontend/` directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Update `firebase/config.js`:

```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

Add `.env` to `.gitignore`:
```
.env
.env.local
```

---

## Step 13: Deploy to Firebase Hosting (Optional)

1. Install Firebase CLI:
```powershell
npm install -g firebase-tools
```

2. Login to Firebase:
```powershell
firebase login
```

3. Initialize Firebase in your project:
```powershell
cd e:\festly
firebase init
```

Select:
- Hosting
- Use existing project
- Public directory: `frontend/dist`
- Configure as SPA: Yes
- Set up GitHub Actions: No (optional)

4. Build your project:
```powershell
cd frontend
npm run build
```

5. Deploy:
```powershell
cd ..
firebase deploy
```

---

## Step 14: Migrate Data from localStorage

Create a migration script `frontend/src/firebase/migrate.js`:

```javascript
import { addDocument } from './firestore';

export const migrateLocalStorageToFirebase = async (userId) => {
  try {
    // Migrate users
    const users = JSON.parse(localStorage.getItem('festly_users') || '[]');
    for (const user of users) {
      await addDocument('users', user);
    }
    
    // Migrate bookings
    const bookings = JSON.parse(localStorage.getItem('festly_bookings') || '[]');
    for (const booking of bookings) {
      await addDocument('bookings', booking);
    }
    
    // Migrate reviews
    const reviews = JSON.parse(localStorage.getItem('festly_reviews') || '[]');
    for (const review of reviews) {
      await addDocument('reviews', review);
    }
    
    console.log('Migration completed!');
    return { success: true };
  } catch (error) {
    console.error('Migration error:', error);
    return { success: false, error: error.message };
  }
};
```

---

## Quick Start Commands

```powershell
# 1. Install Firebase
cd e:\festly\frontend
npm install firebase

# 2. Create firebase directory
mkdir src\firebase

# 3. Create config files (manually create the files shown above)

# 4. Test locally
npm run dev

# 5. Build for production
npm run build

# 6. Deploy to Firebase (optional)
cd ..
firebase deploy
```

---

## Important Notes

⚠️ **Security:**
- Never commit Firebase config with sensitive data to public repos
- Use environment variables for production
- Review and update security rules before going live

✅ **Testing:**
- Start with test mode rules
- Test all features thoroughly
- Update to production rules when ready

📚 **Documentation:**
- [Firebase Docs](https://firebase.google.com/docs)
- [Firestore Guide](https://firebase.google.com/docs/firestore)
- [Firebase Auth Guide](https://firebase.google.com/docs/auth)

---

## Troubleshooting

### Issue: "Firebase app not initialized"
**Solution:** Make sure you import and call `initializeApp()` before using any Firebase services.

### Issue: "Permission denied"
**Solution:** Check your Firestore security rules and ensure user is authenticated.

### Issue: "Storage upload fails"
**Solution:** Verify Storage rules and file size limits.

### Issue: "CORS errors"
**Solution:** Configure authorized domains in Firebase Console under Authentication > Settings.

---

**Need help?** Check the Firebase Console for real-time error logs and debugging info.
