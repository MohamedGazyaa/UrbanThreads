import { useSelector } from 'react-redux';


export default function ProfileLoyalty() {
 const loyalty = useSelector((state) => state.auth.loyalty);
 const tiers = useSelector((state) => state.gameball.tiers);


 if (!loyalty) return null;


 const { availablePointsBalance, availablePointsValue, currentTier, nextTier, tierProgress } = loyalty;


 const currentTierIndex = tiers.findIndex((t) => t.name === currentTier?.name);


 function segmentFill(i) {
   if (!tiers[i + 1]) return 0;
   if (i < currentTierIndex) return 100;
   if (i === currentTierIndex && nextTier) {
     const from = currentTier.target ?? tiers[i].minProgress;
     const to = nextTier.target ?? tiers[i + 1].minProgress;
     if (to === from) return 0;
     return Math.min(100, Math.max(0, ((tierProgress - from) / (to - from)) * 100));
   }
   return 0;
 }


 return (
   <div className="flex flex-col gap-8">


     {/* 1. Progress Bar */}
     {tiers.length > 0 && (
       <div>
         <h2 className="text-lg font-semibold text-gray-900 mb-6">Tier Progress</h2>
         <div className="flex items-center">
           {tiers.map((tier, i) => (
             <div key={tier.name} className="flex items-center flex-1 last:flex-none">
               <div className="flex flex-col items-center shrink-0">
                 <img src={tier.icon} alt={tier.name} className="w-10 h-10 object-contain" />
                 <span className="text-xs text-gray-500 mt-1 whitespace-nowrap">{tier.name}</span>
               </div>


               {i < tiers.length - 1 && (
                 <div className="flex-1 h-2 bg-gray-200 rounded-full mx-2 relative">
                   <div
                     className="h-full bg-gray-900 rounded-full transition-all duration-500 relative"
                     style={{ width: `${segmentFill(i)}%` }}
                   >
                     {i === currentTierIndex && segmentFill(i) > 0 && (
                       <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 h-7 min-w-7 px-1.5 rounded-full bg-gray-900 text-white text-[11px] font-semibold flex items-center justify-center z-10 shadow whitespace-nowrap">
                         {tierProgress}
                       </div>
                     )}
                   </div>
                 </div>
               )}
             </div>
           ))}
         </div>
       </div>
     )}


     {/* 2 & 3. Balance + Current Tier side by side */}
     <div className="flex gap-4 items-stretch">


       {/* Balance */}
       <div className="flex-1 rounded-xl border border-gray-200 p-5 flex flex-col gap-4">
         <h2 className="text-lg font-semibold text-gray-900">Points Balance</h2>
         <div className="flex flex-col gap-3">
           <div>
             <p className="text-sm text-gray-500 mb-1">Available Points</p>
             <p className="text-3xl font-bold text-gray-900">{availablePointsBalance ?? 0}</p>
           </div>
           <div className="border-t border-gray-100" />
           <div>
             <p className="text-sm text-gray-500 mb-1">Points Value</p>
             <p className="text-3xl font-bold text-gray-900">${availablePointsValue ?? 0}</p>
           </div>
         </div>
       </div>


       {/* Current Tier */}
       {currentTier && (
         <div className="flex-1 rounded-xl border border-gray-200 p-5 flex flex-col gap-4">
           <h2 className="text-lg font-semibold text-gray-900">Current Tier</h2>
           <div className="flex items-center gap-4">
             <img src={currentTier.icon} alt={currentTier.name} className="w-14 h-14 object-contain" />
             <p className="text-xl font-semibold text-gray-900">{currentTier.name}</p>
           </div>
           {nextTier && (
             <p className="text-base text-gray-500 mt-auto text-center">
               <span className="font-semibold text-gray-900 text-lg">{nextTier.target - tierProgress}</span> points to {nextTier.name}
             </p>
           )}
         </div>
       )}


     </div>


   </div>
 );
}
