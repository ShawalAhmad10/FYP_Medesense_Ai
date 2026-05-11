// src/services/userService.js
// Mock data services for the user portal

// ─── Mock Medicine Catalog ───
export const MEDICINES = [
  { id: 'm1', name: 'Panadol Extra', generic: 'Paracetamol + Caffeine', category: 'Pain Relief', price: 180, unit: 'Pack of 10', image: null, dosage: '500mg/65mg', manufacturer: 'GSK', inStock: true, requiresPrescription: false, description: 'Effective relief from headaches, body aches, and fever.' },
  { id: 'm2', name: 'Augmentin 625 Duo', generic: 'Amoxicillin + Clavulanate', category: 'Antibiotics', price: 850, unit: 'Pack of 6', image: null, dosage: '625mg', manufacturer: 'GSK', inStock: true, requiresPrescription: true, description: 'Broad-spectrum antibiotic for bacterial infections.' },
  { id: 'm3', name: 'Omeprazole', generic: 'Omeprazole', category: 'Gastrointestinal', price: 320, unit: 'Pack of 14', image: null, dosage: '20mg', manufacturer: 'Getz Pharma', inStock: true, requiresPrescription: false, description: 'Reduces stomach acid production. For GERD and ulcers.' },
  { id: 'm4', name: 'Lipitor', generic: 'Atorvastatin', category: 'Cardiovascular', price: 650, unit: 'Pack of 30', image: null, dosage: '20mg', manufacturer: 'Pfizer', inStock: true, requiresPrescription: true, description: 'Lowers cholesterol levels and reduces cardiovascular risk.' },
  { id: 'm5', name: 'Metformin HCl', generic: 'Metformin', category: 'Diabetes', price: 280, unit: 'Pack of 30', image: null, dosage: '500mg', manufacturer: 'Sami Pharma', inStock: true, requiresPrescription: true, description: 'First-line treatment for Type 2 diabetes mellitus.' },
  { id: 'm6', name: 'Losartan', generic: 'Losartan Potassium', category: 'Cardiovascular', price: 420, unit: 'Pack of 28', image: null, dosage: '50mg', manufacturer: 'Martin Dow', inStock: false, requiresPrescription: true, description: 'Angiotensin II receptor blocker for hypertension.' },
  { id: 'm7', name: 'Cetirizine', generic: 'Cetirizine HCl', category: 'Allergy', price: 120, unit: 'Pack of 10', image: null, dosage: '10mg', manufacturer: 'Platinum Pharma', inStock: true, requiresPrescription: false, description: 'Non-drowsy antihistamine for allergy relief.' },
  { id: 'm8', name: 'Ventolin Inhaler', generic: 'Salbutamol', category: 'Respiratory', price: 750, unit: '1 Inhaler', image: null, dosage: '100mcg', manufacturer: 'GSK', inStock: true, requiresPrescription: true, description: 'Quick-relief bronchodilator for asthma symptoms.' },
  { id: 'm9', name: 'Calpol', generic: 'Paracetamol', category: 'Pediatric', price: 210, unit: 'Syrup 120ml', image: null, dosage: '120mg/5ml', manufacturer: 'GSK', inStock: true, requiresPrescription: false, description: 'Sugar-free children\'s pain & fever relief.' },
  { id: 'm10', name: 'Amlodipine', generic: 'Amlodipine Besylate', category: 'Cardiovascular', price: 350, unit: 'Pack of 30', image: null, dosage: '5mg', manufacturer: 'Searle', inStock: true, requiresPrescription: true, description: 'Calcium channel blocker for hypertension and angina.' },
  { id: 'm11', name: 'Flagyl', generic: 'Metronidazole', category: 'Antibiotics', price: 190, unit: 'Pack of 20', image: null, dosage: '400mg', manufacturer: 'Sanofi', inStock: true, requiresPrescription: true, description: 'Antiprotozoal and antibacterial medication.' },
  { id: 'm12', name: 'Brufen', generic: 'Ibuprofen', category: 'Pain Relief', price: 150, unit: 'Pack of 20', image: null, dosage: '400mg', manufacturer: 'Abbott', inStock: true, requiresPrescription: false, description: 'NSAID for pain, inflammation, and fever.' },
];

// ─── Drug Interaction Database ───
const INTERACTIONS = [
  { drug1: 'Metformin', drug2: 'Atorvastatin', severity: 'mild', description: 'Atorvastatin may slightly increase metformin levels. Monitor blood sugar closely.' },
  { drug1: 'Losartan Potassium', drug2: 'Metformin', severity: 'moderate', description: 'Losartan may enhance the hypoglycemic effect of metformin. Monitor blood glucose.' },
  { drug1: 'Ibuprofen', drug2: 'Losartan Potassium', severity: 'severe', description: 'NSAIDs may reduce the antihypertensive effect of Losartan and increase risk of kidney damage. Avoid concurrent use.' },
  { drug1: 'Amoxicillin + Clavulanate', drug2: 'Metformin', severity: 'mild', description: 'Amoxicillin may rarely affect blood glucose levels in diabetic patients.' },
  { drug1: 'Ibuprofen', drug2: 'Paracetamol + Caffeine', severity: 'moderate', description: 'Combining multiple pain relievers increases risk of liver/kidney damage. Use with caution.' },
  { drug1: 'Metronidazole', drug2: 'Amoxicillin + Clavulanate', severity: 'mild', description: 'This combination is commonly used and generally safe. Monitor for GI side effects.' },
  { drug1: 'Amlodipine Besylate', drug2: 'Atorvastatin', severity: 'moderate', description: 'Amlodipine may increase atorvastatin blood levels. Consider lower statin dose.' },
];

export function checkDrugInteractions(cartItems) {
  const generics = cartItems.map(item => {
    const med = MEDICINES.find(m => m.id === item.id);
    return med ? med.generic : '';
  });

  const found = [];
  for (let i = 0; i < generics.length; i++) {
    for (let j = i + 1; j < generics.length; j++) {
      const interaction = INTERACTIONS.find(
        int => (int.drug1 === generics[i] && int.drug2 === generics[j]) ||
               (int.drug1 === generics[j] && int.drug2 === generics[i])
      );
      if (interaction) {
        found.push({
          ...interaction,
          medicine1: cartItems[i].name,
          medicine2: cartItems[j].name,
        });
      }
    }
  }
  return found;
}

// ─── Mock Recommendations ───
export function getRecommendations(userHistory = []) {
  return [
    { id: 'rec1', medicineId: 'm3', reason: 'Based on your acid reflux history', confidence: 92 },
    { id: 'rec2', medicineId: 'm7', reason: 'Seasonal allergy season approaching', confidence: 87 },
    { id: 'rec3', medicineId: 'm9', reason: 'Popular in your area for children\'s care', confidence: 78 },
    { id: 'rec4', medicineId: 'm12', reason: 'Frequently purchased with Panadol', confidence: 85 },
  ];
}

// ─── Mock Refill Data ───
export function getRefillAlerts() {
  return [
    { id: 'rf1', medicineId: 'm5', name: 'Metformin HCl', lastPurchased: '2026-04-15', daysRemaining: 3, dosage: '500mg twice daily', quantity: 30, status: 'urgent' },
    { id: 'rf2', medicineId: 'm4', name: 'Lipitor', lastPurchased: '2026-04-20', daysRemaining: 8, dosage: '20mg once daily', quantity: 30, status: 'upcoming' },
    { id: 'rf3', medicineId: 'm10', name: 'Amlodipine', lastPurchased: '2026-04-22', daysRemaining: 15, dosage: '5mg once daily', quantity: 30, status: 'scheduled' },
    { id: 'rf4', medicineId: 'm3', name: 'Omeprazole', lastPurchased: '2026-04-10', daysRemaining: 0, dosage: '20mg once daily', quantity: 14, status: 'overdue' },
  ];
}

// ─── Mock Order History ───
export function getOrderHistory() {
  return [
    { id: 'ord001', date: '2026-05-08', items: ['Metformin HCl', 'Lipitor'], total: 930, status: 'delivered', prescription: true },
    { id: 'ord002', date: '2026-04-28', items: ['Panadol Extra', 'Cetirizine'], total: 300, status: 'delivered', prescription: false },
    { id: 'ord003', date: '2026-04-20', items: ['Augmentin 625 Duo'], total: 850, status: 'delivered', prescription: true },
    { id: 'ord004', date: '2026-04-15', items: ['Omeprazole', 'Calpol'], total: 530, status: 'delivered', prescription: false },
  ];
}

// ─── Mock Medication Guidance ───
export function getMedicationGuidance(medicineId) {
  const guidance = {
    'm1': { usage: 'Take 1-2 tablets every 4-6 hours. Maximum 8 tablets in 24 hours.', sideEffects: 'Rare: nausea, allergic reactions.', storage: 'Store below 25°C. Keep away from moisture.', warnings: 'Do not exceed stated dose. Not suitable with other paracetamol products.' },
    'm2': { usage: 'Take 1 tablet every 12 hours with food. Complete the full course.', sideEffects: 'Common: diarrhea, nausea. Rare: allergic rash.', storage: 'Store below 25°C.', warnings: 'Tell your doctor if allergic to penicillin. May affect oral contraceptives.' },
    'm3': { usage: 'Take 1 capsule daily before breakfast. Swallow whole.', sideEffects: 'Common: headache, diarrhea, stomach pain. Rare: vitamin B12 deficiency.', storage: 'Store below 25°C in original package.', warnings: 'Long-term use may increase fracture risk. Regular check-ups recommended.' },
    'm4': { usage: 'Take 1 tablet daily at the same time. Can be taken with or without food.', sideEffects: 'Common: muscle pain, headache. Rare: liver problems.', storage: 'Store at room temperature.', warnings: 'Avoid grapefruit juice. Report unexplained muscle pain immediately.' },
    'm5': { usage: 'Take with meals, 1 tablet twice daily. Start with low dose.', sideEffects: 'Common: nausea, diarrhea, metallic taste. Rare: lactic acidosis.', storage: 'Store below 30°C.', warnings: 'Stop before contrast dye procedures. Monitor kidney function regularly.' },
  };
  return guidance[medicineId] || {
    usage: 'Follow your doctor\'s or pharmacist\'s instructions.',
    sideEffects: 'Consult the package leaflet for side effects information.',
    storage: 'Store in a cool, dry place away from sunlight.',
    warnings: 'Always read the label. Keep out of reach of children.',
  };
}

// ─── Categories ───
export const CATEGORIES = ['All', 'Pain Relief', 'Antibiotics', 'Gastrointestinal', 'Cardiovascular', 'Diabetes', 'Allergy', 'Respiratory', 'Pediatric'];
