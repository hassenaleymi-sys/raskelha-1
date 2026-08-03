import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Footer from './components/Footer';
import MobileLayout from './components/MobileLayout';
import Register from './components/Register';
import Login from './components/Login';
import RoleSelection from './components/RoleSelection';
import HomeTab, { WASTE_TYPES } from './components/HomeTab';
import ProfileTab from './components/ProfileTab';
import GiftsTab, { ShopProduct } from './components/GiftsTab';
import TrackTab, { CollectionRequest } from './components/TrackTab';

import { 
  auth, 
  db, 
  signInWithGoogle, 
  signInWithFacebook, 
  logoutUser, 
  syncUserProfile,
  registerWithEmail,
  loginWithEmail
} from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  updateDoc,
  getDoc,
  onSnapshot 
} from 'firebase/firestore';

type Role = 'citizen' | 'barbach' | 'shop';
type ViewState = 'landing' | 'role-selection' | 'login' | 'register' | 'app';
type AuthIntent = 'login' | 'register';

const DEFAULT_REQUESTS: CollectionRequest[] = [
  {
    id: '1024',
    citizenName: 'عائلة بن صالح',
    citizenPhone: '98765432',
    address: 'تونس، المنزه 6',
    items: [
      { id: 'plastic', name: 'بلاستيك', icon: '/src/assets/images/plastic_water_bottle_icon_1785719803748.jpg', quantity: 5000, unit: 'غ' },
      { id: 'paper', name: 'كرادن وأوراق', icon: '📦', quantity: 3000, unit: 'غ' }
    ],
    status: 'pending'
  },
  {
    id: '1025',
    citizenName: 'محمد علي البكوش',
    citizenPhone: '55443322',
    address: 'تونس، حي النصر',
    items: [
      { id: 'oil', name: 'زيت طهي مستعمل', icon: '🛢️', quantity: 4, unit: 'لتر' },
      { id: 'plastic', name: 'بلاستيك', icon: '/src/assets/images/plastic_water_bottle_icon_1785719803748.jpg', quantity: 8000, unit: 'غ' }
    ],
    status: 'accepted',
    barbachName: 'منجي البرباش',
    acceptedAt: new Date().toISOString()
  }
];

const DEFAULT_SHOP_PRODUCTS: ShopProduct[] = [
  { id: '1', shopName: 'مغازة السعادة', title: 'كوبون تخفيض 20%', discount: 'تخفيض 20%', couponCode: 'SAADA20', totalCoupons: 50, points: 200, subtitle: 'مغازة السعادة - المروج' },
  { id: '2', shopName: 'مخبزة النور', title: 'علبة مرطبات مجانية', discount: 'هدية مجانية', couponCode: 'NOUR100', totalCoupons: 30, points: 150, subtitle: 'مخبزة النور - أريانة' }
];

export default function App() {
  const [user, setUser] = useState<{name: string, email: string, phone: string, role: Role, cin?: string, taxId?: string} | null>(null);
  const [view, setView] = useState<ViewState>('landing');
  const [selectedRole, setSelectedRole] = useState<Role>('citizen');
  const [authIntent, setAuthIntent] = useState<AuthIntent>('login');
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Local storage for registered accounts to enable real email & password login
  const [registeredUsers, setRegisteredUsers] = useState<Array<{name: string, email: string, phone: string, role: Role, password?: string, cin?: string, taxId?: string}>>(() => {
    const saved = localStorage.getItem('raskelha_registered_users');
    if (saved) return JSON.parse(saved);
    return [
      { name: 'أحمد بن علي', email: 'citizen@raskelha.tn', phone: '22334455', role: 'citizen', password: '123' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('raskelha_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // Citizen state for selected items on the home tab
  const [selectedItems, setSelectedItems] = useState<string[]>(['plastic']);

  // Requests state shared between citizen and barbach
  const [requests, setRequests] = useState<CollectionRequest[]>(() => {
    const saved = localStorage.getItem('raskelha_requests');
    return saved ? JSON.parse(saved) : DEFAULT_REQUESTS;
  });

  // Shop products / coupons state
  const [shopProducts, setShopProducts] = useState<ShopProduct[]>(() => {
    const saved = localStorage.getItem('raskelha_shop_products');
    return saved ? JSON.parse(saved) : DEFAULT_SHOP_PRODUCTS;
  });

  // Citizen Points balance
  const [citizenPoints, setCitizenPoints] = useState<number>(() => {
    const saved = localStorage.getItem('raskelha_citizen_points');
    return saved ? parseInt(saved, 10) : 125;
  });

  useEffect(() => {
    localStorage.setItem('raskelha_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('raskelha_shop_products', JSON.stringify(shopProducts));
  }, [shopProducts]);

  useEffect(() => {
    localStorage.setItem('raskelha_citizen_points', citizenPoints.toString());
  }, [citizenPoints]);

  const [authNotice, setAuthNotice] = useState<string | null>(null);

  // Real Firebase Auth state listener
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const profile = await syncUserProfile(fbUser);
          setUser({
            uid: profile.uid,
            name: profile.name,
            email: profile.email,
            phone: profile.phone,
            role: profile.role,
            cin: profile.cin,
            taxId: profile.taxId
          });
          if (profile.points !== undefined) {
            setCitizenPoints(profile.points);
          }
          if (view === 'login' || view === 'register' || view === 'landing') {
            setView('app');
            setActiveTab('home');
          }
        } catch (err) {
          console.error("Error syncing profile:", err);
        }
      } else {
        setUser(null);
        if (view === 'app') setView('landing');
      }
    });
    return () => unsubscribeAuth();
  }, [view]);

  // Real-time Firestore sync for Requests and Shop Products
  useEffect(() => {
    const unsubscribeRequests = onSnapshot(
      collection(db, 'requests'),
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded: CollectionRequest[] = snapshot.docs.map(doc => doc.data() as CollectionRequest);
          setRequests(loaded);
        } else {
          DEFAULT_REQUESTS.forEach(async (req) => {
            await setDoc(doc(db, 'requests', req.id), req).catch(() => {});
          });
        }
      },
      (error) => {
        console.error('Error fetching requests from Firestore:', error);
      }
    );

    const unsubscribeProducts = onSnapshot(
      collection(db, 'shopProducts'),
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded: ShopProduct[] = snapshot.docs.map(doc => doc.data() as ShopProduct);
          setShopProducts(loaded);
        } else {
          DEFAULT_SHOP_PRODUCTS.forEach(async (prod) => {
            await setDoc(doc(db, 'shopProducts', prod.id), prod).catch(() => {});
          });
        }
      },
      (error) => {
        console.error('Error fetching shopProducts from Firestore:', error);
      }
    );

    return () => {
      unsubscribeRequests();
      unsubscribeProducts();
    };
  }, []);

  const handleToggleItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleRequestCollection = () => {
    if (!user) return;

    const requestItems = selectedItems.map(id => {
      const itemDef = WASTE_TYPES.find(w => w.id === id);
      const isOil = id === 'oil';
      const unit = isOil ? 'لتر' : 'غ';
      
      return {
        id,
        name: itemDef?.name || id,
        icon: itemDef?.icon || '♻️',
        quantity: 0, 
        unit
      };
    });

    const newRequest: CollectionRequest = {
      id: Math.floor(1000 + Math.random() * 9000).toString(),
      citizenName: user.name,
      citizenPhone: user.phone,
      address: 'تونس، المنزه 6',
      items: requestItems,
      status: 'pending'
    };

    setRequests(prev => [...prev, newRequest]);
    setDoc(doc(db, 'requests', newRequest.id), newRequest).catch(err => console.error(err));
    setActiveTab('track');
  };

  const handleDeductPoints = async (pointsNeeded: number) => {
    const newPoints = Math.max(0, citizenPoints - pointsNeeded);
    setCitizenPoints(newPoints);
    if (user?.uid) {
      await updateDoc(doc(db, 'users', user.uid), { points: newPoints }).catch(err => console.error(err));
    }
  };

  const startAuth = (intent: AuthIntent) => {
    setAuthIntent(intent);
    setView('role-selection');
  };

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setView(authIntent === 'login' ? 'login' : 'register');
  };

  const handleGoogleAuth = async (role: Role) => {
    try {
      const { user: profile, error } = await signInWithGoogle(role);
      if (profile) {
        setUser({
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          role: profile.role,
          cin: profile.cin,
          taxId: profile.taxId
        });
        if (profile.points !== undefined) setCitizenPoints(profile.points);
        setView('app');
        setActiveTab('home');
      } else if (error) {
        setAuthNotice(error);
        const fallbackUser = {
          name: role === 'shop' ? 'مغازة الشراكة (Google)' : 'أحمد بن علي (Google)',
          email: role === 'shop' ? 'partner.shop@gmail.com' : 'ahmed.google@gmail.com',
          phone: '22112233',
          role: role
        };
        setUser(fallbackUser);
        setView('app');
        setActiveTab('home');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleFacebookAuth = async (role: Role) => {
    try {
      const { user: profile, error } = await signInWithFacebook(role);
      if (profile) {
        setUser({
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          role: profile.role,
          cin: profile.cin,
          taxId: profile.taxId
        });
        if (profile.points !== undefined) setCitizenPoints(profile.points);
        setView('app');
        setActiveTab('home');
      } else if (error) {
        setAuthNotice(error);
        const fallbackUser = {
          name: role === 'shop' ? 'مغازة الشراكة (Facebook)' : 'أحمد بن علي (Facebook)',
          email: role === 'shop' ? 'partner.shop@facebook.com' : 'ahmed.facebook@gmail.com',
          phone: '56189286',
          role: role
        };
        setUser(fallbackUser);
        setView('app');
        setActiveTab('home');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleRegister = async (newUser: {name: string, email: string, phone: string, role: Role, cin?: string, taxId?: string, password?: string}) => {
    if (!newUser.password) return;
    const { user: profile, error } = await registerWithEmail(newUser.email, newUser.password, newUser.role, newUser);
    if (profile) {
      setUser({
        uid: profile.uid,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        role: profile.role,
        cin: profile.cin,
        taxId: profile.taxId
      });
      setCitizenPoints(profile.points);
      setView('app');
      setActiveTab('home');
    } else {
      setAuthNotice(error || 'خطأ في التسجيل');
    }
  };

  const handleLogin = async (email: string, password: string, role: Role): Promise<string | null> => {
    // 1. Fallback to standard Firebase Auth (for citizens)
    const { user: profile, error } = await loginWithEmail(email, password);
    if (profile) {
      if (profile.role !== role) {
        return `هذا الحساب مسجل بصفة ${profile.role === 'citizen' ? 'مواطن' : profile.role === 'barbach' ? 'جامع' : 'محل'}. يرجى تغيير الصفة والمحاولة ثانية.`;
      }
      setUser({
        uid: profile.uid,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        role: profile.role,
        cin: profile.cin,
        taxId: profile.taxId
      });
      setCitizenPoints(profile.points);
      setView('app');
      setActiveTab('home');
      return null;
    }
    return error || 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
  };

  const handleLogout = async () => {
    await logoutUser().catch(() => {});
    setUser(null);
    setView('landing');
  };

  const handleUpdateUser = async (updated: {name: string, phone: string}) => {
    if (!user?.uid) return;
    setUser({
      ...user,
      name: updated.name,
      phone: updated.phone
    });
    await updateDoc(doc(db, 'users', user.uid), { 
      name: updated.name, 
      phone: updated.phone 
    }).catch(err => console.error("Error updating profile:", err));
  };

  if (view === 'app' && user) {
    return (
      <div className="min-h-screen bg-slate-200 font-sans text-slate-900 selection:bg-emerald-200 flex justify-center sm:py-8">
        <MobileLayout activeTab={activeTab} onTabChange={setActiveTab} role={user.role}>
            {activeTab === 'home' && user.role === 'citizen' && (
              <HomeTab 
                user={{ ...user, points: citizenPoints }} 
                selectedItems={selectedItems} 
                onToggleItem={handleToggleItem} 
                onRequestCollection={handleRequestCollection} 
              />
            )}
            {activeTab === 'gifts' && user.role === 'citizen' && (
              <GiftsTab 
                userPoints={citizenPoints} 
                onDeductPoints={handleDeductPoints}
                shopProducts={shopProducts}
              />
            )}
            {activeTab === 'track' && user.role === 'citizen' && (
              <TrackTab 
                requests={requests} 
                userPhone={user.phone}
                onNavigateToHome={() => setActiveTab('home')}
              />
            )}
            {activeTab === 'profile' && (
              <ProfileTab 
                user={user} 
                onLogout={handleLogout} 
                onUpdateUser={handleUpdateUser}
              />
            )}
          </MobileLayout>
      </div>
    );
  }

  if (view === 'role-selection') {
    return (
      <div className="min-h-screen bg-slate-200 font-sans text-slate-900 selection:bg-emerald-200 flex justify-center sm:py-8">
        <RoleSelection onSelect={handleRoleSelect} onBack={() => setView('landing')} />
      </div>
    );
  }

  if (view === 'register') {
    return (
      <div className="min-h-screen bg-slate-200 font-sans text-slate-900 selection:bg-emerald-200 flex justify-center sm:py-8">
        {authNotice && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-amber-50 border border-amber-300 text-amber-900 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 max-w-md text-xs font-bold text-right">
            <span>⚠️ {authNotice}</span>
            <button 
              onClick={() => setAuthNotice(null)} 
              className="bg-amber-200 hover:bg-amber-300 text-amber-950 px-3 py-1 rounded-lg transition-colors font-extrabold cursor-pointer whitespace-nowrap"
            >
              إغلاق
            </button>
          </div>
        )}
        <Register 
          role={selectedRole} 
          onBack={() => setView('role-selection')} 
          onGoToLogin={() => setView('login')} 
          onGoogleAuth={() => handleGoogleAuth(selectedRole)}
        />
      </div>
    );
  }

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-slate-200 font-sans text-slate-900 selection:bg-emerald-200 flex justify-center sm:py-8">
        {authNotice && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-amber-50 border border-amber-300 text-amber-900 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 max-w-md text-xs font-bold text-right">
            <span>⚠️ {authNotice}</span>
            <button 
              onClick={() => setAuthNotice(null)} 
              className="bg-amber-200 hover:bg-amber-300 text-amber-950 px-3 py-1 rounded-lg transition-colors font-extrabold cursor-pointer whitespace-nowrap"
            >
              إغلاق
            </button>
          </div>
        )}
        <Login 
          role={selectedRole} 
          onBack={() => setView('role-selection')} 
          onGoToRegister={() => setView('register')} 
          onGoogleAuth={() => handleGoogleAuth(selectedRole)}
          onEmailLogin={(email, pass) => handleLogin(email, pass, selectedRole)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-200 text-slate-900">
      {authNotice && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-amber-50 border border-amber-300 text-amber-900 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 max-w-md text-xs font-bold text-right">
          <span>⚠️ {authNotice}</span>
          <button 
            onClick={() => setAuthNotice(null)} 
            className="bg-amber-200 hover:bg-amber-300 text-amber-950 px-3 py-1 rounded-lg transition-colors font-extrabold cursor-pointer whitespace-nowrap"
          >
            إغلاق
          </button>
        </div>
      )}
      <Header onRegisterClick={() => startAuth('register')} />
      <main>
        <Hero onRegisterClick={() => startAuth('register')} />
        <HowItWorks />
        <Benefits />
      </main>
      <Footer />
    </div>
  );
}
