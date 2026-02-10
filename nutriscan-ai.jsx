import React, { useState, useEffect } from 'react';
import { Camera, Upload, Home, TrendingUp, MessageCircle, Droplet, Target, Zap, Award, ChevronRight, Plus, X, Send, BarChart3, Moon, Sun, CheckCircle, Apple, Beef, Coffee, Cookie } from 'lucide-react';

export default function NutriScanAI() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [userDetails, setUserDetails] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [scannedFood, setScannedFood] = useState(null);
  const [dailyMeals, setDailyMeals] = useState({ breakfast: [], lunch: [], dinner: [], snacks: [] });
  const [waterIntake, setWaterIntake] = useState(0);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const [streak, setStreak] = useState(7);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [weeklyData, setWeeklyData] = useState([
    { day: 'Mon', calories: 1800 },
    { day: 'Tue', calories: 2100 },
    { day: 'Wed', calories: 1950 },
    { day: 'Thu', calories: 2200 },
    { day: 'Fri', calories: 1850 },
    { day: 'Sat', calories: 2400 },
    { day: 'Sun', calories: 2050 }
  ]);

  // Indian food database with nutrition info
  const foodDatabase = {
    'samosa': { name: 'Samosa', calories: 262, protein: 4, carbs: 28, fats: 15, fiber: 3, vitamins: 'Vitamin A, C', healthScore: 45, portion: '1 piece (100g)', recommendations: 'High in calories. Pair with mint chutney and salad.' },
    'dosa': { name: 'Plain Dosa', calories: 168, protein: 4, carbs: 28, fats: 4, fiber: 2, vitamins: 'Vitamin B, Iron', healthScore: 72, portion: '1 dosa (120g)', recommendations: 'Great breakfast option. Add protein with sambar.' },
    'idli': { name: 'Idli', calories: 39, protein: 2, carbs: 8, fats: 0.3, fiber: 1, vitamins: 'Vitamin B, Iron', healthScore: 88, portion: '1 piece (40g)', recommendations: 'Excellent low-calorie option. Very healthy!' },
    'biryani': { name: 'Chicken Biryani', calories: 290, protein: 18, carbs: 35, fats: 8, fiber: 2, vitamins: 'Vitamin B12, Iron', healthScore: 65, portion: '1 cup (200g)', recommendations: 'Balanced meal. Control portion size for weight loss.' },
    'paneer': { name: 'Paneer Tikka', calories: 180, protein: 14, carbs: 6, fats: 12, fiber: 1, vitamins: 'Calcium, Protein', healthScore: 78, portion: '100g', recommendations: 'Great protein source for vegetarians!' },
    'dal': { name: 'Dal Tadka', calories: 104, protein: 7, carbs: 16, fats: 2, fiber: 4, vitamins: 'Iron, Folate', healthScore: 92, portion: '1 cup (200g)', recommendations: 'Excellent protein and fiber. Very healthy choice!' },
    'roti': { name: 'Roti/Chapati', calories: 71, protein: 3, carbs: 15, fats: 0.4, fiber: 2, vitamins: 'Vitamin B, Iron', healthScore: 85, portion: '1 piece (40g)', recommendations: 'Whole wheat is healthier than refined flour.' },
    'paratha': { name: 'Aloo Paratha', calories: 230, protein: 5, carbs: 32, fats: 9, fiber: 3, vitamins: 'Vitamin C, B6', healthScore: 58, portion: '1 piece (150g)', recommendations: 'High in calories. Best for breakfast with active lifestyle.' },
    'chole': { name: 'Chole (Chickpeas)', calories: 164, protein: 9, carbs: 27, fats: 3, fiber: 8, vitamins: 'Iron, Folate, Magnesium', healthScore: 89, portion: '1 cup (200g)', recommendations: 'Excellent plant protein and fiber source!' },
    'rajma': { name: 'Rajma (Kidney Beans)', calories: 127, protein: 8, carbs: 23, fats: 0.5, fiber: 7, vitamins: 'Iron, Potassium', healthScore: 91, portion: '1 cup (200g)', recommendations: 'Superb for heart health and weight management.' },
    'upma': { name: 'Upma', calories: 147, protein: 4, carbs: 24, fats: 4, fiber: 2, vitamins: 'Vitamin B, Iron', healthScore: 73, portion: '1 cup (150g)', recommendations: 'Good breakfast option. Add vegetables for more nutrition.' },
    'poha': { name: 'Poha', calories: 158, protein: 3, carbs: 30, fats: 3, fiber: 2, vitamins: 'Vitamin C, Iron', healthScore: 76, portion: '1 cup (150g)', recommendations: 'Light and nutritious breakfast. Add peanuts for protein.' },
    'vada': { name: 'Medu Vada', calories: 213, protein: 5, carbs: 20, fats: 12, fiber: 3, vitamins: 'Vitamin B, Protein', healthScore: 52, portion: '1 piece (80g)', recommendations: 'Deep fried. Consume occasionally in moderation.' },
    'pakora': { name: 'Vegetable Pakora', calories: 242, protein: 4, carbs: 22, fats: 15, fiber: 2, vitamins: 'Vitamin A, C', healthScore: 48, portion: '100g (5 pieces)', recommendations: 'High in oil. Limit intake for better health.' },
    'butter chicken': { name: 'Butter Chicken', calories: 280, protein: 20, carbs: 8, fats: 19, fiber: 1, vitamins: 'Vitamin A, B12', healthScore: 62, portion: '1 cup (200g)', recommendations: 'Rich and creamy. Balance with vegetables and salad.' },
    'palak paneer': { name: 'Palak Paneer', calories: 195, protein: 11, carbs: 9, fats: 13, fiber: 3, vitamins: 'Vitamin A, K, Calcium, Iron', healthScore: 82, portion: '1 cup (200g)', recommendations: 'Nutritious with spinach and protein. Great choice!' },
    'aloo gobi': { name: 'Aloo Gobi', calories: 125, protein: 3, carbs: 20, fats: 4, fiber: 4, vitamins: 'Vitamin C, B6, K', healthScore: 75, portion: '1 cup (150g)', recommendations: 'Low calorie vegetable dish. Very healthy!' },
    'tandoori chicken': { name: 'Tandoori Chicken', calories: 165, protein: 24, carbs: 2, fats: 6, fiber: 0, vitamins: 'Vitamin B12, Niacin', healthScore: 87, portion: '1 piece (150g)', recommendations: 'High protein, low fat. Excellent for fitness goals!' },
    'lassi': { name: 'Sweet Lassi', calories: 150, protein: 6, carbs: 24, fats: 3, fiber: 0, vitamins: 'Calcium, Vitamin D', healthScore: 68, portion: '1 glass (200ml)', recommendations: 'Good for gut health. Choose plain over sweet for less sugar.' },
    'gulab jamun': { name: 'Gulab Jamun', calories: 175, protein: 2, carbs: 28, fats: 7, fiber: 0, vitamins: 'Minimal', healthScore: 35, portion: '1 piece (50g)', recommendations: 'High sugar dessert. Consume rarely as a treat.' },
    'jalebi': { name: 'Jalebi', calories: 150, protein: 1, carbs: 28, fats: 4, fiber: 0, vitamins: 'Minimal', healthScore: 32, portion: '1 piece (40g)', recommendations: 'Very high in sugar. Occasional indulgence only.' },
    'khichdi': { name: 'Khichdi', calories: 120, protein: 5, carbs: 22, fats: 2, fiber: 3, vitamins: 'Vitamin B, Iron', healthScore: 84, portion: '1 cup (200g)', recommendations: 'Easy to digest, balanced meal. Great for all ages!' },
    'pav bhaji': { name: 'Pav Bhaji', calories: 290, protein: 7, carbs: 42, fats: 11, fiber: 5, vitamins: 'Vitamin A, C, K', healthScore: 63, portion: '1 serving (250g)', recommendations: 'Lots of vegetables but high in butter. Moderate portions.' },
    'vada pav': { name: 'Vada Pav', calories: 286, protein: 6, carbs: 38, fats: 12, fiber: 3, vitamins: 'Vitamin C, B6', healthScore: 51, portion: '1 piece (150g)', recommendations: 'Street food favorite. High calories, eat mindfully.' },
    'thali': { name: 'Vegetarian Thali', calories: 520, protein: 18, carbs: 68, fats: 18, fiber: 12, vitamins: 'Complete nutrition', healthScore: 86, portion: '1 thali', recommendations: 'Balanced complete meal with variety. Excellent choice!' },
    'fruit salad': { name: 'Mixed Fruit Salad', calories: 85, protein: 1, carbs: 21, fats: 0.3, fiber: 4, vitamins: 'Vitamin C, A, Potassium', healthScore: 95, portion: '1 cup (150g)', recommendations: 'Excellent source of vitamins and fiber. Perfect snack!' },
    'banana': { name: 'Banana', calories: 89, protein: 1, carbs: 23, fats: 0.3, fiber: 3, vitamins: 'Potassium, Vitamin B6, C', healthScore: 92, portion: '1 medium (118g)', recommendations: 'Great pre-workout snack. Good source of quick energy!' },
    'apple': { name: 'Apple', calories: 52, protein: 0.3, carbs: 14, fats: 0.2, fiber: 2.4, vitamins: 'Vitamin C, Potassium', healthScore: 94, portion: '1 medium (182g)', recommendations: 'Perfect healthy snack. An apple a day keeps doctor away!' },
    'egg': { name: 'Boiled Egg', calories: 68, protein: 6, carbs: 0.6, fats: 5, fiber: 0, vitamins: 'Vitamin D, B12, A', healthScore: 90, portion: '1 large egg (50g)', recommendations: 'Excellent protein source. Great for breakfast!' },
    'omelette': { name: 'Vegetable Omelette', calories: 154, protein: 11, carbs: 4, fats: 11, fiber: 1, vitamins: 'Vitamin A, D, B12', healthScore: 83, portion: '2 eggs (120g)', recommendations: 'High protein breakfast. Add veggies for extra nutrition!' },
    'milk': { name: 'Whole Milk', calories: 61, protein: 3, carbs: 5, fats: 3, fiber: 0, vitamins: 'Calcium, Vitamin D, B12', healthScore: 80, portion: '100ml', recommendations: 'Good source of calcium. Choose low-fat for weight loss.' },
    'tea': { name: 'Indian Chai (with milk & sugar)', calories: 45, protein: 1, carbs: 8, fats: 1, fiber: 0, vitamins: 'Minimal', healthScore: 55, portion: '1 cup (150ml)', recommendations: 'Reduce sugar for better health. Add ginger for benefits!' },
    'coffee': { name: 'Coffee (with milk)', calories: 38, protein: 2, carbs: 5, fats: 1, fiber: 0, vitamins: 'Minimal', healthScore: 65, portion: '1 cup (150ml)', recommendations: 'Moderate caffeine. Avoid late evening consumption.' },
    'rice': { name: 'Steamed White Rice', calories: 130, protein: 2.7, carbs: 28, fats: 0.3, fiber: 0.4, vitamins: 'Minimal', healthScore: 60, portion: '1 cup (158g)', recommendations: 'Choose brown rice for more fiber and nutrients.' },
    'salad': { name: 'Green Salad', calories: 25, protein: 1, carbs: 5, fats: 0.2, fiber: 2, vitamins: 'Vitamin A, K, C, Folate', healthScore: 98, portion: '1 bowl (150g)', recommendations: 'Excellent low-calorie nutrition. Add protein for complete meal!' },
  };

  // Health tips
  const healthTips = [
    "Stay hydrated! Drink 8-10 glasses of water daily.",
    "Eat mindfully. Chew slowly and enjoy your food.",
    "Include protein in every meal for better satiety.",
    "Add colorful vegetables to boost vitamin intake.",
    "Walk for 30 minutes daily for better health.",
    "Sleep 7-8 hours for optimal metabolism.",
    "Reduce sugar intake for better energy levels.",
    "Choose whole grains over refined flour.",
    "Plan your meals to avoid unhealthy choices.",
    "Practice portion control for weight management."
  ];

  useEffect(() => {
    // Check if user details exist in localStorage
    const savedDetails = localStorage.getItem('nutriScanUserDetails');
    if (savedDetails) {
      setUserDetails(JSON.parse(savedDetails));
      setCurrentScreen('home');
    } else {
      // Show splash for 2 seconds
      setTimeout(() => setCurrentScreen('onboarding'), 2000);
    }

    // Load saved data
    const savedMeals = localStorage.getItem('nutriScanMeals');
    if (savedMeals) setDailyMeals(JSON.parse(savedMeals));

    const savedWater = localStorage.getItem('nutriScanWater');
    if (savedWater) setWaterIntake(parseInt(savedWater));
  }, []);

  // Calculate daily calorie goal based on user details
  const calculateCalorieGoal = (details) => {
    if (!details) return 2000;
    
    // BMR calculation (Mifflin-St Jeor Equation)
    let bmr;
    if (details.gender === 'male') {
      bmr = 10 * details.weight + 6.25 * details.height - 5 * details.age + 5;
    } else {
      bmr = 10 * details.weight + 6.25 * details.height - 5 * details.age - 161;
    }

    // Activity multiplier
    const activityMultipliers = { low: 1.2, medium: 1.55, high: 1.9 };
    let tdee = bmr * activityMultipliers[details.activity];

    // Adjust for goal
    if (details.goal === 'lose') tdee -= 500;
    else if (details.goal === 'gain') tdee += 500;

    return Math.round(tdee);
  };

  // Calculate consumed calories
  const calculateConsumedCalories = () => {
    let total = 0;
    Object.values(dailyMeals).forEach(meals => {
      meals.forEach(meal => total += meal.calories);
    });
    return total;
  };

  // Calculate macros
  const calculateMacros = () => {
    let protein = 0, carbs = 0, fats = 0;
    Object.values(dailyMeals).forEach(meals => {
      meals.forEach(meal => {
        protein += meal.protein;
        carbs += meal.carbs;
        fats += meal.fats;
      });
    });
    return { protein, carbs, fats };
  };

  // AI Food Detection Simulation
  const detectFood = (image) => {
    // Simulate AI detection with random selection from database
    const foodKeys = Object.keys(foodDatabase);
    const randomFood = foodKeys[Math.floor(Math.random() * foodKeys.length)];
    
    setTimeout(() => {
      setScannedFood(foodDatabase[randomFood]);
      setShowCamera(false);
      setCurrentScreen('foodResult');
    }, 1500);
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
        detectFood(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Add meal to tracking
  const addMealToTracking = (mealType) => {
    if (scannedFood) {
      const newMeals = { ...dailyMeals };
      newMeals[mealType].push(scannedFood);
      setDailyMeals(newMeals);
      localStorage.setItem('nutriScanMeals', JSON.stringify(newMeals));
      setCurrentScreen('home');
      setScannedFood(null);
    }
  };

  // AI Chatbot responses
  const getChatbotResponse = (message) => {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('calories') && lowerMsg.includes('samosa')) {
      return "A typical samosa (100g) contains about 262 calories with 15g fats, 28g carbs, and 4g protein. It's high in calories, so enjoy in moderation! 🥟";
    } else if (lowerMsg.includes('low-carb') || lowerMsg.includes('low carb')) {
      return "Here are some great low-carb Indian options:\n\n🥗 Tandoori Chicken (2g carbs)\n🥬 Palak Paneer (9g carbs)\n🍳 Egg Omelette (4g carbs)\n🥒 Green Salad (5g carbs)\n🍗 Paneer Tikka (6g carbs)\n\nPair with dal for complete nutrition!";
    } else if (lowerMsg.includes('dairy') || lowerMsg.includes('milk')) {
      return "Dairy can be part of a healthy weight loss diet! 🥛\n\nBenefits:\n✅ High in protein (keeps you full)\n✅ Good source of calcium\n✅ Helps build muscle\n\nTips:\n• Choose low-fat options\n• Watch portion sizes\n• Avoid added sugar in flavored yogurt\n\nModeration is key!";
    } else if (lowerMsg.includes('protein')) {
      return "Great protein sources for Indians:\n\n🥚 Eggs - 6g per egg\n🫘 Dal/Lentils - 9g per cup\n🧀 Paneer - 14g per 100g\n🍗 Chicken - 24g per 100g\n🥜 Chickpeas - 9g per cup\n\nAim for 0.8-1g protein per kg body weight daily!";
    } else if (lowerMsg.includes('weight loss') || lowerMsg.includes('lose weight')) {
      return "Healthy weight loss tips:\n\n1️⃣ Create calorie deficit (500 cal/day)\n2️⃣ Eat protein with every meal\n3️⃣ Add fiber-rich foods\n4️⃣ Stay hydrated (8-10 glasses)\n5️⃣ Walk 10,000 steps daily\n6️⃣ Sleep 7-8 hours\n7️⃣ Reduce sugar & processed foods\n\nSlow and steady wins! 🎯";
    } else if (lowerMsg.includes('breakfast')) {
      return "Healthy Indian breakfast options:\n\n🥣 Oats Upma\n🍳 Egg Omelette with veggies\n🫓 Moong Dal Cheela\n🥞 Poha with peanuts\n🍌 Banana with peanut butter\n🥛 Smoothie bowl\n\nInclude protein for lasting energy!";
    } else if (lowerMsg.includes('water')) {
      return "Water intake guidelines:\n\n💧 Drink 8-10 glasses (2-3 liters) daily\n💧 More if you exercise\n💧 Start your day with warm water\n💧 Drink before meals for better digestion\n💧 Carry a water bottle\n\nStay hydrated for better health! 💙";
    } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
      return "Hello! 👋 I'm your AI nutrition assistant. Ask me about:\n\n• Calorie content of foods\n• Healthy meal suggestions\n• Weight loss tips\n• Nutrition advice\n\nHow can I help you today?";
    } else {
      return "I can help you with nutrition queries! Try asking:\n\n• 'How many calories in biryani?'\n• 'Suggest a low-carb lunch'\n• 'Is dairy good for weight loss?'\n• 'High protein breakfast ideas'\n\nWhat would you like to know? 😊";
    }
  };

  const sendMessage = () => {
    if (chatInput.trim()) {
      const userMsg = { type: 'user', text: chatInput };
      const botResponse = { type: 'bot', text: getChatbotResponse(chatInput) };
      
      setChatMessages([...chatMessages, userMsg, botResponse]);
      setChatInput('');
    }
  };

  // Save user details
  const saveUserDetails = (details) => {
    setUserDetails(details);
    localStorage.setItem('nutriScanUserDetails', JSON.stringify(details));
    setCurrentScreen('home');
  };

  const theme = {
    bg: darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 via-teal-50 to-blue-50',
    card: darkMode ? 'bg-gray-800' : 'bg-white',
    text: darkMode ? 'text-white' : 'text-gray-900',
    textSecondary: darkMode ? 'text-gray-300' : 'text-gray-600',
    border: darkMode ? 'border-gray-700' : 'border-gray-200',
    gradient: darkMode ? 'from-green-600 to-teal-600' : 'from-green-400 to-teal-500',
  };

  // SPLASH SCREEN
  if (currentScreen === 'splash') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-teal-500 to-blue-500 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="bg-white rounded-full p-8 mb-6 inline-block shadow-2xl">
            <Camera className="w-20 h-20 text-green-500" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-3">NutriScan AI</h1>
          <p className="text-xl text-white opacity-90">Eat Smart. Live Better.</p>
        </div>
      </div>
    );
  }

  // ONBOARDING SCREEN
  if (currentScreen === 'onboarding') {
    const [formData, setFormData] = useState({
      age: '',
      height: '',
      weight: '',
      gender: '',
      activity: '',
      goal: ''
    });

    return (
      <div className={`min-h-screen ${theme.bg} p-6 flex items-center justify-center`}>
        <div className={`${theme.card} rounded-3xl shadow-2xl p-8 max-w-md w-full`}>
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-green-400 to-teal-500 rounded-full p-4 inline-block mb-4">
              <Target className="w-12 h-12 text-white" />
            </div>
            <h2 className={`text-3xl font-bold ${theme.text} mb-2`}>Let's Get Started!</h2>
            <p className={theme.textSecondary}>Tell us about yourself</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block ${theme.textSecondary} mb-2`}>Age</label>
              <input
                type="number"
                placeholder="25"
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})}
                className={`w-full p-3 rounded-xl border ${theme.border} ${theme.card} ${theme.text} focus:ring-2 focus:ring-green-500 outline-none`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block ${theme.textSecondary} mb-2`}>Height (cm)</label>
                <input
                  type="number"
                  placeholder="170"
                  value={formData.height}
                  onChange={(e) => setFormData({...formData, height: e.target.value})}
                  className={`w-full p-3 rounded-xl border ${theme.border} ${theme.card} ${theme.text} focus:ring-2 focus:ring-green-500 outline-none`}
                />
              </div>
              <div>
                <label className={`block ${theme.textSecondary} mb-2`}>Weight (kg)</label>
                <input
                  type="number"
                  placeholder="70"
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                  className={`w-full p-3 rounded-xl border ${theme.border} ${theme.card} ${theme.text} focus:ring-2 focus:ring-green-500 outline-none`}
                />
              </div>
            </div>

            <div>
              <label className={`block ${theme.textSecondary} mb-2`}>Gender</label>
              <div className="grid grid-cols-2 gap-3">
                {['male', 'female'].map(g => (
                  <button
                    key={g}
                    onClick={() => setFormData({...formData, gender: g})}
                    className={`p-3 rounded-xl border-2 ${formData.gender === g ? 'border-green-500 bg-green-50' : theme.border} ${theme.text} transition-all`}
                  >
                    {g.charAt(0).toUpperCase() + g.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block ${theme.textSecondary} mb-2`}>Activity Level</label>
              <div className="grid grid-cols-3 gap-2">
                {['low', 'medium', 'high'].map(a => (
                  <button
                    key={a}
                    onClick={() => setFormData({...formData, activity: a})}
                    className={`p-3 rounded-xl border-2 text-sm ${formData.activity === a ? 'border-green-500 bg-green-50' : theme.border} ${theme.text} transition-all`}
                  >
                    {a.charAt(0).toUpperCase() + a.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block ${theme.textSecondary} mb-2`}>Health Goal</label>
              <div className="space-y-2">
                {[
                  { key: 'lose', label: 'Lose Weight', icon: '📉' },
                  { key: 'maintain', label: 'Maintain', icon: '⚖️' },
                  { key: 'gain', label: 'Gain Muscle', icon: '💪' }
                ].map(g => (
                  <button
                    key={g.key}
                    onClick={() => setFormData({...formData, goal: g.key})}
                    className={`w-full p-3 rounded-xl border-2 flex items-center ${formData.goal === g.key ? 'border-green-500 bg-green-50' : theme.border} ${theme.text} transition-all`}
                  >
                    <span className="mr-3">{g.icon}</span>
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                if (formData.age && formData.height && formData.weight && formData.gender && formData.activity && formData.goal) {
                  saveUserDetails(formData);
                }
              }}
              className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Start Your Journey 🚀
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CAMERA/SCAN SCREEN
  if (showCamera) {
    return (
      <div className="min-h-screen bg-black flex flex-col">
        <div className="flex-1 relative flex items-center justify-center">
          <div className="text-center">
            <Camera className="w-24 h-24 text-white mx-auto mb-4 animate-pulse" />
            <p className="text-white text-xl mb-8">Position food in frame</p>
            
            <label className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold cursor-pointer inline-block shadow-xl hover:shadow-2xl transition-all">
              Upload Photo
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        </div>
        
        <div className="p-6">
          <button
            onClick={() => setShowCamera(false)}
            className="w-full bg-white text-gray-900 py-4 rounded-xl font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // FOOD RESULT SCREEN
  if (currentScreen === 'foodResult' && scannedFood) {
    return (
      <div className={`min-h-screen ${theme.bg} p-6`}>
        <div className={`${theme.card} rounded-3xl shadow-2xl overflow-hidden max-w-2xl mx-auto`}>
          {/* Image */}
          <div className="h-64 bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center">
            {uploadedImage ? (
              <img src={uploadedImage} alt="Food" className="w-full h-full object-cover" />
            ) : (
              <Camera className="w-24 h-24 text-white opacity-50" />
            )}
          </div>

          <div className="p-6">
            {/* Food Name */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className={`text-3xl font-bold ${theme.text} mb-1`}>{scannedFood.name}</h2>
                <p className={theme.textSecondary}>{scannedFood.portion}</p>
              </div>
              <div className={`text-4xl font-bold ${scannedFood.healthScore >= 80 ? 'text-green-500' : scannedFood.healthScore >= 60 ? 'text-yellow-500' : 'text-orange-500'}`}>
                {scannedFood.healthScore}
              </div>
            </div>

            {/* Calories */}
            <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-2xl p-6 mb-6 shadow-lg">
              <p className="text-sm opacity-90 mb-1">Total Calories</p>
              <p className="text-5xl font-bold">{scannedFood.calories}</p>
              <p className="text-sm opacity-90 mt-1">kcal</p>
            </div>

            {/* Macros */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className={`${theme.card} border ${theme.border} rounded-xl p-4 text-center`}>
                <p className="text-blue-500 text-2xl font-bold">{scannedFood.protein}g</p>
                <p className={`${theme.textSecondary} text-sm mt-1`}>Protein</p>
              </div>
              <div className={`${theme.card} border ${theme.border} rounded-xl p-4 text-center`}>
                <p className="text-yellow-500 text-2xl font-bold">{scannedFood.carbs}g</p>
                <p className={`${theme.textSecondary} text-sm mt-1`}>Carbs</p>
              </div>
              <div className={`${theme.card} border ${theme.border} rounded-xl p-4 text-center`}>
                <p className="text-orange-500 text-2xl font-bold">{scannedFood.fats}g</p>
                <p className={`${theme.textSecondary} text-sm mt-1`}>Fats</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className={`border ${theme.border} rounded-xl p-4 mb-6`}>
              <div className="flex items-start mb-3">
                <Zap className="w-5 h-5 text-purple-500 mr-2 mt-1 flex-shrink-0" />
                <div>
                  <p className={`${theme.text} font-semibold mb-1`}>Fiber</p>
                  <p className={theme.textSecondary}>{scannedFood.fiber}g</p>
                </div>
              </div>
              <div className="flex items-start">
                <Apple className="w-5 h-5 text-red-500 mr-2 mt-1 flex-shrink-0" />
                <div>
                  <p className={`${theme.text} font-semibold mb-1`}>Vitamins & Minerals</p>
                  <p className={theme.textSecondary}>{scannedFood.vitamins}</p>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-blue-50 dark:bg-blue-900 rounded-xl p-4 mb-6">
              <p className="text-blue-900 dark:text-blue-100 font-semibold mb-2">💡 Nutritionist's Tip</p>
              <p className="text-blue-800 dark:text-blue-200 text-sm">{scannedFood.recommendations}</p>
            </div>

            {/* Add to Meal */}
            <div className="space-y-3">
              <p className={`${theme.text} font-semibold mb-3`}>Add to:</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: 'breakfast', label: 'Breakfast', icon: '🌅' },
                  { key: 'lunch', label: 'Lunch', icon: '☀️' },
                  { key: 'dinner', label: 'Dinner', icon: '🌙' },
                  { key: 'snacks', label: 'Snacks', icon: '🍪' }
                ].map(meal => (
                  <button
                    key={meal.key}
                    onClick={() => addMealToTracking(meal.key)}
                    className="bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    {meal.icon} {meal.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setCurrentScreen('home')}
              className={`w-full mt-4 border-2 ${theme.border} ${theme.text} py-3 rounded-xl font-semibold`}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MEALS TRACKING SCREEN
  if (currentScreen === 'meals') {
    return (
      <div className={`min-h-screen ${theme.bg} pb-24`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className={`text-3xl font-bold ${theme.text}`}>Today's Meals</h1>
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-600" />}
            </button>
          </div>

          {/* Calorie Progress */}
          <div className={`${theme.card} rounded-2xl p-6 mb-6 shadow-lg`}>
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className={theme.textSecondary}>Consumed</p>
                <p className={`text-3xl font-bold ${theme.text}`}>{calculateConsumedCalories()}</p>
              </div>
              <div className="text-right">
                <p className={theme.textSecondary}>Goal</p>
                <p className={`text-3xl font-bold ${theme.text}`}>{calculateCalorieGoal(userDetails)}</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-500 to-teal-500 h-3 rounded-full transition-all"
                style={{ width: `${Math.min((calculateConsumedCalories() / calculateCalorieGoal(userDetails)) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Meal Sections */}
          {[
            { key: 'breakfast', label: 'Breakfast', icon: '🌅' },
            { key: 'lunch', label: 'Lunch', icon: '☀️' },
            { key: 'dinner', label: 'Dinner', icon: '🌙' },
            { key: 'snacks', label: 'Snacks', icon: '🍪' }
          ].map(mealType => (
            <div key={mealType.key} className={`${theme.card} rounded-2xl p-5 mb-4 shadow-md`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-xl font-semibold ${theme.text}`}>
                  {mealType.icon} {mealType.label}
                </h3>
                <button
                  onClick={() => {
                    setSelectedMeal(mealType.key);
                    setShowCamera(true);
                  }}
                  className="text-green-500 font-semibold"
                >
                  + Add
                </button>
              </div>

              {dailyMeals[mealType.key].length === 0 ? (
                <p className={`${theme.textSecondary} text-sm italic`}>No meals added yet</p>
              ) : (
                <div className="space-y-2">
                  {dailyMeals[mealType.key].map((meal, idx) => (
                    <div key={idx} className={`flex justify-between items-center p-3 rounded-xl border ${theme.border}`}>
                      <div>
                        <p className={`${theme.text} font-medium`}>{meal.name}</p>
                        <p className={`${theme.textSecondary} text-sm`}>{meal.portion}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-600 font-bold">{meal.calories}</p>
                        <p className={`${theme.textSecondary} text-xs`}>kcal</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Nav */}
        <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} darkMode={darkMode} />
      </div>
    );
  }

  // REPORTS SCREEN
  if (currentScreen === 'reports') {
    const macros = calculateMacros();
    const maxCalories = Math.max(...weeklyData.map(d => d.calories));

    return (
      <div className={`min-h-screen ${theme.bg} pb-24`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className={`text-3xl font-bold ${theme.text}`}>Reports</h1>
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-600" />}
            </button>
          </div>

          {/* Weekly Chart */}
          <div className={`${theme.card} rounded-2xl p-6 mb-6 shadow-lg`}>
            <h3 className={`text-xl font-semibold ${theme.text} mb-4`}>Weekly Calories</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {weeklyData.map((day, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col justify-end items-center h-48">
                    <div
                      className="w-full bg-gradient-to-t from-green-500 to-teal-400 rounded-t-lg transition-all hover:opacity-80"
                      style={{ height: `${(day.calories / maxCalories) * 100}%` }}
                    />
                  </div>
                  <p className={`${theme.textSecondary} text-xs mt-2 font-medium`}>{day.day}</p>
                  <p className={`${theme.text} text-xs font-bold`}>{day.calories}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Macro Distribution */}
          <div className={`${theme.card} rounded-2xl p-6 mb-6 shadow-lg`}>
            <h3 className={`text-xl font-semibold ${theme.text} mb-4`}>Today's Macros</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className={theme.text}>Protein</span>
                  <span className="text-blue-500 font-bold">{macros.protein}g</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${(macros.protein / 150) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className={theme.text}>Carbs</span>
                  <span className="text-yellow-500 font-bold">{macros.carbs}g</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-yellow-500 h-3 rounded-full" style={{ width: `${(macros.carbs / 300) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className={theme.text}>Fats</span>
                  <span className="text-orange-500 font-bold">{macros.fats}g</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-orange-500 h-3 rounded-full" style={{ width: `${(macros.fats / 80) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Health Score Trend */}
          <div className={`${theme.card} rounded-2xl p-6 shadow-lg`}>
            <h3 className={`text-xl font-semibold ${theme.text} mb-4`}>Health Score Trend</h3>
            <div className="flex items-center justify-center">
              <div className="relative">
                <svg className="w-40 h-40">
                  <circle cx="80" cy="80" r="70" fill="none" stroke={darkMode ? "#374151" : "#e5e7eb"} strokeWidth="12" />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    strokeDasharray={`${(75 / 100) * 440} 440`}
                    strokeLinecap="round"
                    transform="rotate(-90 80 80)"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#14b8a6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className={`text-4xl font-bold ${theme.text}`}>75</p>
                    <p className={`${theme.textSecondary} text-sm`}>Good</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} darkMode={darkMode} />
      </div>
    );
  }

  // CHATBOT SCREEN
  if (currentScreen === 'chatbot') {
    return (
      <div className={`min-h-screen ${theme.bg} flex flex-col`}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-full p-3 mr-3">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${theme.text}`}>AI Nutritionist</h1>
                <p className={`${theme.textSecondary} text-sm`}>Ask me anything!</p>
              </div>
            </div>
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-600" />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 pb-32">
          {chatMessages.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className={`w-16 h-16 ${theme.textSecondary} mx-auto mb-4 opacity-50`} />
              <p className={`${theme.text} text-xl font-semibold mb-2`}>Hello! 👋</p>
              <p className={`${theme.textSecondary} mb-6`}>I'm your AI nutrition assistant</p>
              <div className="grid grid-cols-1 gap-3 max-w-md mx-auto">
                {[
                  "How many calories in samosa?",
                  "Suggest low-carb lunch",
                  "Is dairy good for weight loss?",
                  "High protein breakfast ideas"
                ].map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setChatInput(suggestion);
                      sendMessage();
                    }}
                    className={`${theme.card} border ${theme.border} p-3 rounded-xl text-left ${theme.text} hover:border-green-500 transition-all`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${msg.type === 'user' ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white' : `${theme.card} border ${theme.border} ${theme.text}`} rounded-2xl p-4`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className={`fixed bottom-20 left-0 right-0 ${theme.card} border-t ${theme.border} p-4`}>
          <div className="flex gap-2 max-w-2xl mx-auto">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask about nutrition..."
              className={`flex-1 p-3 rounded-xl border ${theme.border} ${theme.card} ${theme.text} focus:ring-2 focus:ring-green-500 outline-none`}
            />
            <button
              onClick={sendMessage}
              className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-3 rounded-xl hover:shadow-lg transition-all"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>

        <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} darkMode={darkMode} />
      </div>
    );
  }

  // HOME DASHBOARD
  const calorieGoal = calculateCalorieGoal(userDetails);
  const consumedCalories = calculateConsumedCalories();
  const caloriePercentage = (consumedCalories / calorieGoal) * 100;
  const macros = calculateMacros();

  return (
    <div className={`min-h-screen ${theme.bg} pb-24`}>
      {/* Header */}
      <div className={`${theme.card} shadow-md`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className={`text-3xl font-bold ${theme.text}`}>NutriScan AI</h1>
              <p className={theme.textSecondary}>Track. Scan. Thrive.</p>
            </div>
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-gray-600" />}
            </button>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900 p-3 rounded-xl">
            <Award className="w-5 h-5 text-orange-500" />
            <span className="text-orange-900 dark:text-orange-100 font-semibold">{streak} Day Streak! 🔥</span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* AI Scan Button */}
        <button
          onClick={() => setShowCamera(true)}
          className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-6 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
        >
          <Camera className="w-8 h-8" />
          <span className="text-xl">AI Scan Food</span>
        </button>

        {/* Calorie Goal */}
        <div className={`${theme.card} rounded-2xl p-6 shadow-lg`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className={theme.textSecondary}>Daily Goal</p>
              <p className={`text-4xl font-bold ${theme.text}`}>{calorieGoal}</p>
              <p className={theme.textSecondary}>calories</p>
            </div>
            <div className="text-right">
              <p className={theme.textSecondary}>Consumed</p>
              <p className={`text-4xl font-bold ${consumedCalories > calorieGoal ? 'text-red-500' : 'text-green-500'}`}>
                {consumedCalories}
              </p>
              <p className={theme.textSecondary}>calories</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all ${consumedCalories > calorieGoal ? 'bg-red-500' : 'bg-gradient-to-r from-green-500 to-teal-500'}`}
                style={{ width: `${Math.min(caloriePercentage, 100)}%` }}
              />
            </div>
            <p className={`${theme.textSecondary} text-sm mt-2 text-center`}>
              {calorieGoal - consumedCalories > 0 ? `${calorieGoal - consumedCalories} calories remaining` : `${consumedCalories - calorieGoal} calories over goal`}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`${theme.card} rounded-2xl p-4 shadow-md`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 dark:bg-blue-900 rounded-full p-2">
                <Beef className="w-5 h-5 text-blue-500" />
              </div>
              <span className={theme.textSecondary}>Protein</span>
            </div>
            <p className={`text-2xl font-bold ${theme.text}`}>{macros.protein}g</p>
          </div>

          <div className={`${theme.card} rounded-2xl p-4 shadow-md`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 dark:bg-purple-900 rounded-full p-2">
                <Zap className="w-5 h-5 text-purple-500" />
              </div>
              <span className={theme.textSecondary}>Health Score</span>
            </div>
            <p className={`text-2xl font-bold ${theme.text}`}>75/100</p>
          </div>
        </div>

        {/* Water Intake */}
        <div className={`${theme.card} rounded-2xl p-6 shadow-lg`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Droplet className="w-6 h-6 text-blue-500" />
              <div>
                <p className={`${theme.text} font-semibold`}>Water Intake</p>
                <p className={theme.textSecondary}>{waterIntake} / 8 glasses</p>
              </div>
            </div>
            <button
              onClick={() => {
                const newIntake = Math.min(waterIntake + 1, 8);
                setWaterIntake(newIntake);
                localStorage.setItem('nutriScanWater', newIntake);
              }}
              className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl"
            >
              +
            </button>
          </div>
          <div className="flex gap-2">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-12 rounded-lg ${i < waterIntake ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-700'} transition-all`}
              />
            ))}
          </div>
        </div>

        {/* Today's Meals */}
        <div className={`${theme.card} rounded-2xl p-6 shadow-lg`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-xl font-semibold ${theme.text}`}>Today's Meals</h3>
            <button
              onClick={() => setCurrentScreen('meals')}
              className="text-green-500 font-semibold flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {Object.values(dailyMeals).every(meals => meals.length === 0) ? (
            <div className="text-center py-8">
              <Coffee className={`w-12 h-12 ${theme.textSecondary} mx-auto mb-3 opacity-50`} />
              <p className={theme.textSecondary}>No meals logged yet</p>
              <p className={`${theme.textSecondary} text-sm`}>Start scanning your food!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(dailyMeals).map(([mealType, meals]) => (
                meals.length > 0 && (
                  <div key={mealType}>
                    <p className={`${theme.textSecondary} text-sm font-semibold mb-2 capitalize`}>{mealType}</p>
                    {meals.slice(0, 2).map((meal, idx) => (
                      <div key={idx} className={`flex justify-between items-center p-3 rounded-xl border ${theme.border} mb-2`}>
                        <span className={theme.text}>{meal.name}</span>
                        <span className="text-green-500 font-bold">{meal.calories} cal</span>
                      </div>
                    ))}
                  </div>
                )
              ))}
            </div>
          )}
        </div>

        {/* Health Tip */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 shadow-lg text-white">
          <div className="flex items-start gap-3">
            <div className="bg-white bg-opacity-20 rounded-full p-2">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold mb-2">💡 Today's Tip</p>
              <p className="text-sm opacity-90">
                {healthTips[new Date().getDate() % healthTips.length]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} darkMode={darkMode} />
    </div>
  );
}

// Bottom Navigation Component
function BottomNav({ currentScreen, setCurrentScreen, darkMode }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'meals', icon: Coffee, label: 'Meals' },
    { id: 'reports', icon: TrendingUp, label: 'Reports' },
    { id: 'chatbot', icon: MessageCircle, label: 'AI Chat' }
  ];

  const theme = {
    bg: darkMode ? 'bg-gray-800' : 'bg-white',
    text: darkMode ? 'text-gray-300' : 'text-gray-600',
    activeText: 'text-green-500',
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 ${theme.bg} border-t border-gray-200 dark:border-gray-700 shadow-2xl`}>
      <div className="flex justify-around items-center py-3 px-6">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentScreen(item.id)}
            className={`flex flex-col items-center gap-1 ${currentScreen === item.id ? theme.activeText : theme.text} transition-all`}
          >
            <item.icon className={`w-6 h-6 ${currentScreen === item.id ? 'scale-110' : ''} transition-transform`} />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
