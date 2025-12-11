document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('diet-form');
    const inputSection = document.getElementById('input-section');
    const resultSection = document.getElementById('result-section');
    const landingSection = document.getElementById('landing-page');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');
    const dietPlanContainer = document.getElementById('diet-plan-container');
    const resCalories = document.getElementById('res-calories');
    const resWater = document.getElementById('res-water');

    const mainHeader = document.getElementById('main-header');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            landingSection.classList.add('hidden');
            mainHeader.classList.remove('hidden');
            inputSection.classList.remove('hidden');
        });
    }

    const keralaMeals = {
        breakfast: [
            { name: "2 Idlis with Sambar (Low coconut)", veg: true, cal: 250, ingredients: ["Idli Rice", "Urad Dal", "Sambar Powder", "Mixed Vegetables", "Tamarind"] },
            { name: "Puttu (1 piece) with Kadala Curry (Less oil)", veg: true, cal: 350, ingredients: ["Rice Flour", "Grated Coconut", "Black Chickpeas", "Spices", "Onion"] },
            { name: "Appam (2) with Vegetable Stew", veg: true, cal: 300, ingredients: ["Rice Flour", "Coconut Milk", "Yeast", "Potato", "Carrot", "Green Peas"] },
            { name: "Oats Upma with Veggies", veg: true, cal: 280, ingredients: ["Rolled Oats", "Onion", "Green Chilli", "Carrot", "Beans", "Mustard Seeds"] },
            { name: "Dosa (2) with Mint Chutney", veg: true, cal: 320, ingredients: ["Dosa Batter", "Mint Leaves", "Green Chilli", "Grated Coconut", "Ginger"] },
            { name: "Boiled Nendran Banana (1) + 2 Boiled Eggs", veg: false, cal: 300, ingredients: ["Nendran Banana", "Eggs"] },
            { name: "Wheat Puttu with steamed green gram", veg: true, cal: 320, ingredients: ["Wheat Flour", "Grated Coconut", "Green Gram (Cherupayar)", "Cumin"] }
        ],
        lunch: [
            { name: "Matta Rice (1 cup) + Thoran + Fish Curry", veg: false, cal: 450, ingredients: ["Matta Rice", "Seasonal Vegetable (for Thoran)", "Grated Coconut", "Fish", "Kudampuli", "Spices"] },
            { name: "Matta Rice (1 cup) + Cabbage Thoran + Pulissery", veg: true, cal: 400, ingredients: ["Matta Rice", "Cabbage", "Grated Coconut", "Yogurt", "Green Chilli", "Turmeric"] },
            { name: "Matta Rice (1 cup) + Avial + Sambar", veg: true, cal: 420, ingredients: ["Matta Rice", "Mixed Vegetables (Avial)", "Curd", "Coconut Oil", "Sambar Vegetable Mix", "Toor Dal"] },
            { name: "Matta Rice (3/4 cup) + Chicken Curry (Less gravy) + Salad", veg: false, cal: 500, ingredients: ["Matta Rice", "Chicken", "Onion", "Tomato", "Ginger Garlic Paste", "Cucumber"] },
            { name: "Matta Rice (1 cup) + Dal Curry + Beans Thoran", veg: true, cal: 400, ingredients: ["Matta Rice", "Toor Dal/Moong Dal", "Beans", "Grated Coconut", "Garlic", "Mustard Seeds"] },
            { name: "Rice (1 cup) + Moru Curry + Mezhukkupuratti", veg: true, cal: 410, ingredients: ["White Rice", "Yogurt", "Ash Gourd or Cucumber", "Raw Banana or Yam", "Coconut Oil", "Red Chilli Flakes"] }
        ],
        dinner: [
            { name: "2 Chapatis + Dal Tadka", veg: true, cal: 350, ingredients: ["Whole Wheat Flour", "Toor Dal", "Onion", "Tomato", "Ghee/Oil", "Jeera"] },
            { name: "Wheat Dosa (2) + Tomato Chutney", veg: true, cal: 300, ingredients: ["Whole Wheat Flour", "Tomato", "Onion", "Urad Dal", "Dry Red Chilli"] },
            { name: "Grilled Fish + Steamed Veggies", veg: false, cal: 350, ingredients: ["Fish Fillet", "Broccoli", "Carrot", "Lemon", "Pepper Powder"] },
            { name: "2 Chapatis + Mixed Vegetable Curry", veg: true, cal: 320, ingredients: ["Whole Wheat Flour", "Mixed Vegetables", "Coconut Milk", "Spices"] },
            { name: "Oats Porridge with Nuts", veg: true, cal: 280, ingredients: ["Oats", "Milk/Almond Milk", "Almonds", "Walnuts", "Honey/Stevia"] },
            { name: "Broken Wheat (Gothambu) Kanji + Payar", veg: true, cal: 300, ingredients: ["Broken Wheat", "Green Gram", "Grated Coconut", "Green Chilli"] }
        ],
        snacks: [
            { name: "Green Tea + 4 Almonds", cal: 50, ingredients: ["Green Tea Bags", "Almonds"] },
            { name: "Sambharam (Spiced Buttermilk)", cal: 40, ingredients: ["Yogurt", "Green Chilli", "Ginger", "Curry Leaves"] },
            { name: "Apple", cal: 60, ingredients: ["Apple"] },
            { name: "Papaya Bowl", cal: 70, ingredients: ["Papaya"] },
            { name: "Cucumber Slices", cal: 30, ingredients: ["Cucumber"] }
        ]
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input Values
        const age = parseInt(document.getElementById('age').value);
        const weight = parseInt(document.getElementById('weight').value);
        const activity = document.getElementById('activity').value;
        const preference = document.getElementById('preference').value;
        const goal = document.getElementById('goal').value;

        // 1. Calculate BMR (Mifflin-St Jeor Equation)
        // Simplified assuming Male for base or generic. Let's do a generic average or ask gender?
        // User didn't ask for gender. I will add a gender toggle or just average it. 
        // Let's assume a standard formula, maybe average of M/F or add gender to form?
        // Let's add gender to form for accuracy? 
        // Prompt says "ask the user a few details like age, weight...". 
        // I'll stick to what was asked. I'll use a slightly lower constant to be safe for fat loss.
        // BMR = 10*weight + 6.25*height(unknown) - 5*age + 5 (M) / -161 (F).
        // Without height and gender, this is a guesstimate.
        // Let's estimate TDEE roughly based on Weight * 22 to 24 calories/kg for maintenance?
        // Simplification: Maintainance calories ~= Weight (kg) * 30 (for moderate activity implicit in multiplier)
        // Let's use Activity Multipliers on a base of Weight * 22 (BMRish).

        let activityMultiplier = 1.2;
        if (activity === 'light') activityMultiplier = 1.375;
        if (activity === 'moderate') activityMultiplier = 1.55;
        if (activity === 'active') activityMultiplier = 1.725;

        // Base rough estimate without height/gender: Weight * 22 * Activity
        let maintenanceCalories = weight * 24 * activityMultiplier;

        // Deficit
        const deficit = goal === 'aggressive' ? 700 : 400;
        let targetCalories = Math.round(maintenanceCalories - deficit);

        // Safety floor
        if (targetCalories < 1200) targetCalories = 1200;

        // Water intake: Weight in kg * 0.033
        const waterLitres = (weight * 0.033).toFixed(1);

        // Generate Plan
        const plan = generatePlan(preference, targetCalories);

        // Generate Grocery List
        const groceryList = generateGroceryList(plan);

        // Render Results
        resCalories.innerText = `${targetCalories} kcal`;
        resWater.innerText = `${waterLitres} L`;
        renderPlan(plan);
        renderGroceryList(groceryList);

        // Switch Views
        inputSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
    });

    resetBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        inputSection.classList.remove('hidden');
        dietPlanContainer.innerHTML = '';
        document.getElementById('grocery-list-container').innerHTML = '';
    });

    function generatePlan(preference, targetCal) {
        let days = [];
        const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

        for (let i = 0; i < 7; i++) {
            let dayPlan = {};

            // Filter meals based on preference
            let bfOptions = filterMeals(keralaMeals.breakfast, preference);
            let lnOptions = filterMeals(keralaMeals.lunch, preference);
            let dnOptions = filterMeals(keralaMeals.dinner, preference);
            let snOptions = keralaMeals.snacks;

            // Random selection
            dayPlan.bf = getRandom(bfOptions);
            dayPlan.ln = getRandom(lnOptions);
            dayPlan.dn = getRandom(dnOptions);
            dayPlan.sn = getRandom(snOptions);

            // Add quantity note based on calories
            // This is a naive distribution roughly 30% BF, 35% LN, 25% DN, 10% SN
            // We can just display the food items as requested "quality and calorie suggestion"
            // "Quality" might translate to "Healthy/Balanced" text.

            dayPlan.dayName = dayNames[i];
            days.push(dayPlan);
        }
        return days;
    }

    function generateGroceryList(plan) {
        const ingredientsSet = new Set();
        plan.forEach(day => {
            if (day.bf.ingredients) day.bf.ingredients.forEach(i => ingredientsSet.add(i));
            if (day.ln.ingredients) day.ln.ingredients.forEach(i => ingredientsSet.add(i));
            if (day.dn.ingredients) day.dn.ingredients.forEach(i => ingredientsSet.add(i));
            if (day.sn.ingredients) day.sn.ingredients.forEach(i => ingredientsSet.add(i));
        });
        return Array.from(ingredientsSet).sort();
    }

    function renderGroceryList(list) {
        const container = document.getElementById('grocery-list-container');
        if (!container) return; // Guard clause if element not found

        container.innerHTML = '<h3>Values Weekly Grocery List</h3>';
        const listEl = document.createElement('ul');
        listEl.className = 'grocery-list';

        list.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            listEl.appendChild(li);
        });
        container.appendChild(listEl);
    }

    function filterMeals(meals, pref) {
        if (pref === 'non-veg') return meals; // Non-veg eaters can eat veg too
        return meals.filter(m => m.veg === true);
    }

    function getRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function renderPlan(plan) {
        dietPlanContainer.innerHTML = '';
        plan.forEach(day => {
            const el = document.createElement('div');
            el.className = 'day-card';
            el.innerHTML = `
                <div class="day-header">${day.dayName}</div>
                <div class="meal-row">
                    <span class="meal-type">Breakfast</span>
                    <span class="meal-desc">${day.bf.name}</span>
                </div>
                <div class="meal-row">
                    <span class="meal-type">Lunch</span>
                    <span class="meal-desc">${day.ln.name}</span>
                </div>
                <div class="meal-row">
                    <span class="meal-type">Snack</span>
                    <span class="meal-desc">${day.sn.name}</span>
                </div>
                <div class="meal-row">
                    <span class="meal-type">Dinner</span>
                    <span class="meal-desc">${day.dn.name}</span>
                </div>
            `;
            dietPlanContainer.appendChild(el);
        });
    }
});
