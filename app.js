(() => {
  'use strict';

  const STORAGE_KEYS = {
    WORKOUTS: 'silkalog_workouts_v1',
    ACTIVE: 'silkalog_active_v1',
    EXERCISES: 'silkalog_exercises_v1',
    SETTINGS: 'silkalog_settings_v1',
    FOOD: 'silkalog_food_v1',
    CUSTOM_FOODS: 'silkalog_custom_foods_v1',
    BARCODE_CACHE: 'silkalog_barcode_cache_v1',
  };

  const DEFAULT_FOODS = [
    { id: 'f-chicken', name: 'Pierś z kurczaka (surowa)', kcal: 110, protein: 23, carbs: 0, fat: 1.3, fiber: 0, sugar: 0, satFat: 0.4, salt: 0.1 },
    { id: 'f-rice', name: 'Ryż biały (suchy)', kcal: 350, protein: 7, carbs: 78, fat: 0.7, fiber: 1.4, sugar: 0.2, satFat: 0.2, salt: 0, packageGrams: 100, unit: 'g' },
    { id: 'f-egg', name: 'Jajko kurze', kcal: 143, protein: 12.6, carbs: 0.7, fat: 9.5, fiber: 0, sugar: 0.4, satFat: 3.1, salt: 0.3, pieceGrams: 60, pieceLabel: 'Liczba jajek', defaultPieces: 2 },
    { id: 'f-oats', name: 'Płatki owsiane', kcal: 375, protein: 13, carbs: 62, fat: 7, fiber: 10, sugar: 1.2, satFat: 1.3, salt: 0 },
    { id: 'f-banana', name: 'Banan', kcal: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, sugar: 12.2, satFat: 0.1, salt: 0, pieceGrams: 120, pieceLabel: 'Liczba bananów', defaultPieces: 1 },
    { id: 'f-twarog', name: 'Twaróg chudy', kcal: 99, protein: 20, carbs: 3.5, fat: 0.5, fiber: 0, sugar: 3.5, satFat: 0.3, salt: 0.1, packageGrams: 250, unit: 'g' },
    { id: 'f-skyr', name: 'Skyr naturalny', kcal: 64, protein: 12, carbs: 4, fat: 0.2, fiber: 0, sugar: 4, satFat: 0.1, salt: 0.1, packageGrams: 150, unit: 'g' },
    { id: 'f-whey', name: 'Odżywka białkowa WPC', kcal: 390, protein: 78, carbs: 6, fat: 6, fiber: 0.5, sugar: 4.5, satFat: 3.5, salt: 0.5, pieceGrams: 30, pieceLabel: 'Liczba miarek (30g)', defaultPieces: 1 },
    { id: 'f-bread', name: 'Chleb żytni / tostowy', kcal: 245, protein: 7.5, carbs: 47, fat: 2.2, fiber: 5.5, sugar: 3.5, satFat: 0.4, salt: 1.1, pieceGrams: 30, pieceLabel: 'Liczba kromek', defaultPieces: 2 },
    { id: 'f-pasta', name: 'Makaron (suchy)', kcal: 355, protein: 12, carbs: 72, fat: 1.5, fiber: 3.2, sugar: 3, satFat: 0.3, salt: 0 },
    { id: 'f-potato', name: 'Ziemniaki', kcal: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2, sugar: 0.8, satFat: 0, salt: 0 },
    { id: 'f-salmon', name: 'Łosoś świeży', kcal: 208, protein: 20, carbs: 0, fat: 13, fiber: 0, sugar: 0, satFat: 3.1, salt: 0.1 },
    { id: 'f-pb', name: 'Masło orzechowe 100%', kcal: 590, protein: 26, carbs: 14, fat: 49, fiber: 8.5, sugar: 4.5, satFat: 7, salt: 0, pieceGrams: 15, pieceLabel: 'Liczba łyżeczek (15g)', defaultPieces: 1 },
    { id: 'f-mozzarella', name: 'Ser mozzarella light', kcal: 165, protein: 20, carbs: 2, fat: 8.5, fiber: 0, sugar: 1, satFat: 5.5, salt: 0.7, packageGrams: 125, unit: 'g' },
    { id: 'f-olive', name: 'Oliwa z oliwek', kcal: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, sugar: 0, satFat: 14, salt: 0, pieceGrams: 10, pieceLabel: 'Liczba łyżek (10g)', defaultPieces: 1 },
    { id: 'f-milk', name: 'Mleko 2%', kcal: 50, protein: 3.3, carbs: 4.8, fat: 2, fiber: 0, sugar: 4.8, satFat: 1.3, salt: 0.1, packageGrams: 250, unit: 'ml' },
  ];

  const MEAL_ORDER = ['Śniadanie', 'Obiad', 'Kolacja', 'Przekąska'];

  const DEFAULT_EXERCISES = [
    { id: 'ex-bench', name: 'Wyciskanie sztangi na ławce płaskiej', muscle: 'Klatka' },
    { id: 'ex-incline-db', name: 'Wyciskanie hantli na ławce skośnej', muscle: 'Klatka' },
    { id: 'ex-dips', name: 'Pompki na poręczach (Dipy)', muscle: 'Klatka' },
    { id: 'ex-flyes', name: 'Rozpiętki na maszynie / hantlami', muscle: 'Klatka' },

    { id: 'ex-deadlift', name: 'Martwy ciąg klasyczny', muscle: 'Plecy' },
    { id: 'ex-pullup', name: 'Podciąganie na drążku', muscle: 'Plecy' },
    { id: 'ex-barbell-row', name: 'Wiosłowanie sztangą w opadzie', muscle: 'Plecy' },
    { id: 'ex-lat-pulldown', name: 'Ściąganie drążka wyciągu górnego', muscle: 'Plecy' },
    { id: 'ex-cable-row', name: 'Przyciąganie linki wyciągu dolnego', muscle: 'Plecy' },

    { id: 'ex-squat', name: 'Przysiad ze sztangą na plecach', muscle: 'Nogi' },
    { id: 'ex-rdl', name: 'Rumuński martwy ciąg (RDL)', muscle: 'Nogi' },
    { id: 'ex-leg-press', name: 'Wypychanie nóg na suwnicy', muscle: 'Nogi' },
    { id: 'ex-lunge', name: 'Wykroki z hantlami', muscle: 'Nogi' },
    { id: 'ex-leg-curl', name: 'Uginanie nóg leżąc (dwugłowe)', muscle: 'Nogi' },
    { id: 'ex-leg-ext', name: 'Prostowanie nóg siedząc (czworogłowe)', muscle: 'Nogi' },
    { id: 'ex-calf', name: 'Wspięcia na palce stojąc', muscle: 'Nogi' },

    { id: 'ex-ohp', name: 'Wyciskanie żołnierskie (OHP)', muscle: 'Barki' },
    { id: 'ex-db-shoulder', name: 'Wyciskanie hantli nad głowę siedząc', muscle: 'Barki' },
    { id: 'ex-lat-raise', name: 'Wznosy hantli bokiem', muscle: 'Barki' },
    { id: 'ex-face-pull', name: 'Face Pull (wyciąg górny)', muscle: 'Barki' },

    { id: 'ex-barbell-curl', name: 'Uginanie ramion ze sztangą łamaną', muscle: 'Ramiona' },
    { id: 'ex-hammer-curl', name: 'Uginanie młotkowe z hantlami', muscle: 'Ramiona' },
    { id: 'ex-tricep-pushdown', name: 'Prostowanie ramion na wyciągu górnym', muscle: 'Ramiona' },
    { id: 'ex-french-press', name: 'Wyciskanie francuskie sztangą', muscle: 'Ramiona' },

    { id: 'ex-plank', name: 'Deska (Plank)', muscle: 'Brzuch' },
    { id: 'ex-leg-raise', name: 'Unoszenie nóg w zwisie', muscle: 'Brzuch' },
    { id: 'ex-crunch-cable', name: 'Allahy (brzuszki na wyciągu)', muscle: 'Brzuch' },
  ];

  const MUSCLE_GROUPS = ['Wszystkie', 'Klatka', 'Plecy', 'Nogi', 'Barki', 'Ramiona', 'Brzuch', 'Inne'];

  // State
  let workouts = loadJSON(STORAGE_KEYS.WORKOUTS, []);
  let activeWorkout = loadJSON(STORAGE_KEYS.ACTIVE, null);
  let exercises = loadJSON(STORAGE_KEYS.EXERCISES, DEFAULT_EXERCISES);
  let foodEntries = loadJSON(STORAGE_KEYS.FOOD, []);
  let customFoods = loadJSON(STORAGE_KEYS.CUSTOM_FOODS, []);
  let barcodeCache = loadJSON(STORAGE_KEYS.BARCODE_CACHE, {});
  let settings = Object.assign(
    { weightStep: 2.5, autoRest: 90, kcalGoal: 2500, proteinGoal: 160, carbsGoal: 280, fatGoal: 75 },
    loadJSON(STORAGE_KEYS.SETTINGS, {})
  );

  let currentTab = 'workout';
  let catalogFilter = 'Wszystkie';
  let modalFilter = 'Wszystkie';
  let durationInterval = null;
  let foodDateStr = new Date().toISOString().slice(0, 10);
  let selectedFoodBase = null;
  let lastScannedBarcode = null;

  // Rest timer state
  let restTotal = 0;
  let restRemaining = 0;
  let restEndAt = 0;
  let restInterval = null;

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      showToast('Błąd zapisu w pamięci telefonu');
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseDecimal(val) {
    if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
    const cleaned = String(val || '').replace(',', '.').trim();
    const num = parseFloat(cleaned);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  }

  function parseIntSafe(val) {
    const num = parseInt(String(val || ''), 10);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  }

  function formatWeight(w) {
    const num = Number(w) || 0;
    return Number.isInteger(num) ? String(num) : num.toFixed(2).replace(/\.?0+$/, '');
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatDatePL(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('pl-PL', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function playBeep() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {
      // Ignore audio block
    }
  }

  // Find last performance for an exercise
  function getLastPerformance(exerciseId) {
    for (const wo of workouts) {
      const found = wo.exercises.find((e) => e.exerciseId === exerciseId);
      if (found && found.sets.length > 0) {
        return {
          date: wo.startedAt,
          sets: found.sets,
        };
      }
    }
    return null;
  }

  function getExerciseStats(exerciseId) {
    const sessions = [];
    let maxWeight = 0;
    let best1RM = 0;
    let totalVolume = 0;

    // workouts are newest-first
    for (let i = workouts.length - 1; i >= 0; i--) {
      const wo = workouts[i];
      const ex = wo.exercises.find((e) => e.exerciseId === exerciseId);
      if (!ex || ex.sets.length === 0) continue;
      let sessionMax = 0;
      let sessionVol = 0;
      for (const s of ex.sets) {
        const w = Number(s.weight) || 0;
        const r = Number(s.reps) || 0;
        if (!s.warmup) {
          if (w > maxWeight) maxWeight = w;
          if (w > sessionMax) sessionMax = w;
          const est = r > 0 ? w * (1 + r / 30) : w;
          if (est > best1RM) best1RM = est;
        }
        sessionVol += w * r;
        totalVolume += w * r;
      }
      sessions.push({
        date: wo.startedAt,
        workoutName: wo.name,
        sets: ex.sets,
        maxWeight: sessionMax,
        volume: sessionVol,
      });
    }

    return { maxWeight, best1RM: Math.round(best1RM), totalVolume: Math.round(totalVolume), sessions };
  }

  // Navigation
  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tab}`).classList.add('active');

    const titles = {
      workout: 'Trening',
      food: 'Dieta',
      history: 'Historia',
      exercises: 'Ćwiczenia',
      settings: 'Opcje',
    };
    document.getElementById('header-title').textContent = titles[tab];

    if (tab === 'food') renderFoodView();
    if (tab === 'history') renderHistory();
    if (tab === 'exercises') renderCatalog();
  }

  // Active Workout Logic
  function startWorkout(templateName = '', sourceWorkout = null) {
    const now = new Date();
    const defaultName = templateName || `Trening ${now.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })}`;
    const matched = sourceWorkout || (templateName
      ? workouts.find((w) => w.name.toLowerCase().includes(templateName.toLowerCase()))
      : null);

    const prefilledExercises = matched
      ? matched.exercises.map((ex) => ({
          uid: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          exerciseId: ex.exerciseId,
          name: ex.name,
          muscle: ex.muscle,
          sets: ex.sets.map((s) => ({
            weight: s.weight,
            reps: s.reps,
            warmup: Boolean(s.warmup),
            done: false,
          })),
        }))
      : [];

    activeWorkout = {
      id: `wo-${Date.now()}`,
      name: defaultName,
      startedAt: now.toISOString(),
      exercises: prefilledExercises,
    };
    saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    renderWorkoutView();
    if (prefilledExercises.length > 0) {
      showToast(`Załadowano plan z poprzedniego treningu (${prefilledExercises.length} ćw.)`);
    } else {
      openPickExerciseModal();
    }
  }

  function addExerciseToWorkout(exerciseId) {
    if (!activeWorkout) return;
    const exDef = exercises.find((e) => e.id === exerciseId);
    if (!exDef) return;

    const last = getLastPerformance(exerciseId);
    const initialWeight = last && last.sets[0] ? last.sets[0].weight : 20;
    const initialReps = last && last.sets[0] ? last.sets[0].reps : 10;

    activeWorkout.exercises.push({
      uid: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      exerciseId: exDef.id,
      name: exDef.name,
      muscle: exDef.muscle,
      sets: [
        { weight: initialWeight, reps: initialReps, done: false },
      ],
    });
    saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    renderWorkoutView();
    closeModal('modal-pick-exercise');
  }

  function addSet(exIdx, isWarmup = false) {
    const ex = activeWorkout.exercises[exIdx];
    if (!ex) return;
    const prev = ex.sets[ex.sets.length - 1] || { weight: 20, reps: 10 };
    const weight = isWarmup ? Math.max(0, Math.round((prev.weight * 0.5) / 2.5) * 2.5) : prev.weight;
    ex.sets.push({ weight, reps: prev.reps, warmup: isWarmup, done: false });
    saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    renderWorkoutView();
  }

  function removeSet(exIdx, setIdx) {
    const ex = activeWorkout.exercises[exIdx];
    if (!ex) return;
    ex.sets.splice(setIdx, 1);
    saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    renderWorkoutView();
  }

  function removeExerciseFromWorkout(exIdx) {
    if (!confirm('Usunąć to ćwiczenie z bieżącego treningu?')) return;
    activeWorkout.exercises.splice(exIdx, 1);
    saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    renderWorkoutView();
  }

  function updateSetField(exIdx, setIdx, field, value) {
    const set = activeWorkout?.exercises[exIdx]?.sets[setIdx];
    if (!set) return;
    set[field] = value;
    saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    updateWorkoutStats();
  }

  function toggleSetDone(exIdx, setIdx) {
    const set = activeWorkout?.exercises[exIdx]?.sets[setIdx];
    if (!set) return;
    set.done = !set.done;
    saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    renderWorkoutView();
    if (set.done && settings.autoRest > 0) {
      startRestTimer(settings.autoRest);
    }
  }

  function finishWorkout() {
    if (!activeWorkout) return;
    const completedExercises = activeWorkout.exercises
      .map((ex) => ({
        exerciseId: ex.exerciseId,
        name: ex.name,
        muscle: ex.muscle,
        sets: ex.sets.filter((s) => s.reps > 0 || s.done),
      }))
      .filter((ex) => ex.sets.length > 0);

    if (completedExercises.length === 0) {
      showToast('Dodaj przynajmniej jedną serię przed zapisaniem!');
      return;
    }

    const finished = {
      id: activeWorkout.id,
      name: (activeWorkout.name || 'Trening').trim(),
      startedAt: activeWorkout.startedAt,
      finishedAt: new Date().toISOString(),
      exercises: completedExercises,
    };

    workouts.unshift(finished);
    saveJSON(STORAGE_KEYS.WORKOUTS, workouts);
    activeWorkout = null;
    localStorage.removeItem(STORAGE_KEYS.ACTIVE);
    stopRestTimer();
    renderWorkoutView();
    showToast('Trening zapisany! 💪');
    switchTab('history');
  }

  function cancelWorkout() {
    if (!confirm('Na pewno anulować bieżący trening? Niezapisane serie przepadną.')) return;
    activeWorkout = null;
    localStorage.removeItem(STORAGE_KEYS.ACTIVE);
    stopRestTimer();
    renderWorkoutView();
  }

  function updateWorkoutStats() {
    if (!activeWorkout) return;
    let setsCount = 0;
    let volume = 0;
    for (const ex of activeWorkout.exercises) {
      for (const s of ex.sets) {
        if (s.done || s.reps > 0) {
          setsCount += 1;
          volume += (Number(s.weight) || 0) * (Number(s.reps) || 0);
        }
      }
    }
    document.getElementById('stat-exercises').textContent = activeWorkout.exercises.length;
    document.getElementById('stat-sets').textContent = setsCount;
    document.getElementById('stat-volume').textContent = `${Math.round(volume)} kg`;
  }

  function renderWorkoutView() {
    const emptyEl = document.getElementById('workout-empty');
    const activeEl = document.getElementById('workout-active');

    clearInterval(durationInterval);

    if (!activeWorkout) {
      emptyEl.classList.remove('hidden');
      activeEl.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    activeEl.classList.remove('hidden');

    const nameInput = document.getElementById('workout-name-input');
    nameInput.value = activeWorkout.name;

    const updateTimerBadge = () => {
      if (!activeWorkout) return;
      const elapsed = Date.now() - new Date(activeWorkout.startedAt).getTime();
      document.getElementById('workout-duration').textContent = formatDuration(elapsed);
    };
    updateTimerBadge();
    durationInterval = setInterval(updateTimerBadge, 1000);

    updateWorkoutStats();

    const listEl = document.getElementById('active-exercises-list');
    if (activeWorkout.exercises.length === 0) {
      listEl.innerHTML = `<div class="last-perf-hint" style="text-align:center; padding:16px;">Kliknij <strong>„+ Dodaj ćwiczenie”</strong> poniżej, aby zacząć zapisywać serie.</div>`;
      return;
    }

    listEl.innerHTML = activeWorkout.exercises.map((ex, exIdx) => {
      const last = getLastPerformance(ex.exerciseId);
      const lastHtml = last
        ? `<div class="last-perf-hint">Ostatnio: ${last.sets.map((s) => `${formatWeight(s.weight)} kg × ${s.reps}`).join(', ')}</div>`
        : `<div class="last-perf-hint">Pierwszy raz zapisujesz to ćwiczenie</div>`;

      let workNum = 0;
      const setsHtml = ex.sets.map((s, setIdx) => {
        const label = s.warmup ? 'R' : ++workNum;
        return `
        <div class="set-row ${s.done ? 'set-done' : ''} ${s.warmup ? 'set-warmup' : ''}" data-ex="${exIdx}" data-set="${setIdx}">
          <button type="button" class="set-num-btn" title="Usuń serię" data-action="remove-set" data-ex="${exIdx}" data-set="${setIdx}">${label}</button>
          <div class="stepper-box">
            <button type="button" class="stepper-btn" data-action="step-weight" data-delta="-${settings.weightStep}" data-ex="${exIdx}" data-set="${setIdx}">−</button>
            <input type="text" inputmode="decimal" class="set-input" data-field="weight" data-ex="${exIdx}" data-set="${setIdx}" value="${formatWeight(s.weight)}" aria-label="Ciężar w kg" />
            <button type="button" class="stepper-btn" data-action="step-weight" data-delta="${settings.weightStep}" data-ex="${exIdx}" data-set="${setIdx}">+</button>
          </div>
          <div class="stepper-box">
            <button type="button" class="stepper-btn" data-action="step-reps" data-delta="-1" data-ex="${exIdx}" data-set="${setIdx}">−</button>
            <input type="text" inputmode="numeric" class="set-input" data-field="reps" data-ex="${exIdx}" data-set="${setIdx}" value="${s.reps}" aria-label="Liczba powtórzeń" />
            <button type="button" class="stepper-btn" data-action="step-reps" data-delta="1" data-ex="${exIdx}" data-set="${setIdx}">+</button>
          </div>
          <button type="button" class="set-check-btn" data-action="toggle-done" data-ex="${exIdx}" data-set="${setIdx}" aria-label="Zatwierdź serię">✓</button>
        </div>
      `;
      }).join('');

      return `
        <article class="exercise-card">
          <div class="exercise-card-header">
            <div>
              <h3 class="exercise-title">${escapeHtml(ex.name)}</h3>
              <span class="exercise-muscle-tag">${escapeHtml(ex.muscle)}</span>
            </div>
            <button type="button" class="btn-remove-ex" data-action="remove-ex" data-ex="${exIdx}" title="Usuń ćwiczenie">✕</button>
          </div>
          ${lastHtml}
          <div class="sets-header-row">
            <span>Seria</span>
            <span>Ciężar (kg)</span>
            <span>Powt.</span>
            <span>OK</span>
          </div>
          ${setsHtml}
          <div class="exercise-card-footer">
            <button type="button" class="btn-add-set" data-action="add-set" data-ex="${exIdx}">+ Dodaj serię</button>
            <button type="button" class="btn-add-set" style="flex:0.65; color:var(--accent);" data-action="add-warmup" data-ex="${exIdx}">+ Rozgrzewka (R)</button>
          </div>
        </article>
      `;
    }).join('');
  }

  // Rest Timer
  function startRestTimer(seconds) {
    restTotal = seconds;
    restRemaining = seconds;
    restEndAt = Date.now() + seconds * 1000;
    document.getElementById('rest-timer-bar').classList.remove('hidden');
    clearInterval(restInterval);
    tickRestTimer();
    restInterval = setInterval(tickRestTimer, 250);
  }

  function tickRestTimer() {
    const left = Math.max(0, Math.ceil((restEndAt - Date.now()) / 1000));
    restRemaining = left;
    const mins = Math.floor(left / 60);
    const secs = left % 60;
    document.getElementById('rest-countdown').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const pct = restTotal > 0 ? Math.max(0, Math.min(100, (left / restTotal) * 100)) : 0;
    document.getElementById('rest-progress-fill').style.width = `${pct}%`;

    if (left <= 0) {
      stopRestTimer();
      playBeep();
      showToast('Koniec przerwy! Czas na kolejną serię 🔔');
    }
  }

  function stopRestTimer() {
    clearInterval(restInterval);
    restInterval = null;
    document.getElementById('rest-timer-bar').classList.add('hidden');
  }

  // History View
  function renderHistory() {
    const summaryEl = document.getElementById('history-summary');
    const listEl = document.getElementById('history-list');

    let totalSets = 0;
    let totalVol = 0;
    for (const wo of workouts) {
      for (const ex of wo.exercises) {
        for (const s of ex.sets) {
          totalSets += 1;
          totalVol += (Number(s.weight) || 0) * (Number(s.reps) || 0);
        }
      }
    }

    summaryEl.innerHTML = `
      <div class="summary-card">
        <div class="summary-card-val">${workouts.length}</div>
        <div class="summary-card-lbl">Treningów</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-val">${totalSets}</div>
        <div class="summary-card-lbl">Serii łącznie</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-val">${totalVol >= 1000 ? (totalVol / 1000).toFixed(1) + 't' : Math.round(totalVol) + 'kg'}</div>
        <div class="summary-card-lbl">Objętość</div>
      </div>
    `;

    if (workouts.length === 0) {
      listEl.innerHTML = `<div class="empty-state" style="padding:24px 0;"><p>Brak zapisanych treningów. Ukończ swój pierwszy trening w zakładce <strong>Trening</strong>!</p></div>`;
      return;
    }

    listEl.innerHTML = workouts.map((wo) => {
      const durMs = wo.finishedAt ? new Date(wo.finishedAt) - new Date(wo.startedAt) : 0;
      const setsCount = wo.exercises.reduce((acc, e) => acc + e.sets.length, 0);
      const vol = wo.exercises.reduce((acc, e) => acc + e.sets.reduce((sa, s) => sa + (s.weight * s.reps), 0), 0);
      const preview = wo.exercises.map((e) => `${e.name} (${e.sets.length})`).join(' · ');

      return `
        <article class="history-card" data-wo-id="${wo.id}">
          <div class="history-card-top">
            <span class="history-title">${escapeHtml(wo.name)}</span>
            <span class="history-date">${formatDatePL(wo.startedAt)}</span>
          </div>
          <div class="history-meta">
            <span>⏱ ${durMs > 0 ? Math.max(1, Math.round(durMs / 60000)) + ' min' : '—'}</span>
            <span>📦 ${setsCount} serii</span>
            <span>⚖️ ${Math.round(vol)} kg</span>
          </div>
          <div class="history-ex-preview">${escapeHtml(preview)}</div>
        </article>
      `;
    }).join('');
  }

  function openWorkoutDetail(woId) {
    const wo = workouts.find((w) => w.id === woId);
    if (!wo) return;
    document.getElementById('detail-wo-title').textContent = wo.name;
    const body = document.getElementById('detail-wo-body');

    const exHtml = wo.exercises.map((ex) => `
      <div class="detail-session-item">
        <div class="detail-session-date">${escapeHtml(ex.name)} · ${escapeHtml(ex.muscle)}</div>
        <div class="detail-session-sets">${ex.sets.map((s, idx) => `#${idx + 1}: ${formatWeight(s.weight)} kg × ${s.reps}`).join(' &nbsp;|&nbsp; ')}</div>
      </div>
    `).join('');

    body.innerHTML = `
      <p style="margin-top:0; color:var(--text-muted); font-size:13px;">${formatDatePL(wo.startedAt)}</p>
      ${exHtml}
      <button type="button" class="btn-primary btn-lg" id="btn-repeat-wo" style="margin-top:12px;">🔁 Powtórz ten trening</button>
      <button type="button" class="btn-ghost-danger btn-lg" id="btn-delete-wo" style="margin-top:8px;">Usuń ten trening</button>
    `;

    document.getElementById('btn-repeat-wo').onclick = () => {
      if (activeWorkout && !confirm('Masz aktywny trening. Zastąpić go tym z historii?')) return;
      closeModal('modal-workout-detail');
      startWorkout(wo.name, wo);
      switchTab('workout');
    };

    document.getElementById('btn-delete-wo').onclick = () => {
      if (!confirm('Usunąć ten trening z historii?')) return;
      workouts = workouts.filter((w) => w.id !== woId);
      saveJSON(STORAGE_KEYS.WORKOUTS, workouts);
      closeModal('modal-workout-detail');
      renderHistory();
      showToast('Trening usunięty');
    };

    openModal('modal-workout-detail');
  }

  // Exercises Catalog & Progress
  function renderFilterChips(containerId, activeGroup, onSelect) {
    const container = document.getElementById(containerId);
    container.innerHTML = MUSCLE_GROUPS.map((g) => `
      <button type="button" class="filter-chip ${g === activeGroup ? 'active' : ''}" data-group="${g}">${g}</button>
    `).join('');
    container.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.onclick = () => onSelect(btn.dataset.group);
    });
  }

  function renderCatalog() {
    renderFilterChips('muscle-filter-row', catalogFilter, (g) => {
      catalogFilter = g;
      renderCatalog();
    });

    const query = document.getElementById('exercise-search').value.trim().toLowerCase();
    const filtered = exercises.filter((e) => {
      const matchGroup = catalogFilter === 'Wszystkie' || e.muscle === catalogFilter;
      const matchQuery = !query || e.name.toLowerCase().includes(query) || e.muscle.toLowerCase().includes(query);
      return matchGroup && matchQuery;
    });

    const listEl = document.getElementById('exercises-catalog-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="last-perf-hint" style="text-align:center;">Brak ćwiczeń. Kliknij <strong>+</strong>, aby dodać własne.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((e) => {
      const stats = getExerciseStats(e.id);
      const prBadge = stats.maxWeight > 0 ? `<span class="catalog-pr-badge">PR: ${formatWeight(stats.maxWeight)} kg</span>` : '';
      return `
        <div class="catalog-item" data-ex-id="${e.id}">
          <div>
            <div class="catalog-item-name">${escapeHtml(e.name)}</div>
            <div class="catalog-item-sub">${escapeHtml(e.muscle)} · ${stats.sessions.length} sesji</div>
          </div>
          ${prBadge}
        </div>
      `;
    }).join('');
  }

  function buildProgressSvg(sessions) {
    if (sessions.length < 2) {
      return `<div class="chart-box"><div class="chart-title">Wykres progresu pojawi się po min. 2 treningach z tym ćwiczeniem.</div></div>`;
    }
    const recent = sessions.slice(-10);
    const weights = recent.map((s) => s.maxWeight);
    const minW = Math.min(...weights);
    const maxW = Math.max(...weights);
    const range = maxW - minW || 1;
    const width = 320;
    const height = 110;
    const padX = 16;
    const padY = 16;

    const points = recent.map((s, idx) => {
      const x = padX + (idx / (recent.length - 1)) * (width - padX * 2);
      const y = height - padY - ((s.maxWeight - minW) / range) * (height - padY * 2);
      return { x, y, w: s.maxWeight };
    });

    const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const circles = points.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#ff6b2c" />`).join('');

    return `
      <div class="chart-box">
        <div class="chart-title">Maks. ciężar (ostatnie ${recent.length} treningów): ${formatWeight(minW)}–${formatWeight(maxW)} kg</div>
        <svg viewBox="0 0 ${width} ${height}" width="100%" height="110" preserveAspectRatio="none">
          <polyline fill="none" stroke="#ff6b2c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polyline}" />
          ${circles}
        </svg>
      </div>
    `;
  }

  function openExerciseDetail(exId) {
    const ex = exercises.find((e) => e.id === exId);
    if (!ex) return;
    const stats = getExerciseStats(exId);

    document.getElementById('detail-ex-title').textContent = ex.name;
    const body = document.getElementById('detail-ex-body');

    const sessionsHtml = stats.sessions.length === 0
      ? `<p style="color:var(--text-muted); font-size:14px;">Brak zapisanych serii dla tego ćwiczenia.</p>`
      : stats.sessions.slice().reverse().map((s) => `
          <div class="detail-session-item">
            <div class="detail-session-date">${formatDatePL(s.date)} · ${escapeHtml(s.workoutName)}</div>
            <div class="detail-session-sets">${s.sets.map((st) => `${formatWeight(st.weight)} kg × ${st.reps}`).join(' &nbsp;|&nbsp; ')}</div>
          </div>
        `).join('');

    body.innerHTML = `
      <div class="pr-grid">
        <div class="summary-card">
          <div class="summary-card-val">${formatWeight(stats.maxWeight)} kg</div>
          <div class="summary-card-lbl">Rekord (PR)</div>
        </div>
        <div class="summary-card">
          <div class="summary-card-val">${stats.best1RM} kg</div>
          <div class="summary-card-lbl">Szac. 1RM</div>
        </div>
        <div class="summary-card">
          <div class="summary-card-val">${stats.sessions.length}</div>
          <div class="summary-card-lbl">Treningów</div>
        </div>
      </div>
      ${buildProgressSvg(stats.sessions)}
      <h3 style="margin: 0 0 10px; font-size:15px;">Historia serii</h3>
      ${sessionsHtml}
    `;

    openModal('modal-exercise-detail');
  }

  // Pick Exercise Modal
  function openPickExerciseModal() {
    renderPickExerciseList();
    openModal('modal-pick-exercise');
    setTimeout(() => document.getElementById('modal-exercise-search').focus(), 120);
  }

  function renderPickExerciseList() {
    renderFilterChips('modal-muscle-chips', modalFilter, (g) => {
      modalFilter = g;
      renderPickExerciseList();
    });

    const query = document.getElementById('modal-exercise-search').value.trim().toLowerCase();
    const filtered = exercises.filter((e) => {
      const matchGroup = modalFilter === 'Wszystkie' || e.muscle === modalFilter;
      const matchQuery = !query || e.name.toLowerCase().includes(query) || e.muscle.toLowerCase().includes(query);
      return matchGroup && matchQuery;
    });

    const listEl = document.getElementById('modal-exercise-list');
    listEl.innerHTML = filtered.map((e) => `
      <div class="catalog-item" data-pick-id="${e.id}">
        <div>
          <div class="catalog-item-name">${escapeHtml(e.name)}</div>
          <div class="catalog-item-sub">${escapeHtml(e.muscle)}</div>
        </div>
        <span style="color:var(--accent); font-weight:700;">+ Dodaj</span>
      </div>
    `).join('');
  }

  // Modals
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    if (id === 'modal-add-food') stopBarcodeScanner();
    document.getElementById(id).classList.add('hidden');
  }

  // Food / Nutrition View
  function renderFoodAnalysis(s) {
    const card = document.getElementById('food-analysis-card');
    if (!s.dayEntries || s.dayEntries.length === 0) {
      card.classList.add('hidden');
      return;
    }

    const tips = [];

    // Kalorie
    if (s.totalKcal > s.goal + 150) {
      tips.push({ status: 'bad', text: `🔴 Za dużo kalorii (+${Math.round(s.totalKcal - s.goal)} kcal ponad cel) — przy stałym nadmiarze łatwo o odkładanie tkanki tłuszczowej.` });
    } else if (s.totalKcal >= s.goal - 150) {
      tips.push({ status: 'ok', text: `🟢 Kalorie idealnie w celu (${Math.round(s.totalKcal)} / ${s.goal} kcal).` });
    }

    // Białko
    if (s.totalP >= s.pGoal * 0.9) {
      tips.push({ status: 'ok', text: `🟢 Świetna podaż białka (${Math.round(s.totalP)} / ${s.pGoal} g) — wspiera mięśnie i sytość.` });
    } else if (s.totalKcal >= s.goal * 0.55 && s.totalP < s.pGoal * 0.65) {
      tips.push({ status: 'warn', text: `🟡 Mało białka (${Math.round(s.totalP)} / ${s.pGoal} g) — dorzuć kurczaka, skyr, twaróg lub odżywkę WPC.` });
    }

    // Cukry
    const sugarR = Math.round(s.totalSugar * 10) / 10;
    if (s.totalSugar > 75) {
      tips.push({ status: 'bad', text: `🔴 Bardzo dużo cukrów prostych (${sugarR} g) — powoduje skoki glukozy, senność i szybszy głód.` });
    } else if (s.totalSugar > 50) {
      tips.push({ status: 'warn', text: `🟡 Sporo cukrów (${sugarR} g, norma WHO < 50 g) — uważaj na słodkie napoje i przekąski.` });
    }

    // Tłuszcze nasycone
    const satR = Math.round(s.totalSatFat * 10) / 10;
    if (s.totalSatFat > 30) {
      tips.push({ status: 'bad', text: `🔴 Za dużo tłuszczów nasyconych (${satR} g) — w nadmiarze podnoszą cholesterol LDL; zamień część na oliwę, orzechy lub ryby.` });
    } else if (s.totalSatFat > 22) {
      tips.push({ status: 'warn', text: `🟡 Podwyższone tłuszcze nasycone (${satR} g) — staraj się wybierać chudsze produkty do końca dnia.` });
    }

    // Sól
    const saltR = Math.round(s.totalSalt * 10) / 10;
    if (s.totalSalt > 6) {
      tips.push({ status: 'bad', text: `🔴 Za dużo soli (${saltR} g, norma WHO to max 5 g) — może zatrzymywać wodę i podnosić ciśnienie. Pij więcej wody.` });
    } else if (s.totalSalt > 5) {
      tips.push({ status: 'warn', text: `🟡 Przekroczona norma soli (${saltR} g / 5 g) — ogranicz słone przekąski i gotowce.` });
    }

    // Błonnik
    const fiberR = Math.round(s.totalFiber * 10) / 10;
    if (s.totalFiber >= 25) {
      tips.push({ status: 'ok', text: `🟢 Super poziom błonnika (${fiberR} g) — świetne trawienie i sytość.` });
    } else if (s.totalKcal >= 1100 && s.totalFiber < 14) {
      tips.push({ status: 'warn', text: `🟡 Mało błonnika (${fiberR} g, cel min. 25 g) — dodaj płatki owsiane, warzywa, owoce lub chleb pełnoziarnisty.` });
    }

    // Tłuszcze ogółem
    if (s.totalF > s.fGoal + 20) {
      tips.push({ status: 'warn', text: `🟡 Przekroczony limit tłuszczów (${Math.round(s.totalF)} / ${s.fGoal} g).` });
    }

    if (tips.length === 0) {
      tips.push({ status: 'ok', text: `🟢 Na ten moment wszystkie wskaźniki (cukry, sól, nasycone) są w bezpiecznej normie.` });
    }

    card.innerHTML = `
      <div class="analysis-title">🩺 Analiza dzisiejszej diety</div>
      <div class="analysis-list">
        ${tips.map((t) => `<div class="analysis-item status-${t.status}">${escapeHtml(t.text)}</div>`).join('')}
      </div>
    `;
    card.classList.remove('hidden');
  }

  function formatFoodDateLabel(dateStr) {
    const today = new Date().toISOString().slice(0, 10);
    const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (dateStr === today) return 'Dzisiaj';
    if (dateStr === yest) return 'Wczoraj';
    const d = new Date(`${dateStr}T12:00:00`);
    return d.toLocaleDateString('pl-PL', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  function shiftFoodDate(days) {
    const d = new Date(`${foodDateStr}T12:00:00`);
    d.setDate(d.getDate() + days);
    foodDateStr = d.toISOString().slice(0, 10);
    renderFoodView();
  }

  function renderFoodView() {
    document.getElementById('food-current-date').textContent = formatFoodDateLabel(foodDateStr);
    const dayEntries = foodEntries.filter((f) => f.date === foodDateStr);

    let totalKcal = 0;
    let totalP = 0;
    let totalC = 0;
    let totalF = 0;
    let totalFiber = 0;
    let totalSugar = 0;
    let totalSatFat = 0;
    let totalSalt = 0;
    for (const item of dayEntries) {
      totalKcal += Number(item.kcal) || 0;
      totalP += Number(item.protein) || 0;
      totalC += Number(item.carbs) || 0;
      totalF += Number(item.fat) || 0;
      totalFiber += Number(item.fiber) || 0;
      totalSugar += Number(item.sugar) || 0;
      totalSatFat += Number(item.satFat) || 0;
      totalSalt += Number(item.salt) || 0;
    }

    const goal = Number(settings.kcalGoal) || 2500;
    const diff = Math.round(goal - totalKcal);
    document.getElementById('food-kcal-total').textContent = Math.round(totalKcal);
    document.getElementById('food-kcal-goal').textContent = goal;
    document.getElementById('food-kcal-remaining').textContent =
      diff >= 0 ? `Zostało ${diff} kcal` : `Przekroczono o ${Math.abs(diff)} kcal`;

    const weightBadge = document.getElementById('food-weight-badge');
    if (settings.currentWeight && settings.targetWeight) {
      const cw = Number(settings.currentWeight);
      const tw = Number(settings.targetWeight);
      const modeTxt = tw < cw ? 'Redukcja' : tw > cw ? 'Masa' : 'Utrzymanie';
      const dateTxt = settings.targetDate && tw !== cw
        ? ` · cel ok. ${new Date(settings.targetDate).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short', year: 'numeric' })}`
        : '';
      weightBadge.textContent = `Waga: ${formatWeight(cw)} kg → cel ${formatWeight(tw)} kg (${modeTxt}${dateTxt})`;
    } else {
      weightBadge.textContent = 'Ustaw wagę i cel kaloryczny →';
    }

    const bar = document.getElementById('food-kcal-bar');
    const pct = Math.min(100, Math.round((totalKcal / goal) * 100));
    bar.style.width = `${pct}%`;
    bar.classList.toggle('over', totalKcal > goal);

    const pGoal = Number(settings.proteinGoal) || 160;
    const cGoal = Number(settings.carbsGoal) || 280;
    const fGoal = Number(settings.fatGoal) || 75;

    document.getElementById('food-protein-total').textContent = `${Math.round(totalP)} / ${pGoal} g`;
    document.getElementById('food-carbs-total').textContent = `${Math.round(totalC)} / ${cGoal} g`;
    document.getElementById('food-fat-total').textContent = `${Math.round(totalF)} / ${fGoal} g`;
    document.getElementById('food-protein-bar').style.width = `${Math.min(100, Math.round((totalP / pGoal) * 100))}%`;
    document.getElementById('food-carbs-bar').style.width = `${Math.min(100, Math.round((totalC / cGoal) * 100))}%`;
    document.getElementById('food-fat-bar').style.width = `${Math.min(100, Math.round((totalF / fGoal) * 100))}%`;

    document.getElementById('food-fiber-total').textContent = `${Math.round(totalFiber * 10) / 10} g`;
    document.getElementById('food-sugar-total').textContent = `${Math.round(totalSugar * 10) / 10} g`;
    document.getElementById('food-satfat-total').textContent = `${Math.round(totalSatFat * 10) / 10} g`;
    document.getElementById('food-salt-total').textContent = `${Math.round(totalSalt * 10) / 10} g`;

    renderFoodAnalysis({
      dayEntries,
      totalKcal,
      goal,
      totalP,
      pGoal,
      totalF,
      fGoal,
      totalFiber,
      totalSugar,
      totalSatFat,
      totalSalt,
    });

    const listEl = document.getElementById('food-entries-list');
    if (dayEntries.length === 0) {
      listEl.innerHTML = `<div class="empty-state" style="padding:20px 0;"><p>Brak wpisów na ten dzień. Kliknij <strong>„+ Dodaj posiłek / jedzenie”</strong> powyżej.</p></div>`;
      return;
    }

    listEl.innerHTML = MEAL_ORDER.map((mealName) => {
      const items = dayEntries.filter((e) => e.meal === mealName);
      if (items.length === 0) return '';
      const mealKcal = items.reduce((acc, i) => acc + (Number(i.kcal) || 0), 0);
      const rows = items.map((i) => {
        const fiberPart = Number(i.fiber) > 0 ? ` · Bł: ${Math.round(i.fiber * 10) / 10}g` : '';
        return `
        <div class="food-entry-row">
          <div>
            <div class="food-entry-name">${escapeHtml(i.name)}${i.grams ? ` (${formatWeight(i.grams)} g)` : ''}</div>
            <div class="food-entry-macros">B: ${Math.round(i.protein)}g · W: ${Math.round(i.carbs)}g · T: ${Math.round(i.fat)}g${fiberPart}</div>
          </div>
          <div class="food-entry-right">
            <span class="food-entry-kcal">${Math.round(i.kcal)} kcal</span>
            <button type="button" class="btn-del-food" data-del-food="${i.id}" title="Usuń">✕</button>
          </div>
        </div>
      `;
      }).join('');
      return `
        <section class="food-meal-group">
          <div class="food-meal-header">
            <span>${escapeHtml(mealName)}</span>
            <div style="display:flex; align-items:center; gap:8px;">
              <button type="button" class="btn-save-meal-preset" data-save-meal-preset="${escapeHtml(mealName)}">⭐ Zapisz zestaw</button>
              <span class="food-meal-kcal">${Math.round(mealKcal)} kcal</span>
            </div>
          </div>
          ${rows}
        </section>
      `;
    }).join('');
  }

  function setFoodModalMode(mode) {
    if (mode !== 'scan') stopBarcodeScanner();
    document.querySelectorAll('.food-mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.foodMode === mode);
    });
    document.getElementById('food-mode-catalog').classList.toggle('hidden', mode !== 'catalog');
    document.getElementById('food-mode-scan').classList.toggle('hidden', mode !== 'scan');
    document.getElementById('form-add-food').classList.toggle('hidden', mode !== 'custom');
  }

  let barcodeStream = null;
  let barcodeLoopTimer = null;
  let isDecodingFrame = false;
  let frameTickCount = 0;
  let scanZoomOn = false;
  let scanTorchOn = false;

  function setBarcodeStatus(msg, isError = false) {
    const el = document.getElementById('barcode-status');
    el.textContent = msg;
    el.style.color = isError ? 'var(--danger)' : 'var(--text-muted)';
    el.classList.toggle('hidden', !msg);
  }

  function isValidEan(code) {
    if (!/^\d{8}$|^\d{12,13}$/.test(code)) return false;
    const digits = code.split('').map(Number);
    const check = digits.pop();
    let sum = 0;
    const len = digits.length;
    for (let i = 0; i < len; i++) {
      const weight = (len - i) % 2 === 1 ? 3 : 1;
      sum += digits[i] * weight;
    }
    const calc = (10 - (sum % 10)) % 10;
    return calc === check;
  }

  function decodeDataUrlWithQuagga(dataUrl) {
    return new Promise((resolve) => {
      if (typeof Quagga === 'undefined') return resolve(null);
      Quagga.decodeSingle(
        {
          src: dataUrl,
          numOfWorkers: 0,
          locate: true,
          inputStream: { size: 1000 },
          locator: { patchSize: 'medium', halfSample: true },
          decoder: {
            readers: ['ean_reader', 'ean_8_reader', 'upc_reader', 'upc_e_reader'],
          },
        },
        (result) => {
          const code = result && result.codeResult && result.codeResult.code;
          if (code && isValidEan(code)) resolve(code);
          else resolve(null);
        }
      );
    });
  }

  let scanCanvas = null;
  let scanCtx = null;
  let nativeDetector = null;
  if ('BarcodeDetector' in window) {
    try {
      nativeDetector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
    } catch {
      nativeDetector = null;
    }
  }

  function captureVideoFrameDataUrl(video, rotate90) {
    if (!video || !video.videoWidth || !video.videoHeight) return null;
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    // Wycinamy środkowy kwadrat (72% krótszego boku) - 2x szybsze dekodowanie i większa ostrość na kodzie
    const cropSize = Math.round(Math.min(vw, vh) * 0.72);
    const sx = Math.round((vw - cropSize) / 2);
    const sy = Math.round((vh - cropSize) / 2);
    const outSize = Math.min(640, cropSize);

    if (!scanCanvas) {
      scanCanvas = document.createElement('canvas');
      scanCtx = scanCanvas.getContext('2d', { willReadFrequently: false });
    }
    scanCanvas.width = outSize;
    scanCanvas.height = outSize;
    scanCtx.save();
    if ('filter' in scanCtx) scanCtx.filter = 'contrast(1.35) grayscale(1)';
    if (rotate90) {
      scanCtx.translate(outSize / 2, outSize / 2);
      scanCtx.rotate(Math.PI / 2);
      scanCtx.drawImage(video, sx, sy, cropSize, cropSize, -outSize / 2, -outSize / 2, outSize, outSize);
    } else {
      scanCtx.drawImage(video, sx, sy, cropSize, cropSize, 0, 0, outSize, outSize);
    }
    scanCtx.restore();
    return scanCanvas.toDataURL('image/jpeg', 0.72);
  }

  async function startBarcodeScanner() {
    if (typeof Quagga === 'undefined') {
      setBarcodeStatus('Brak biblioteki skanera (sprawdź połączenie z internetem).', true);
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setBarcodeStatus('Przeglądarka nie udostępnia kamery (wymagany HTTPS). Wpisz kod ręcznie poniżej.', true);
      return;
    }

    const readerEl = document.getElementById('barcode-reader');
    const videoEl = document.getElementById('barcode-video');
    readerEl.classList.remove('hidden');
    document.body.classList.add('scanning-active');
    setBarcodeStatus('Uruchamianie kamery...');

    try {
      barcodeStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      });
      videoEl.srcObject = barcodeStream;
      await videoEl.play();

      const track = barcodeStream.getVideoTracks()[0];
      if (track && track.applyConstraints) {
        track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {});
      }
      scanZoomOn = false;
      scanTorchOn = false;
      document.getElementById('btn-scan-zoom').textContent = '🔍 Zoom 2× (wył.)';
      document.getElementById('btn-scan-torch').textContent = '🔦 Latarka';

      frameTickCount = 0;
      clearInterval(barcodeLoopTimer);
      barcodeLoopTimer = setInterval(async () => {
        if (!barcodeStream || isDecodingFrame || videoEl.readyState < 2) return;
        isDecodingFrame = true;
        try {
          let code = null;
          if (nativeDetector) {
            try {
              const detected = await nativeDetector.detect(videoEl);
              if (detected && detected[0] && isValidEan(detected[0].rawValue)) {
                code = detected[0].rawValue;
              }
            } catch {}
          }
          if (!code) {
            const rotate90 = frameTickCount % 2 === 1;
            frameTickCount += 1;
            const dataUrl = captureVideoFrameDataUrl(videoEl, rotate90);
            if (dataUrl) code = await decodeDataUrlWithQuagga(dataUrl);
          }
          if (code && barcodeStream) {
            stopBarcodeScanner();
            playBeep();
            document.getElementById('barcode-manual-input').value = code;
            lookupBarcode(code);
          }
        } finally {
          isDecodingFrame = false;
        }
      }, 160);

      setBarcodeStatus('Skanuję automatycznie — nakieruj na kod (ok. 15–25 cm od puszki).');
    } catch {
      stopBarcodeScanner();
      setBarcodeStatus('Nie udało się uruchomić kamery. Użyj „📸 Zrób zdjęcie” lub wpisz kod ręcznie poniżej.', true);
    }
  }

  function fileToOrientedDataUrl(file, rotate90) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const maxDim = 1280;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const sw = Math.round(img.width * scale);
        const sh = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        if (rotate90) {
          canvas.width = sh;
          canvas.height = sw;
          const ctx = canvas.getContext('2d');
          ctx.translate(canvas.width / 2, canvas.height / 2);
          ctx.rotate(Math.PI / 2);
          ctx.drawImage(img, -sw / 2, -sh / 2, sw, sh);
        } else {
          canvas.width = sw;
          canvas.height = sh;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, sw, sh);
        }
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Image load error'));
      };
      img.src = url;
    });
  }

  async function scanBarcodeFile(file) {
    if (!file || typeof Quagga === 'undefined') return;
    stopBarcodeScanner();
    setBarcodeStatus('Odczytywanie kodu ze zdjęcia...');
    try {
      const url0 = await fileToOrientedDataUrl(file, false);
      let code = await decodeDataUrlWithQuagga(url0);
      if (!code) {
        const url90 = await fileToOrientedDataUrl(file, true);
        code = await decodeDataUrlWithQuagga(url90);
      }
      if (code) {
        playBeep();
        document.getElementById('barcode-manual-input').value = code;
        lookupBarcode(code);
      } else {
        setBarcodeStatus('Nie udało się odczytać kodu ze zdjęcia. Zrób ostrzejsze zdjęcie z bliska lub wpisz numer ręcznie.', true);
      }
    } catch {
      setBarcodeStatus('Błąd odczytu zdjęcia. Wpisz numer kodu ręcznie poniżej.', true);
    }
  }

  function stopBarcodeScanner() {
    clearInterval(barcodeLoopTimer);
    barcodeLoopTimer = null;
    isDecodingFrame = false;
    scanZoomOn = false;
    scanTorchOn = false;
    document.body.classList.remove('scanning-active');
    if (barcodeStream) {
      barcodeStream.getTracks().forEach((t) => t.stop());
      barcodeStream = null;
    }
    const videoEl = document.getElementById('barcode-video');
    if (videoEl) videoEl.srcObject = null;
    document.getElementById('barcode-reader').classList.add('hidden');
    document.getElementById('btn-start-scan').classList.remove('hidden');
  }

  function parseOffQuantity(p) {
    let packageGrams = parseDecimal(p.product_quantity);
    let unit = (p.product_quantity_unit || '').toLowerCase();

    if (!packageGrams && p.quantity) {
      const m = String(p.quantity).match(/([\d.,]+)\s*(ml|cl|l|g|kg)/i);
      if (m) {
        let num = parseDecimal(m[1]);
        const u = m[2].toLowerCase();
        if (u === 'l') { num *= 1000; unit = 'ml'; }
        else if (u === 'cl') { num *= 10; unit = 'ml'; }
        else if (u === 'kg') { num *= 1000; unit = 'g'; }
        else { unit = u; }
        packageGrams = num;
      }
    }
    if (!unit) unit = 'g';

    let pieceGrams = parseDecimal(p.serving_quantity);
    let pieceLabel = 'Liczba porcji';
    const nameLower = String(p.product_name_pl || p.product_name || '').toLowerCase();
    const servingLower = String(p.serving_size || '').toLowerCase();

    if (!pieceGrams && servingLower) {
      const sm = servingLower.match(/([\d.,]+)\s*(g|ml)/i);
      if (sm) pieceGrams = parseDecimal(sm[1]);
    }

    if (nameLower.includes('chleb') || nameLower.includes('tost') || servingLower.includes('kromk') || servingLower.includes('slice')) {
      pieceLabel = 'Liczba kromek';
      if (!pieceGrams) pieceGrams = 30;
    } else if (nameLower.includes('bułk') || nameLower.includes('bulka')) {
      pieceLabel = 'Liczba bułek';
      if (!pieceGrams) pieceGrams = 60;
    }

    return {
      packageGrams: packageGrams > 0 ? Math.round(packageGrams) : 0,
      unit,
      pieceGrams: pieceGrams > 0 ? Math.round(pieceGrams * 10) / 10 : 0,
      pieceLabel,
    };
  }

  function scaleFoodByGrams(grams) {
    document.getElementById('food-grams-input').value = String(Math.round(grams * 10) / 10);
    if (!selectedFoodBase) return;
    const ratio = grams / 100;
    document.getElementById('food-kcal-input').value = String(Math.round((selectedFoodBase.kcal || 0) * ratio));
    document.getElementById('food-protein-input').value = String(Math.round((selectedFoodBase.protein || 0) * ratio * 10) / 10);
    document.getElementById('food-carbs-input').value = String(Math.round((selectedFoodBase.carbs || 0) * ratio * 10) / 10);
    document.getElementById('food-fat-input').value = String(Math.round((selectedFoodBase.fat || 0) * ratio * 10) / 10);
    document.getElementById('food-fiber-input').value = String(Math.round((selectedFoodBase.fiber || 0) * ratio * 10) / 10);
    document.getElementById('food-sugar-input').value = String(Math.round((selectedFoodBase.sugar || 0) * ratio * 10) / 10);
    document.getElementById('food-satfat-input').value = String(Math.round((selectedFoodBase.satFat || 0) * ratio * 10) / 10);
    document.getElementById('food-salt-input').value = String(Math.round((selectedFoodBase.salt || 0) * ratio * 100) / 100);
  }

  function applyFoodBaseToForm(foodBase) {
    selectedFoodBase = foodBase;
    document.getElementById('food-name-input').value = foodBase.name;

    const infoBox = document.getElementById('food-extra-info-box');
    const infoParts = [];
    if (foodBase.nutri && /^[a-e]$/i.test(foodBase.nutri)) {
      const g = foodBase.nutri.toLowerCase();
      infoParts.push(`<span class="nutri-badge nutri-${g}">Nutri-Score ${g.toUpperCase()}</span>`);
    }
    if (foodBase.brand) infoParts.push(`<strong>Marka:</strong> ${escapeHtml(foodBase.brand)}`);
    if (foodBase.ingredients) {
      const shortIng = foodBase.ingredients.length > 220 ? `${foodBase.ingredients.slice(0, 220)}…` : foodBase.ingredients;
      infoParts.push(`<div style="margin-top:4px;"><strong>Skład:</strong> ${escapeHtml(shortIng)}</div>`);
    }
    if (infoParts.length > 0) {
      infoBox.innerHTML = infoParts.join(' ');
      infoBox.classList.remove('hidden');
    } else {
      infoBox.classList.add('hidden');
    }

    const chipsEl = document.getElementById('food-portion-chips');
    const piecesBox = document.getElementById('food-pieces-box');
    const chips = [];

    const unit = foodBase.unit || 'g';
    if (foodBase.packageGrams && foodBase.packageGrams > 0) {
      chips.push({ label: `Całe (${foodBase.packageGrams} ${unit})`, grams: foodBase.packageGrams });
      if (foodBase.packageGrams >= 200) {
        chips.push({ label: `Połowa (${Math.round(foodBase.packageGrams / 2)} ${unit})`, grams: Math.round(foodBase.packageGrams / 2) });
      }
    }
    chips.push({ label: `100 ${unit}`, grams: 100 });

    chipsEl.innerHTML = chips.map((c, idx) => `
      <button type="button" class="portion-chip ${idx === 0 ? 'active' : ''}" data-portion-grams="${c.grams}">${escapeHtml(c.label)}</button>
    `).join('');
    chipsEl.classList.remove('hidden');

    if (foodBase.pieceGrams && foodBase.pieceGrams > 0) {
      const defPieces = foodBase.defaultPieces || 1;
      document.getElementById('food-piece-label').textContent = foodBase.pieceLabel || 'Liczba porcji / sztuk';
      document.getElementById('food-pieces-input').value = String(defPieces);
      document.getElementById('food-piece-weight-input').value = String(foodBase.pieceGrams);
      piecesBox.classList.remove('hidden');
      scaleFoodByGrams(defPieces * foodBase.pieceGrams);
    } else {
      piecesBox.classList.add('hidden');
      const initialGrams = (foodBase.packageGrams && foodBase.packageGrams <= 1000) ? foodBase.packageGrams : 100;
      scaleFoodByGrams(initialGrams);
    }

    setFoodModalMode('custom');
  }

  function offProductToFoodObj(p, code) {
    const nut = p.nutriments || {};
    const meta = parseOffQuantity(p);
    const name = p.product_name_pl || p.product_name || p.generic_name || `Produkt ${code}`;
    const rawKj = Number(nut['energy-kj_100g']) || Number(nut['energy_100g']) || 0;
    const hasKcal = nut['energy-kcal_100g'] !== undefined && nut['energy-kcal_100g'] !== null && nut['energy-kcal_100g'] !== '';
    let kcal = Math.round(hasKcal ? Number(nut['energy-kcal_100g']) || 0 : rawKj / 4.184);
    let protein = Math.round((Number(nut.proteins_100g) || 0) * 10) / 10;
    let carbs = Math.round((Number(nut.carbohydrates_100g) || 0) * 10) / 10;
    let fat = Math.round((Number(nut.fat_100g) || 0) * 10) / 10;

    // Fallback: czasem w Open Food Facts dane są podane tylko "na porcję" (_serving)
    const servingG = meta.pieceGrams || meta.packageGrams || 0;
    if (kcal === 0 && servingG > 0 && Number(nut['energy-kcal_serving']) > 0) {
      const k = 100 / servingG;
      kcal = Math.round((Number(nut['energy-kcal_serving']) || 0) * k);
      if (protein === 0) protein = Math.round((Number(nut.proteins_serving) || 0) * k * 10) / 10;
      if (carbs === 0) carbs = Math.round((Number(nut.carbohydrates_serving) || 0) * k * 10) / 10;
      if (fat === 0) fat = Math.round((Number(nut.fat_serving) || 0) * k * 10) / 10;
    }

    const alcohol = Number(nut.alcohol_100g) || 0;
    let estimatedFromAlcohol = false;

    if (kcal === 0 && alcohol > 0) {
      kcal = Math.round(alcohol * 7 + carbs * 4 + protein * 4 + fat * 9);
      estimatedFromAlcohol = true;
    }

    return {
      id: `barcode-${code}`,
      barcode: String(code),
      name,
      kcal,
      protein,
      carbs,
      fat,
      fiber: Math.round((Number(nut.fiber_100g) || 0) * 10) / 10,
      sugar: Math.round((Number(nut.sugars_100g) || 0) * 10) / 10,
      satFat: Math.round((Number(nut['saturated-fat_100g']) || 0) * 10) / 10,
      salt: Math.round((Number(nut.salt_100g) || 0) * 100) / 100,
      brand: p.brands || '',
      nutri: p.nutriscore_grade || '',
      ingredients: p.ingredients_text_pl || p.ingredients_text || '',
      missingNutrition: kcal === 0 && protein === 0 && carbs === 0 && fat === 0,
      estimatedFromAlcohol,
      packageGrams: meta.packageGrams,
      unit: meta.unit,
      pieceGrams: meta.pieceGrams,
      pieceLabel: meta.pieceLabel,
    };
  }

  let offSearchResultsCache = [];

  async function searchOpenFoodFactsByName(query) {
    const listEl = document.getElementById('off-search-results');
    listEl.classList.add('hidden');
    setBarcodeStatus(`Szukam „${query}” w bazie Open Food Facts...`);
    try {
      const url = `https://pl.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=10`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP error');
      const data = await res.json();
      const products = (data.products || []).filter((p) => p.product_name_pl || p.product_name);
      if (products.length === 0) {
        setBarcodeStatus(`Nie znaleziono produktów dla „${query}”.`, true);
        return;
      }
      offSearchResultsCache = products.map((p) => offProductToFoodObj(p, p.code || Date.now()));
      setBarcodeStatus(`Znaleziono ${offSearchResultsCache.length} produktów:`);
      listEl.innerHTML = offSearchResultsCache.map((f, idx) => `
        <div class="catalog-item" data-off-idx="${idx}">
          <div>
            <div class="catalog-item-name">${escapeHtml(f.name)}${f.packageGrams ? ` (${f.packageGrams} ${f.unit})` : ''}</div>
            <div class="catalog-item-sub">${f.brand ? `${escapeHtml(f.brand)} · ` : ''}100g: ${f.kcal} kcal · B ${f.protein}g · W ${f.carbs}g · T ${f.fat}g</div>
          </div>
          <span style="color:var(--accent); font-weight:700;">Wybierz</span>
        </div>
      `).join('');
      listEl.classList.remove('hidden');
    } catch {
      setBarcodeStatus('Błąd wyszukiwania w Open Food Facts. Sprawdź internet.', true);
    }
  }

  async function lookupBarcode(rawInput) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      setBarcodeStatus('Wpisz kod kreskowy lub nazwę produktu.', true);
      return;
    }
    if (!/^\d{6,14}$/.test(trimmed.replace(/\s+/g, ''))) {
      searchOpenFoodFactsByName(trimmed);
      return;
    }
    const code = trimmed.replace(/\s+/g, '');
    document.getElementById('off-search-results').classList.add('hidden');

    if (barcodeCache[code]) {
      lastScannedBarcode = code;
      setBarcodeStatus('');
      applyFoodBaseToForm(barcodeCache[code]);
      showToast('Wczytano z pamięci telefonu ⚡');
      return;
    }

    setBarcodeStatus(`Szukam produktu ${code} w Open Food Facts...`);
    try {
      const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json`);
      if (!res.ok) throw new Error('HTTP error');
      const data = await res.json();
      if (data.status !== 1 || !data.product) {
        lastScannedBarcode = code;
        setBarcodeStatus(`Nie znaleziono produktu o kodzie ${code}. Możesz dodać go ręcznie.`, true);
        return;
      }
      const foodObj = offProductToFoodObj(data.product, code);
      lastScannedBarcode = code;
      if (!foodObj.missingNutrition) {
        barcodeCache[code] = foodObj;
        saveJSON(STORAGE_KEYS.BARCODE_CACHE, barcodeCache);
      }

      setBarcodeStatus('');
      applyFoodBaseToForm(foodObj);
      if (foodObj.missingNutrition) {
        showToast('Baza nie ma kalorii tego produktu — wpisz raz, a zapamiętam!');
      } else if (foodObj.estimatedFromAlcohol) {
        showToast('Oszacowano kalorie na podstawie % alkoholu');
      } else {
        showToast(foodObj.packageGrams ? `Znaleziono! Ustawiono ${foodObj.packageGrams} ${foodObj.unit}` : 'Znaleziono produkt!');
      }
    } catch {
      setBarcodeStatus('Błąd połączenia z bazą Open Food Facts. Sprawdź internet.', true);
    }
  }

  function getRecentUniqueFoods(limit = 6) {
    const seen = new Set();
    const recent = [];
    for (let i = foodEntries.length - 1; i >= 0; i--) {
      const f = foodEntries[i];
      const key = `${f.name.toLowerCase()}|${f.grams || 0}`;
      if (seen.has(key)) continue;
      seen.add(key);
      recent.push(f);
      if (recent.length >= limit) break;
    }
    return recent;
  }

  function renderFoodCatalog() {
    const query = document.getElementById('food-catalog-search').value.trim().toLowerCase();

    const customSection = document.getElementById('food-custom-section');
    const customList = document.getElementById('food-custom-list');
    const filteredCustom = customFoods.filter((f) => !query || f.name.toLowerCase().includes(query));
    if (filteredCustom.length > 0) {
      customSection.classList.remove('hidden');
      customList.innerHTML = filteredCustom.map((f) => `
        <div class="catalog-item" data-custom-food-id="${f.id}">
          <div>
            <div class="catalog-item-name">${escapeHtml(f.name)}${f.grams ? ` (${formatWeight(f.grams)} g)` : ''}</div>
            <div class="catalog-item-sub">${Math.round(f.kcal)} kcal · B ${Math.round(f.protein)}g · W ${Math.round(f.carbs)}g · T ${Math.round(f.fat)}g</div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="color:var(--accent); font-weight:700;">+1</span>
            <button type="button" class="btn-del-food" data-del-custom-food="${f.id}" title="Usuń zestaw">✕</button>
          </div>
        </div>
      `).join('');
    } else {
      customSection.classList.add('hidden');
    }

    const recentSection = document.getElementById('food-recent-section');
    const recentList = document.getElementById('food-recent-list');
    const recent = !query ? getRecentUniqueFoods(5) : [];
    if (recent.length > 0) {
      recentSection.classList.remove('hidden');
      recentList.innerHTML = recent.map((f) => `
        <div class="catalog-item" data-recent-food-id="${f.id}">
          <div>
            <div class="catalog-item-name">${escapeHtml(f.name)}${f.grams ? ` (${formatWeight(f.grams)} g)` : ''}</div>
            <div class="catalog-item-sub">${Math.round(f.kcal)} kcal · B ${Math.round(f.protein)}g · W ${Math.round(f.carbs)}g · T ${Math.round(f.fat)}g</div>
          </div>
          <span style="color:var(--success); font-weight:700;">+1</span>
        </div>
      `).join('');
    } else {
      recentSection.classList.add('hidden');
    }

    const filtered = DEFAULT_FOODS.filter((f) => !query || f.name.toLowerCase().includes(query));
    const listEl = document.getElementById('food-catalog-list');
    listEl.innerHTML = filtered.map((f) => `
      <div class="catalog-item" data-food-id="${f.id}">
        <div>
          <div class="catalog-item-name">${escapeHtml(f.name)}</div>
          <div class="catalog-item-sub">100g: ${f.kcal} kcal · B ${f.protein}g · W ${f.carbs}g · T ${f.fat}g</div>
        </div>
        <span style="color:var(--accent); font-weight:700;">Wybierz</span>
      </div>
    `).join('');
  }

  function selectFoodFromCatalog(foodId) {
    const f = DEFAULT_FOODS.find((x) => x.id === foodId);
    if (!f) return;
    applyFoodBaseToForm(f);
  }

  // Backup & Demo Data
  function exportData() {
    const payload = {
      version: 3,
      exportedAt: new Date().toISOString(),
      workouts,
      exercises,
      foodEntries,
      customFoods,
      settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `silkalog-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Wyeksportowano kopię JSON');
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!Array.isArray(data.workouts)) throw new Error('Invalid format');
        workouts = data.workouts;
        if (Array.isArray(data.exercises)) exercises = data.exercises;
        if (Array.isArray(data.foodEntries)) foodEntries = data.foodEntries;
        if (Array.isArray(data.customFoods)) customFoods = data.customFoods;
        if (data.settings) settings = Object.assign(settings, data.settings);
        saveJSON(STORAGE_KEYS.WORKOUTS, workouts);
        saveJSON(STORAGE_KEYS.EXERCISES, exercises);
        saveJSON(STORAGE_KEYS.FOOD, foodEntries);
        saveJSON(STORAGE_KEYS.CUSTOM_FOODS, customFoods);
        saveJSON(STORAGE_KEYS.SETTINGS, settings);
        applySettingsUI();
        renderFoodView();
        renderHistory();
        renderCatalog();
        showToast('Zaimportowano dane!');
      } catch {
        showToast('Nieprawidłowy plik kopii JSON');
      }
    };
    reader.readAsText(file);
  }

  function loadDemoData() {
    if (workouts.length > 0 && !confirm('Dodać przykładowe treningi do istniejącej historii?')) return;
    const now = Date.now();
    const day = 86400000;
    const demo = [
      {
        id: 'demo-1',
        name: 'Push — Klatka & Barki',
        startedAt: new Date(now - 2 * day).toISOString(),
        finishedAt: new Date(now - 2 * day + 52 * 60000).toISOString(),
        exercises: [
          {
            exerciseId: 'ex-bench',
            name: 'Wyciskanie sztangi na ławce płaskiej',
            muscle: 'Klatka',
            sets: [
              { weight: 80, reps: 8, done: true },
              { weight: 82.5, reps: 8, done: true },
              { weight: 85, reps: 6, done: true },
            ],
          },
          {
            exerciseId: 'ex-ohp',
            name: 'Wyciskanie żołnierskie (OHP)',
            muscle: 'Barki',
            sets: [
              { weight: 50, reps: 8, done: true },
              { weight: 50, reps: 7, done: true },
              { weight: 50, reps: 7, done: true },
            ],
          },
        ],
      },
      {
        id: 'demo-2',
        name: 'Pull — Plecy & Biceps',
        startedAt: new Date(now - 5 * day).toISOString(),
        finishedAt: new Date(now - 5 * day + 48 * 60000).toISOString(),
        exercises: [
          {
            exerciseId: 'ex-bench',
            name: 'Wyciskanie sztangi na ławce płaskiej',
            muscle: 'Klatka',
            sets: [
              { weight: 77.5, reps: 8, done: true },
              { weight: 80, reps: 7, done: true },
            ],
          },
          {
            exerciseId: 'ex-barbell-row',
            name: 'Wiosłowanie sztangą w opadzie',
            muscle: 'Plecy',
            sets: [
              { weight: 70, reps: 10, done: true },
              { weight: 75, reps: 8, done: true },
              { weight: 75, reps: 8, done: true },
            ],
          },
        ],
      },
    ];
    workouts = [...demo, ...workouts];
    saveJSON(STORAGE_KEYS.WORKOUTS, workouts);
    showToast('Załadowano przykładowe treningi');
    switchTab('history');
  }

  function applySettingsUI() {
    document.getElementById('setting-weight-step').value = String(settings.weightStep);
    document.getElementById('setting-auto-rest').value = String(settings.autoRest);
    const sumEl = document.getElementById('settings-weight-summary');
    if (sumEl) {
      if (settings.currentWeight && settings.targetWeight) {
        const datePart = settings.targetDate
          ? ` (cel ok. ${new Date(settings.targetDate).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short', year: 'numeric' })})`
          : '';
        sumEl.textContent = `Waga: ${formatWeight(settings.currentWeight)} kg → ${formatWeight(settings.targetWeight)} kg · ${settings.kcalGoal} kcal (B ${settings.proteinGoal}g / W ${settings.carbsGoal}g / T ${settings.fatGoal}g)${datePart}`;
      } else {
        sumEl.textContent = `Aktualny cel: ${settings.kcalGoal || 2500} kcal (B ${settings.proteinGoal || 160}g / W ${settings.carbsGoal || 280}g / T ${settings.fatGoal || 75}g)`;
      }
    }
  }

  // Event Listeners
  function initEvents() {
    // Tabs
    document.querySelectorAll('.tab-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Quick start templates
    document.querySelectorAll('.template-pill').forEach((btn) => {
      btn.addEventListener('click', () => startWorkout(btn.dataset.template));
    });
    document.getElementById('btn-start-workout').addEventListener('click', () => startWorkout());

    // Active workout controls
    document.getElementById('workout-name-input').addEventListener('input', (e) => {
      if (!activeWorkout) return;
      activeWorkout.name = e.target.value;
      saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
    });

    document.getElementById('btn-add-exercise-to-workout').addEventListener('click', openPickExerciseModal);
    document.getElementById('btn-finish-workout').addEventListener('click', finishWorkout);
    document.getElementById('btn-cancel-workout').addEventListener('click', cancelWorkout);

    // Rest timer presets & controls
    document.querySelectorAll('.btn-timer-preset').forEach((btn) => {
      btn.addEventListener('click', () => startRestTimer(Number(btn.dataset.seconds)));
    });
    document.getElementById('rest-add-15').addEventListener('click', () => {
      restEndAt += 15000;
      restTotal += 15;
      tickRestTimer();
    });
    document.getElementById('rest-skip').addEventListener('click', stopRestTimer);

    // Delegated events inside active exercises list
    const exList = document.getElementById('active-exercises-list');
    exList.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const action = btn.dataset.action;
      const exIdx = Number(btn.dataset.ex);
      const setIdx = Number(btn.dataset.set);

      if (action === 'add-set') addSet(exIdx, false);
      else if (action === 'add-warmup') addSet(exIdx, true);
      else if (action === 'remove-ex') removeExerciseFromWorkout(exIdx);
      else if (action === 'remove-set') {
        if (activeWorkout.exercises[exIdx].sets.length > 1) {
          removeSet(exIdx, setIdx);
        } else {
          showToast('Zostaw min. 1 serię lub usuń ćwiczenie');
        }
      } else if (action === 'toggle-done') toggleSetDone(exIdx, setIdx);
      else if (action === 'step-weight') {
        const delta = parseFloat(btn.dataset.delta);
        const cur = Number(activeWorkout.exercises[exIdx].sets[setIdx].weight) || 0;
        const next = Math.max(0, Math.round((cur + delta) * 100) / 100);
        activeWorkout.exercises[exIdx].sets[setIdx].weight = next;
        saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
        const row = btn.closest('.set-row');
        const input = row && row.querySelector('input[data-field="weight"]');
        if (input) input.value = formatWeight(next);
        updateWorkoutStats();
      } else if (action === 'step-reps') {
        const delta = parseInt(btn.dataset.delta, 10);
        const cur = Number(activeWorkout.exercises[exIdx].sets[setIdx].reps) || 0;
        const next = Math.max(0, cur + delta);
        activeWorkout.exercises[exIdx].sets[setIdx].reps = next;
        saveJSON(STORAGE_KEYS.ACTIVE, activeWorkout);
        const row = btn.closest('.set-row');
        const input = row && row.querySelector('input[data-field="reps"]');
        if (input) input.value = String(next);
        updateWorkoutStats();
      }
    });

    exList.addEventListener('change', (e) => {
      const input = e.target.closest('.set-input');
      if (!input) return;
      const exIdx = Number(input.dataset.ex);
      const setIdx = Number(input.dataset.set);
      const field = input.dataset.field;
      const val = field === 'weight' ? parseDecimal(input.value) : parseIntSafe(input.value);
      updateSetField(exIdx, setIdx, field, val);
      input.value = field === 'weight' ? formatWeight(val) : String(val);
    });

    // History clicks
    document.getElementById('history-list').addEventListener('click', (e) => {
      const card = e.target.closest('.history-card');
      if (card) openWorkoutDetail(card.dataset.woId);
    });

    // Catalog search & click
    document.getElementById('exercise-search').addEventListener('input', renderCatalog);
    document.getElementById('exercises-catalog-list').addEventListener('click', (e) => {
      const item = e.target.closest('.catalog-item');
      if (item) openExerciseDetail(item.dataset.exId);
    });

    // Pick exercise modal
    document.getElementById('modal-exercise-search').addEventListener('input', renderPickExerciseList);
    document.getElementById('modal-exercise-list').addEventListener('click', (e) => {
      const item = e.target.closest('.catalog-item');
      if (item) addExerciseToWorkout(item.dataset.pickId);
    });

    // New custom exercise
    document.getElementById('btn-new-custom-exercise').addEventListener('click', () => openModal('modal-new-exercise'));
    document.getElementById('btn-quick-add-from-modal').addEventListener('click', () => openModal('modal-new-exercise'));
    document.getElementById('form-new-exercise').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('new-ex-name').value.trim();
      const muscle = document.getElementById('new-ex-muscle').value;
      if (!name) return;
      const newEx = { id: `ex-${Date.now()}`, name, muscle };
      exercises.unshift(newEx);
      saveJSON(STORAGE_KEYS.EXERCISES, exercises);
      document.getElementById('new-ex-name').value = '';
      closeModal('modal-new-exercise');
      renderCatalog();
      renderPickExerciseList();
      if (!document.getElementById('modal-pick-exercise').classList.contains('hidden')) {
        addExerciseToWorkout(newEx.id);
      }
      showToast('Dodano ćwiczenie!');
    });

    // Modal close buttons & backdrops
    document.querySelectorAll('[data-close]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.close));
    });

    // Settings
    document.getElementById('setting-weight-step').addEventListener('change', (e) => {
      settings.weightStep = parseFloat(e.target.value);
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
      renderWorkoutView();
    });
    document.getElementById('setting-auto-rest').addEventListener('change', (e) => {
      settings.autoRest = parseInt(e.target.value, 10);
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
    });
    document.getElementById('btn-export-data').addEventListener('click', exportData);
    document.getElementById('input-import-data').addEventListener('change', (e) => {
      if (e.target.files[0]) importData(e.target.files[0]);
      e.target.value = '';
    });
    document.getElementById('btn-load-demo').addEventListener('click', loadDemoData);
    document.getElementById('btn-clear-all').addEventListener('click', () => {
      if (!confirm('Usunąć WSZYSTKIE zapisane treningi, jedzenie i własne ćwiczenia?')) return;
      workouts = [];
      activeWorkout = null;
      foodEntries = [];
      customFoods = [];
      barcodeCache = {};
      exercises = [...DEFAULT_EXERCISES];
      localStorage.removeItem(STORAGE_KEYS.WORKOUTS);
      localStorage.removeItem(STORAGE_KEYS.ACTIVE);
      localStorage.removeItem(STORAGE_KEYS.EXERCISES);
      localStorage.removeItem(STORAGE_KEYS.FOOD);
      localStorage.removeItem(STORAGE_KEYS.CUSTOM_FOODS);
      localStorage.removeItem(STORAGE_KEYS.BARCODE_CACHE);
      renderWorkoutView();
      renderFoodView();
      renderHistory();
      renderCatalog();
      showToast('Wyczyszczono dane');
    });

    // Food / Nutrition events
    document.getElementById('food-prev-day').addEventListener('click', () => shiftFoodDate(-1));
    document.getElementById('food-next-day').addEventListener('click', () => shiftFoodDate(1));
    document.getElementById('btn-open-add-food').addEventListener('click', () => {
      selectedFoodBase = null;
      lastScannedBarcode = null;
      document.getElementById('form-add-food').reset();
      document.getElementById('food-grams-input').value = '100';
      document.getElementById('food-protein-input').value = '0';
      document.getElementById('food-carbs-input').value = '0';
      document.getElementById('food-fat-input').value = '0';
      document.getElementById('food-fiber-input').value = '0';
      document.getElementById('food-sugar-input').value = '0';
      document.getElementById('food-satfat-input').value = '0';
      document.getElementById('food-salt-input').value = '0';
      document.getElementById('food-extra-info-box').classList.add('hidden');
      document.getElementById('food-portion-chips').classList.add('hidden');
      document.getElementById('food-pieces-box').classList.add('hidden');
      setFoodModalMode('catalog');
      renderFoodCatalog();
      openModal('modal-add-food');
    });

    document.querySelectorAll('.food-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.foodMode === 'custom' && !selectedFoodBase) {
          selectedFoodBase = null;
        }
        setFoodModalMode(btn.dataset.foodMode);
      });
    });

    document.getElementById('food-catalog-search').addEventListener('input', renderFoodCatalog);
    document.getElementById('btn-start-scan').addEventListener('click', startBarcodeScanner);
    document.getElementById('btn-stop-scan').addEventListener('click', stopBarcodeScanner);
    document.getElementById('btn-scan-zoom').addEventListener('click', async () => {
      const track = barcodeStream && barcodeStream.getVideoTracks()[0];
      if (!track || !track.applyConstraints) return;
      scanZoomOn = !scanZoomOn;
      try {
        await track.applyConstraints({ advanced: [{ zoom: scanZoomOn ? 2 : 1 }] });
        document.getElementById('btn-scan-zoom').textContent = scanZoomOn ? '🔍 Zoom 2× (wł.)' : '🔍 Zoom 2× (wył.)';
      } catch {
        scanZoomOn = false;
        showToast('Zoom nie jest wspierany przez tę przeglądarkę');
      }
    });
    document.getElementById('btn-scan-torch').addEventListener('click', async () => {
      const track = barcodeStream && barcodeStream.getVideoTracks()[0];
      if (!track || !track.applyConstraints) return;
      scanTorchOn = !scanTorchOn;
      try {
        await track.applyConstraints({ advanced: [{ torch: scanTorchOn }] });
        document.getElementById('btn-scan-torch').textContent = scanTorchOn ? '🔦 Latarka (wł.)' : '🔦 Latarka';
      } catch {
        scanTorchOn = false;
        showToast('Latarka nie jest wspierana przez Safari');
      }
    });
    document.getElementById('off-search-results').addEventListener('click', (e) => {
      const item = e.target.closest('[data-off-idx]');
      if (!item) return;
      const foodObj = offSearchResultsCache[Number(item.dataset.offIdx)];
      if (foodObj) {
        setBarcodeStatus('');
        applyFoodBaseToForm(foodObj);
      }
    });
    document.getElementById('barcode-file-input').addEventListener('change', (e) => {
      if (e.target.files[0]) scanBarcodeFile(e.target.files[0]);
      e.target.value = '';
    });
    document.getElementById('btn-lookup-barcode').addEventListener('click', () => {
      lookupBarcode(document.getElementById('barcode-manual-input').value);
    });
    document.getElementById('food-custom-list').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-del-custom-food]');
      if (delBtn) {
        e.stopPropagation();
        const cid = delBtn.dataset.delCustomFood;
        customFoods = customFoods.filter((c) => c.id !== cid);
        saveJSON(STORAGE_KEYS.CUSTOM_FOODS, customFoods);
        renderFoodCatalog();
        showToast('Usunięto zestaw');
        return;
      }
      const item = e.target.closest('[data-custom-food-id]');
      if (!item) return;
      const preset = customFoods.find((c) => c.id === item.dataset.customFoodId);
      if (!preset) return;
      foodEntries.push({
        id: `food-${Date.now()}`,
        date: foodDateStr,
        meal: preset.meal || 'Obiad',
        name: preset.name,
        grams: preset.grams || 0,
        kcal: preset.kcal,
        protein: preset.protein,
        carbs: preset.carbs,
        fat: preset.fat,
        fiber: preset.fiber || 0,
        sugar: preset.sugar || 0,
        satFat: preset.satFat || 0,
        salt: preset.salt || 0,
      });
      saveJSON(STORAGE_KEYS.FOOD, foodEntries);
      closeModal('modal-add-food');
      renderFoodView();
      showToast(`Dodano zestaw: ${preset.name} ⭐`);
    });

    document.getElementById('food-recent-list').addEventListener('click', (e) => {
      const item = e.target.closest('[data-recent-food-id]');
      if (!item) return;
      const src = foodEntries.find((f) => f.id === item.dataset.recentFoodId);
      if (!src) return;
      foodEntries.push({
        id: `food-${Date.now()}`,
        date: foodDateStr,
        meal: src.meal || 'Przekąska',
        name: src.name,
        grams: src.grams,
        kcal: src.kcal,
        protein: src.protein,
        carbs: src.carbs,
        fat: src.fat,
        fiber: src.fiber || 0,
        sugar: src.sugar || 0,
        satFat: src.satFat || 0,
        salt: src.salt || 0,
      });
      saveJSON(STORAGE_KEYS.FOOD, foodEntries);
      closeModal('modal-add-food');
      renderFoodView();
      showToast(`Dodano: ${src.name} 🍽️`);
    });

    document.getElementById('food-catalog-list').addEventListener('click', (e) => {
      const item = e.target.closest('.catalog-item');
      if (item) selectFoodFromCatalog(item.dataset.foodId);
    });

    document.getElementById('food-grams-input').addEventListener('input', (e) => {
      if (!selectedFoodBase) return;
      scaleFoodByGrams(parseDecimal(e.target.value));
    });

    document.getElementById('food-portion-chips').addEventListener('click', (e) => {
      const btn = e.target.closest('.portion-chip');
      if (!btn) return;
      document.querySelectorAll('#food-portion-chips .portion-chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      const grams = parseDecimal(btn.dataset.portionGrams);
      scaleFoodByGrams(grams);
    });

    const syncFromPieces = () => {
      const pieces = parseDecimal(document.getElementById('food-pieces-input').value);
      const pw = parseDecimal(document.getElementById('food-piece-weight-input').value);
      scaleFoodByGrams(pieces * pw);
    };
    document.getElementById('btn-piece-minus').addEventListener('click', () => {
      const cur = parseDecimal(document.getElementById('food-pieces-input').value);
      const next = Math.max(0.5, cur - (cur <= 1 ? 0.5 : 1));
      document.getElementById('food-pieces-input').value = String(next);
      syncFromPieces();
    });
    document.getElementById('btn-piece-plus').addEventListener('click', () => {
      const cur = parseDecimal(document.getElementById('food-pieces-input').value);
      const next = cur + 1;
      document.getElementById('food-pieces-input').value = String(next);
      syncFromPieces();
    });
    document.getElementById('food-pieces-input').addEventListener('input', syncFromPieces);
    document.getElementById('food-piece-weight-input').addEventListener('input', syncFromPieces);

    document.getElementById('form-add-food').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('food-name-input').value.trim();
      if (!name) return;
      const entry = {
        id: `food-${Date.now()}`,
        date: foodDateStr,
        meal: document.getElementById('food-meal-input').value,
        name,
        grams: parseDecimal(document.getElementById('food-grams-input').value),
        kcal: parseDecimal(document.getElementById('food-kcal-input').value),
        protein: parseDecimal(document.getElementById('food-protein-input').value),
        carbs: parseDecimal(document.getElementById('food-carbs-input').value),
        fat: parseDecimal(document.getElementById('food-fat-input').value),
        fiber: parseDecimal(document.getElementById('food-fiber-input').value),
        sugar: parseDecimal(document.getElementById('food-sugar-input').value),
        satFat: parseDecimal(document.getElementById('food-satfat-input').value),
        salt: parseDecimal(document.getElementById('food-salt-input').value),
      };
      foodEntries.push(entry);
      saveJSON(STORAGE_KEYS.FOOD, foodEntries);

      // Jeśli produkt był zeskanowany i nie miał danych w bazie (lub je poprawiono), zapisz na 100g w pamięci kodów
      if (lastScannedBarcode && entry.grams > 0 && entry.kcal > 0) {
        const factor = 100 / entry.grams;
        barcodeCache[lastScannedBarcode] = Object.assign({}, selectedFoodBase || {}, {
          id: `barcode-${lastScannedBarcode}`,
          barcode: lastScannedBarcode,
          name: entry.name,
          kcal: Math.round(entry.kcal * factor),
          protein: Math.round(entry.protein * factor * 10) / 10,
          carbs: Math.round(entry.carbs * factor * 10) / 10,
          fat: Math.round(entry.fat * factor * 10) / 10,
          fiber: Math.round(entry.fiber * factor * 10) / 10,
          sugar: Math.round(entry.sugar * factor * 10) / 10,
          satFat: Math.round(entry.satFat * factor * 10) / 10,
          salt: Math.round(entry.salt * factor * 100) / 100,
          packageGrams: entry.grams,
          missingNutrition: false,
        });
        saveJSON(STORAGE_KEYS.BARCODE_CACHE, barcodeCache);
      }

      const savePreset = document.getElementById('food-save-preset-checkbox');
      if (savePreset && savePreset.checked) {
        customFoods.unshift({
          id: `preset-${Date.now()}`,
          name: entry.name,
          meal: entry.meal,
          grams: entry.grams,
          kcal: entry.kcal,
          protein: entry.protein,
          carbs: entry.carbs,
          fat: entry.fat,
          fiber: entry.fiber,
          sugar: entry.sugar,
          satFat: entry.satFat,
          salt: entry.salt,
        });
        saveJSON(STORAGE_KEYS.CUSTOM_FOODS, customFoods);
        savePreset.checked = false;
      }

      closeModal('modal-add-food');
      renderFoodView();
      showToast('Dodano do dziennika diety 🍽️');
    });

    document.getElementById('food-entries-list').addEventListener('click', (e) => {
      const saveMealBtn = e.target.closest('[data-save-meal-preset]');
      if (saveMealBtn) {
        const mealName = saveMealBtn.dataset.saveMealPreset;
        const items = foodEntries.filter((f) => f.date === foodDateStr && f.meal === mealName);
        if (items.length === 0) return;
        const defaultTitle = `${mealName} (${items.map((i) => i.name).slice(0, 2).join(' + ')})`;
        const title = prompt('Nazwa własnego zestawu:', defaultTitle.slice(0, 50));
        if (!title || !title.trim()) return;
        const sum = (field) => Math.round(items.reduce((acc, i) => acc + (Number(i[field]) || 0), 0) * 10) / 10;
        customFoods.unshift({
          id: `preset-${Date.now()}`,
          name: title.trim(),
          meal: mealName,
          grams: sum('grams'),
          kcal: Math.round(sum('kcal')),
          protein: sum('protein'),
          carbs: sum('carbs'),
          fat: sum('fat'),
          fiber: sum('fiber'),
          sugar: sum('sugar'),
          satFat: sum('satFat'),
          salt: sum('salt'),
        });
        saveJSON(STORAGE_KEYS.CUSTOM_FOODS, customFoods);
        showToast(`Zapisano zestaw „${title.trim()}” ⭐`);
        return;
      }

      const btn = e.target.closest('[data-del-food]');
      if (!btn) return;
      const id = btn.dataset.delFood;
      foodEntries = foodEntries.filter((f) => f.id !== id);
      saveJSON(STORAGE_KEYS.FOOD, foodEntries);
      renderFoodView();
      showToast('Usunięto wpis');
    });

    const openGoalModal = () => {
      document.getElementById('input-kcal-goal').value = String(settings.kcalGoal || 2500);
      document.getElementById('input-protein-goal').value = String(settings.proteinGoal || 160);
      document.getElementById('input-carbs-goal').value = String(settings.carbsGoal || 280);
      document.getElementById('input-fat-goal').value = String(settings.fatGoal || 75);
      if (settings.currentWeight) document.getElementById('tdee-weight').value = String(settings.currentWeight);
      if (settings.targetWeight) document.getElementById('tdee-target-weight').value = String(settings.targetWeight);
      document.getElementById('tdee-estimate-info').classList.add('hidden');
      document.getElementById('tdee-calc-box').classList.remove('hidden');
      openModal('modal-kcal-goal');
    };
    document.getElementById('btn-edit-kcal-goal').addEventListener('click', openGoalModal);
    document.getElementById('btn-settings-open-goal').addEventListener('click', openGoalModal);

    document.getElementById('btn-toggle-tdee').addEventListener('click', () => {
      document.getElementById('tdee-calc-box').classList.toggle('hidden');
    });

    document.getElementById('btn-calc-tdee').addEventListener('click', () => {
      const sex = document.getElementById('tdee-sex').value;
      const age = Math.max(12, parseIntSafe(document.getElementById('tdee-age').value));
      const weight = Math.max(30, parseDecimal(document.getElementById('tdee-weight').value));
      const targetWeight = Math.max(30, parseDecimal(document.getElementById('tdee-target-weight').value));
      const height = Math.max(120, parseIntSafe(document.getElementById('tdee-height').value));
      const act = parseFloat(document.getElementById('tdee-activity').value) || 1.55;
      const pace = parseFloat(document.getElementById('tdee-pace').value) || 0.5;

      // Wzór Mifflin-St Jeor + automatyczny dobór deficytu/nadwyżki pod wagę docelową
      const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'm' ? 5 : -161);
      const tdee = bmr * act;
      const diffKg = targetWeight - weight;
      let goalDelta = 0;
      let modeLabel = 'Utrzymanie wagi';
      if (diffKg < -0.2) {
        goalDelta = -Math.round((pace * 7700) / 7);
        modeLabel = 'Redukcja';
      } else if (diffKg > 0.2) {
        goalDelta = Math.round(pace === 0.7 ? 450 : pace === 0.5 ? 320 : 220);
        modeLabel = 'Masa mięśniowa';
      }

      const minSafe = sex === 'm' ? 1400 : 1200;
      const targetKcal = Math.max(minSafe, Math.round((tdee + goalDelta) / 10) * 10);
      const proteinPerKg = diffKg < -0.2 ? 2.2 : 2.0;
      const proteinG = Math.round(weight * proteinPerKg);
      const fatG = Math.round((targetKcal * 0.25) / 9);
      const carbsG = Math.max(50, Math.round((targetKcal - proteinG * 4 - fatG * 9) / 4));

      settings.currentWeight = weight;
      settings.targetWeight = targetWeight;

      const estEl = document.getElementById('tdee-estimate-info');
      const weeks = Math.abs(diffKg) > 0.2 ? Math.ceil(Math.abs(diffKg) / pace) : 0;
      if (weeks > 0) {
        const goalDate = new Date(Date.now() + weeks * 7 * 86400000);
        settings.targetDate = goalDate.toISOString();
        const dateStr = goalDate.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
        estEl.textContent = `${modeLabel}: Twoje zero to ok. ${Math.round(tdee)} kcal. Cel ${targetKcal} kcal — osiągniesz ${formatWeight(targetWeight)} kg ok. ${dateStr} (${weeks} tyg.).`;
      } else {
        settings.targetDate = null;
        estEl.textContent = `${modeLabel}: Twoje zero kaloryczne to ok. ${Math.round(tdee)} kcal.`;
      }
      estEl.classList.remove('hidden');

      document.getElementById('input-kcal-goal').value = String(targetKcal);
      document.getElementById('input-protein-goal').value = String(proteinG);
      document.getElementById('input-carbs-goal').value = String(carbsG);
      document.getElementById('input-fat-goal').value = String(fatG);
      showToast(`Wyliczono ${targetKcal} kcal (${modeLabel})`);
    });

    document.getElementById('form-kcal-goal').addEventListener('submit', (e) => {
      e.preventDefault();
      const goal = parseIntSafe(document.getElementById('input-kcal-goal').value);
      if (goal < 500) {
        showToast('Podaj cel min. 500 kcal');
        return;
      }
      const wCur = parseDecimal(document.getElementById('tdee-weight').value);
      const wTar = parseDecimal(document.getElementById('tdee-target-weight').value);
      if (wCur >= 30) settings.currentWeight = wCur;
      if (wTar >= 30) settings.targetWeight = wTar;
      settings.kcalGoal = goal;
      settings.proteinGoal = Math.max(10, parseIntSafe(document.getElementById('input-protein-goal').value));
      settings.carbsGoal = Math.max(10, parseIntSafe(document.getElementById('input-carbs-goal').value));
      settings.fatGoal = Math.max(10, parseIntSafe(document.getElementById('input-fat-goal').value));
      saveJSON(STORAGE_KEYS.SETTINGS, settings);
      applySettingsUI();
      closeModal('modal-kcal-goal');
      renderFoodView();
      showToast('Zapisano wagę, cele kcal i makro');
    });
  }

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Boot
  applySettingsUI();
  initEvents();
  renderWorkoutView();
})();
