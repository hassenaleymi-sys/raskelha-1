import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  FacebookAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc,
  updateDoc,
  collection,
  getDocs,
  deleteDoc,
  query,
  where
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

// CRITICAL: Initialize Firestore with custom databaseId
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const facebookProvider = new FacebookAuthProvider();

export type AppRole = 'citizen' | 'barbach' | 'shop';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: AppRole;
  cin?: string;
  taxId?: string;
  state?: string;
  delegation?: string;
  points: number;
  createdAt: string;
  password?: string;
}

/**
 * Synchronize Firebase Auth user with Firestore users collection
 */
export async function syncUserProfile(user: FirebaseUser, role?: AppRole, extraData?: { name?: string; phone?: string; cin?: string; taxId?: string }): Promise<UserProfile> {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const data = userSnap.data() as UserProfile;
    // Update role or phone if explicitly provided and different
    if (role && data.role !== role) {
      await updateDoc(userRef, { role });
      data.role = role;
    }
    if (extraData?.phone && data.phone !== extraData.phone) {
      await updateDoc(userRef, { phone: extraData.phone });
      data.phone = extraData.phone;
    }
    return data;
  } else {
    // New profile
    const newProfile: UserProfile = {
      uid: user.uid,
      name: extraData?.name || user.displayName || 'مستخدم جديد',
      email: user.email || '',
      phone: extraData?.phone || '',
      role: role || 'citizen',
      cin: extraData?.cin || '',
      taxId: extraData?.taxId || '',
      points: 100, // Welcome gift points
      createdAt: new Date().toISOString()
    };
    await setDoc(userRef, newProfile);
    return newProfile;
  }
}

/**
 * Register with Email & Password
 */
export async function registerWithEmail(email: string, pass: string, role: AppRole, data: { name: string, phone: string, cin?: string, taxId?: string }): Promise<{ user: UserProfile | null; error?: string }> {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, pass);
    await updateProfile(result.user, { displayName: data.name });
    const profile = await syncUserProfile(result.user, role, data);
    return { user: profile };
  } catch (error: any) {
    console.error("Registration Error:", error);
    let msg = 'حدث خطأ أثناء إنشاء الحساب.';
    if (error.code === 'auth/email-already-in-use') msg = 'هذا البريد الإلكتروني مستخدم بالفعل.';
    if (error.code === 'auth/invalid-email') msg = 'البريد الإلكتروني غير صحيح.';
    if (error.code === 'auth/weak-password') msg = 'كلمة المرور ضعيفة جداً.';
    return { user: null, error: msg };
  }
}

/**
 * Login with Email & Password
 */
export async function loginWithEmail(email: string, pass: string): Promise<{ user: UserProfile | null; error?: string }> {
  try {
    const result = await signInWithEmailAndPassword(auth, email, pass);
    const profile = await syncUserProfile(result.user);
    return { user: profile };
  } catch (error: any) {
    console.error("Login Error:", error);
    let msg = 'خطأ في تسجيل الدخول.';
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
      msg = 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
    }
    return { user: null, error: msg };
  }
}

/**
 * Sign in with Google (Gmail)
 */
export async function signInWithGoogle(role: AppRole): Promise<{ user: UserProfile | null; error?: string }> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const profile = await syncUserProfile(result.user, role);
    return { user: profile };
  } catch (error: any) {
    console.error("Google Auth Error:", error);
    if (error.code === 'auth/popup-closed-by-user') {
      return { user: null, error: 'تم إلغاء تسجيل الدخول من قبل المستخدم.' };
    }
    return { user: null, error: error.message || 'حدث خطأ أثناء الاتصال بجوجل.' };
  }
}

/**
 * Sign in with Facebook
 */
export async function signInWithFacebook(role: AppRole): Promise<{ user: UserProfile | null; error?: string }> {
  try {
    const result = await signInWithPopup(auth, facebookProvider);
    const profile = await syncUserProfile(result.user, role);
    return { user: profile };
  } catch (error: any) {
    console.error("Facebook Auth Error:", error);
    if (error.code === 'auth/operation-not-allowed') {
      return { 
        user: null, 
        error: 'تنبيه: لتفعيل الدخول بحساب فيسبوك (Facebook Auth)، يرجى تفعيله في لوحة تحكم Firebase (Console -> Authentication -> Sign-in method -> Add new provider -> Facebook).' 
      };
    }
    if (error.code === 'auth/popup-closed-by-user') {
      return { user: null, error: 'تم إلغاء تسجيل الدخول من فيسبوك.' };
    }
    return { 
      user: null, 
      error: 'يرجى التأكد من تفعيل Facebook Login في Firebase Console أو المحاولة مرة أخرى.' 
    };
  }
}

/**
 * Sign out user
 */
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}
