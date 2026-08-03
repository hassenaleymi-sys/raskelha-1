import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, Truck, Package, Navigation, ArrowRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import L from 'leaflet';
import { WASTE_TYPES } from './HomeTab';

export interface CollectionRequest {
  id: string;
  citizenName: string;
  citizenPhone: string;
  address: string;
  items: {
    id: string;
    name: string;
    icon: string;
    quantity: number;
    unit: string;
  }[];
  status: 'pending' | 'accepted' | 'completed';
  barbachName?: string;
  acceptedAt?: string;
  completedAt?: string;
  finalWeights?: Record<string, number>;
  pointsAwarded?: number;
}

export default function TrackTab({ 
  requests, 
  userPhone,
  onNavigateToHome
}: { 
  requests: CollectionRequest[]; 
  userPhone: string;
  onNavigateToHome: () => void;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [carPos, setCarPos] = useState({ lat: 36.8065, lng: 10.1815 });

  // Get active or most recent request of this user
  const userRequests = requests.filter(r => r.citizenPhone === userPhone);
  const activeRequest = userRequests.find(r => r.status !== 'completed') || userRequests[userRequests.length - 1];

  useEffect(() => {
    if (!mapRef.current || !activeRequest || activeRequest.status === 'completed') return;

    // Reset previous instance if map container got re-rendered
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize map centered around Tunis
    const map = L.map(mapRef.current, {
      zoomControl: false,
      attributionControl: false
    }).setView([36.8065, 10.1815], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);

    // Add user location marker (Home)
    const homeIcon = L.divIcon({
      className: 'custom-home-icon',
      html: '<div style="background: #059669; color: white; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.3); font-weight: bold; border: 2px solid white;">🏠</div>',
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });
    L.marker([36.8065, 10.1815], { icon: homeIcon }).addTo(map).bindPopup('دارك (المنزه)');

    if (activeRequest.status === 'accepted') {
      // Add moving car icon
      const carIcon = L.divIcon({
        className: 'custom-car-icon',
        html: '<div style="background: #2563eb; color: white; width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(37,99,235,0.4); font-size: 18px; border: 2px solid white;">🚚</div>',
        iconSize: [38, 38],
        iconAnchor: [19, 19]
      });

      const movingMarker = L.marker([36.8150, 10.1650], { icon: carIcon }).addTo(map).bindPopup('البرباش في الطريق ليك');
      markerRef.current = movingMarker;
      mapInstanceRef.current = map;

      // Animate car position moving towards [36.8065, 10.1815]
      let startLat = 36.8150;
      let startLng = 10.1650;
      const targetLat = 36.8070;
      const targetLng = 10.1800;
      let progress = 0;

      const interval = setInterval(() => {
        progress += 0.015;
        if (progress > 1) progress = 0; // loop animation

        const currentLat = startLat + (targetLat - startLat) * progress;
        const currentLng = startLng + (targetLng - startLng) * progress;

        if (markerRef.current) {
          markerRef.current.setLatLng([currentLat, currentLng]);
        }
        setCarPos({ lat: currentLat, lng: currentLng });
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    } else {
      // Pending state: show radar ripple on user home
      mapInstanceRef.current = map;
    }
  }, [activeRequest?.id, activeRequest?.status]);

  if (!activeRequest) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 bg-white rounded-3xl border border-slate-100 shadow-sm"
      >
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
          <Truck className="w-10 h-10 text-emerald-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">حتى طلب جمع مازال ما تعدّى</h3>
        <p className="text-slate-500 text-sm max-w-sm mb-8 leading-relaxed">
          اختر أنواع النفايات لي تحب تتخلص منها في صفحتك الرئيسية، والبرباشة المعتمدين يجيوك لباب الدار!
        </p>
        <button
          onClick={onNavigateToHome}
          className="bg-emerald-600 text-white font-bold px-8 py-3.5 rounded-2xl shadow-md hover:bg-emerald-700 active:scale-95 transition-all flex items-center gap-2"
        >
          اطلب جمع توة
          <ArrowRight className="w-5 h-5 rotate-180" />
        </button>
      </motion.div>
    );
  }

  // Define steps status
  const currentStep: number = activeRequest.status === 'pending' ? 2 : activeRequest.status === 'accepted' ? 3 : 4;
  
  const steps = [
    { id: 1, title: 'الطلب تسجّل', description: 'تم تسجيل طلبك بنجاح', icon: Package, status: currentStep >= 1 ? (currentStep === 1 ? 'current' : 'completed') : 'upcoming' },
    { id: 2, title: 'في انتظار قبول البرباش', description: activeRequest.status === 'pending' ? 'جاري البحث عن برباش قريب' : `قبل الطلب: ${activeRequest.barbachName || 'برباش معتمد'}`, icon: Clock, status: currentStep >= 2 ? (currentStep === 2 ? 'current' : 'completed') : 'upcoming' },
    { id: 3, title: 'البرباش جاي في الطريق', description: activeRequest.status === 'accepted' ? 'تنجم تتبع حركتو على الخريطة' : 'الكرهبة باش تتحرك', icon: Truck, status: currentStep >= 3 ? (currentStep === 3 ? 'current' : 'completed') : 'upcoming' },
    { id: 4, title: 'تم الفرز والجمع', description: activeRequest.status === 'completed' ? 'النقاط تصبو في حسابك!' : 'الوزن والمسح بالكود على الباب', icon: CheckCircle2, status: currentStep >= 4 ? (currentStep === 4 ? 'current' : 'completed') : 'upcoming' },
  ];

  const requestSummary = activeRequest.items.map(i => 
    i.quantity > 0 ? `${i.name} (${i.quantity} ${i.unit})` : i.name
  ).join('، ');

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 pb-24 px-1"
    >
      {activeRequest.status === 'completed' ? (
        /* Reward receipt if completed */
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-br from-emerald-600 to-teal-800 text-white p-6 rounded-3xl shadow-xl text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md text-amber-300 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20">
            <Star className="w-8 h-8 fill-current" />
          </div>
          
          <span className="text-emerald-100 text-xs font-bold tracking-wider uppercase bg-white/15 px-3 py-1 rounded-full">عملية جمع ناجحة</span>
          <h2 className="text-2xl font-extrabold mt-3 mb-1">يعطيك الصحة النظافة تبدا منك!</h2>
          <p className="text-emerald-50 text-xs opacity-90 max-w-xs mx-auto mb-6">
            تم التحقق ووزن النفايات ومسح رمز الـ QR على باب بيتك بنجاح بواسطة {activeRequest.barbachName || 'البرباش'}
          </p>

          <div className="bg-white text-slate-800 p-5 rounded-2xl shadow-inner border border-emerald-500/30 text-right space-y-3">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
              <span className="text-slate-500 text-xs font-bold">رقم العملية:</span>
              <span className="font-extrabold text-slate-800">#{activeRequest.id}</span>
            </div>
            
            <div className="space-y-2">
              <span className="text-slate-500 text-xs font-bold block">الكميات الحقيقية المفروزة:</span>
              <div className="bg-slate-50 p-2.5 rounded-xl space-y-1.5 text-xs">
                {activeRequest.items.map((it) => {
                  const finalQty = activeRequest.finalWeights?.[it.id] ?? it.quantity;
                  const isImageIcon = it.icon.startsWith('/');
                  return (
                    <div key={it.id} className="flex justify-between items-center">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        {isImageIcon ? (
                          <img src={it.icon} alt={it.name} className="w-4 h-4 object-contain" referrerPolicy="no-referrer" />
                        ) : (
                          it.icon
                        )} 
                        {it.name}
                      </span>
                      <span className="font-extrabold text-emerald-700">{finalQty} {it.unit}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between items-center pt-2.5 border-t border-slate-100">
              <span className="text-slate-500 text-xs font-bold">النقاط المضافة:</span>
              <span className="font-extrabold text-amber-500 text-lg flex items-center gap-1">
                +{activeRequest.pointsAwarded || 120} كوينز 🪙
              </span>
            </div>
          </div>

          <button
            onClick={onNavigateToHome}
            className="w-full mt-6 bg-white text-emerald-700 font-extrabold py-3.5 rounded-xl hover:bg-slate-50 active:scale-95 transition-all shadow-md shadow-emerald-950/20"
          >
            طلب جمع جديد
          </button>
        </motion.div>
      ) : (
        /* Standard active request status */
        <>
          {/* OpenStreetMap Container */}
          <div className="bg-white p-3 rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-blue-600" />
                خريطة التتبع المباشر (OpenStreetMap)
              </span>
              <span className="text-[10px] text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full font-bold">تحديث حي</span>
            </div>
            
            <div ref={mapRef} className="w-full h-64 rounded-2xl z-0 border border-slate-200 relative">
              {activeRequest.status === 'pending' && (
                <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[1px] rounded-2xl z-10 flex flex-col items-center justify-center text-center p-4">
                  <div className="relative w-16 h-16 mb-3">
                    <span className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
                    <span className="absolute inset-2 rounded-full bg-emerald-500/40 animate-pulse" />
                    <span className="absolute inset-4 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xl">🛰️</span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-800 bg-white shadow px-3 py-1.5 rounded-full border border-slate-100">
                    جاري تحديد مكان كرهبة البرباش القريب...
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Steps Timeline */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-extrabold text-slate-800 mb-6 text-sm">مراحل تسيير طلب التجميع</h4>
            <div className="relative border-r-2 border-slate-100 pr-6 space-y-8">
              {steps.map((step) => (
                <div key={step.id} className="relative">
                  <div className={`absolute -right-8 w-4 h-4 rounded-full border-4 border-white ${
                    step.status === 'completed' ? 'bg-emerald-500' : 
                    step.status === 'current' ? 'bg-blue-500 animate-ping' : 'bg-slate-200'
                  }`} />
                  
                  <div className="flex gap-4">
                    <div className={`p-3 rounded-2xl w-fit ${
                      step.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 
                      step.status === 'current' ? 'bg-blue-50 text-blue-600 shadow-sm border border-blue-100 animate-pulse' : 
                      'bg-slate-50 text-slate-400'
                    }`}>
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <h5 className={`font-extrabold text-sm ${step.status === 'upcoming' ? 'text-slate-400' : 'text-slate-800'}`}>
                        {step.title}
                      </h5>
                      <p className={`text-xs mt-0.5 ${step.status === 'upcoming' ? 'text-slate-300' : 'text-slate-500'}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
}
