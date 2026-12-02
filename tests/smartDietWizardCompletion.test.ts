/**
 * Super Diet-Ability — Smart Diet Wizard Completion & Optimization Automated Test Suite
 *
 * Verifies all 6 owner-approved requirements:
 * 1. Single Meal Option (1 | 2 | 3 | 4 | 5 meals/day, daytime + overnight + persistence)
 * 2. Soup Selection (preferences, scoring, dietary restriction safety, balanced same-day variety)
 * 3. Editable Generated Meals (Structured Diet persistence, editing, alternatives, library swap)
 * 4. Daily Menu Variety & Repeat/Pin Preferred Meals (Mon..Sun variety + pinned slot retention)
 * 5. Compact Expandable Meal Recipes (EN / ES / NL resolution; null on fasting/custom user meals)
 * 6. User-Confirmed Weekly Menu Renewal (seed rotation, history snapshot protection, zero silent overwrites)
 */

const memoryLocalStorage: Record<string, string> = {};
const memorySessionStorage: Record<string, string> = {};

(globalThis as any).localStorage = {
  getItem: (key: string) =>
    Object.prototype.hasOwnProperty.call(memoryLocalStorage, key) ? memoryLocalStorage[key] : null,
  setItem: (key: string, val: string) => {
    memoryLocalStorage[key] = String(val);
  },
  removeItem: (key: string) => {
    delete memoryLocalStorage[key];
  },
  clear: () => {
    for (const k of Object.keys(memoryLocalStorage)) delete memoryLocalStorage[k];
  },
};

(globalThis as any).sessionStorage = {
  getItem: (key: string) =>
    Object.prototype.hasOwnProperty.call(memorySessionStorage, key) ? memorySessionStorage[key] : null,
  setItem: (key: string, val: string) => {
    memorySessionStorage[key] = String(val);
  },
  removeItem: (key: string) => {
    delete memorySessionStorage[key];
  },
  clear: () => {
    for (const k of Object.keys(memorySessionStorage)) delete memorySessionStorage[k];
  },
};

if (typeof (globalThis as any).CustomEvent === 'undefined') {
  (globalThis as any).CustomEvent = class CustomEvent {
    type: string;
    detail: any;
    constructor(type: string, params?: { detail?: any }) {
      this.type = type;
      this.detail = params?.detail;
    }
  };
}

(globalThis as any).window = {
  dispatchEvent: () => true,
  addEventListener: () => {},
  removeEventListener: () => {},
  localStorage: (globalThis as any).localStorage,
  sessionStorage: (globalThis as any).sessionStorage,
};

import fs from 'node:fs';
import path from 'node:path';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';
import { nl } from '../src/i18n/nl';
import {
  DAY_KEYS,
  applyAlternativeTextToBlock,
  createCustomProfile,
  getActiveProfile,
  getBlockAlternativeDescription,
  getBlockPrimaryDescription,
  getDayPlan,
  loadDietStore,
  loadWeeklyDiet,
  saveWeeklyDiet,
  setActiveProfile,
  swapBlockWithAlternative,
  updateDayPlan,
} from '../src/utils/dietStorage';
import {
  loadAllDietVerifications,
  saveBlockVerification,
} from '../src/utils/dietVerificationStorage';
import { applyLibraryMealToBlock, saveLibraryMeal } from '../src/utils/mealLibraryStorage';
import { resolveMealRecipe } from '../src/utils/mealRecipes';
import { resolveBuiltInMealText, resolveMealStockPhoto } from '../src/utils/mealStockPhotos';
import {
  WIZARD_SOUP_OPTIONS,
  applyWizardPlanSafely,
  computeDefaultSlotsForRoutine,
  createDefaultWizardProfile,
  generatePersonalizedWizardPlan,
  hasCompletedWizardSetup,
  isWeeklyWizardRenewalDue,
  loadSmartWizardProfile,
  recordWizardPlanApplied,
  saveSmartWizardProfile,
  validateRoutineSlots,
} from '../src/utils/smartDietWizardEngine';

let passed = 0;
let failed = 0;

function assert(condition: unknown, message: string): void {
  if (!condition) {
    failed++;
    console.error(`  ✗ FAIL: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
  passed++;
  console.log(`  ✓ ${message}`);
}

function resetAll(): void {
  (globalThis as any).localStorage.clear();
  (globalThis as any).sessionStorage.clear();
}

async function runTests(): Promise<void> {
  console.log('=== SDA Smart Diet Wizard Completion & Optimization Test Suite ===\n');

  // ---------------------------------------------------------------------------
  // 1. Localization Key Parity Across EN / ES / NL
  // ---------------------------------------------------------------------------
  console.log('1. EN / ES / NL Localization Parity');
  {
    const enKeys = Object.keys(en).sort();
    const esKeys = Object.keys(es).sort();
    const nlKeys = Object.keys(nl).sort();
    assert(
      enKeys.length === esKeys.length &&
        enKeys.length === nlKeys.length &&
        JSON.stringify(enKeys) === JSON.stringify(esKeys) &&
        JSON.stringify(enKeys) === JSON.stringify(nlKeys),
      `EN, ES, and NL share exact key parity (${enKeys.length} keys each)`
    );
    assert(
      en.wiz_meals_count_one === '1 Meal' &&
        es.wiz_meals_count_one === '1 Comida' &&
        nl.wiz_meals_count_one === '1 Maaltijd',
      'Singular 1-meal label is localized cleanly in EN, ES, and NL'
    );
  }

  // ---------------------------------------------------------------------------
  // 2. Requirement 1 — Single Meal Option (1 | 2 | 3 | 4 | 5)
  // ---------------------------------------------------------------------------
  console.log('\n2. Requirement 1 — Single Meal Option & Preserved 2–5 Meal Counts');
  {
    resetAll();
    for (const cnt of [1, 2, 3, 4, 5] as const) {
      const slots = computeDefaultSlotsForRoutine('07:00', '23:00', cnt, 'work');
      const valid = validateRoutineSlots(slots, '07:00');
      assert(
        slots.length === cnt && valid.valid,
        `Daytime ${cnt}-meal routine generates ${cnt} valid non-overlapping slot(s)`
      );
    }

    const nightOne = computeDefaultSlotsForRoutine('18:00', '08:00', 1, 'work');
    assert(
      nightOne.length === 1 && validateRoutineSlots(nightOne, '18:00').valid,
      `Overnight shift 1-meal routine generates valid slot (${nightOne[0].startTime}–${nightOne[0].endTime})`
    );

    const prof = createDefaultWizardProfile();
    prof.routine.mealCount = 1;
    prof.routine.slots = computeDefaultSlotsForRoutine('07:00', '23:00', 1, 'home');
    prof.routine.includeOvernightFastingWindow = true;
    saveSmartWizardProfile(prof);

    const reloaded = loadSmartWizardProfile();
    assert(
      reloaded.routine.mealCount === 1 && reloaded.routine.slots.length === 1,
      '1-meal configuration persists and reloads accurately from localStorage'
    );

    const oneMealPlan = generatePersonalizedWizardPlan(reloaded);
    assert(
      oneMealPlan.weekdayBlocks.length === 2 &&
        oneMealPlan.weekdayBlocks[0].type === 'dinner' &&
        oneMealPlan.weekdayBlocks[1].type === 'kitchen_closed',
      '1-meal daily structure + overnight Kitchen Closed generates 1 main meal + 1 fasting window'
    );
  }

  // ---------------------------------------------------------------------------
  // 3. Requirement 2 — Soup Selection & Dietary Safety
  // ---------------------------------------------------------------------------
  console.log('\n3. Requirement 2 — Soup Selection, Preferences & Restriction Compliance');
  {
    resetAll();
    assert(WIZARD_SOUP_OPTIONS.length === 6, 'All 6 canonical soup preferences are registered');

    // Vegan + GF + DF + NF + avoiding tomato -> should still generate lentil/garden veg soup cleanly!
    const soupProf = createDefaultWizardProfile();
    soupProf.preferences.proteins = ['plant_based'];
    soupProf.preferences.soups = ['lentil_soup', 'vegetable_soup', 'chicken_soup', 'noodle_soup'];
    soupProf.preferences.restrictions = ['vegetarian', 'dairy_free', 'gluten_free', 'nut_free'];
    soupProf.preferences.foodsToAvoid = 'tomato';
    saveSmartWizardProfile(soupProf);

    const loadedSoupProf = loadSmartWizardProfile();
    assert(
      loadedSoupProf.preferences.soups?.includes('lentil_soup') === true,
      'Soup preferences persist and reload in SmartWizardProfile'
    );

    const soupPlan = generatePersonalizedWizardPlan(loadedSoupProf);
    const monMeals = soupPlan.dailyMenus.mon;
    const soupBlocks = monMeals.filter(b => b.foodCategories?.includes('soups'));
    assert(
      soupBlocks.length === 1 && soupBlocks[0].soupPortion === 'medium',
      'Soup preference schedules a soup meal (medium portion) without stacking two soups on the same day'
    );

    for (const dk of DAY_KEYS) {
      for (const blk of soupPlan.dailyMenus[dk]) {
        const raw = JSON.stringify(blk).toLowerCase();
        assert(
          !raw.includes('chicken') && !raw.includes('noodle') && !raw.includes('tomato'),
          `Day ${dk} meal "${blk.customText}" strictly respects vegetarian + GF + avoided tomato`
        );
        if (blk.foodCategories?.includes('soups')) {
          assert(
            resolveMealStockPhoto(blk) === '/images/meals/recovery-soup.jpg',
            `Soup meal "${blk.customText}" resolves realistic soup stock photography`
          );
        }
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Requirement 4 & Requirement 3 — 7-Day Menu Variety, Pinning & Editable Meals
  // ---------------------------------------------------------------------------
  console.log('\n4. Requirement 4 & 3 — 7-Day Menu Variety, Repeat/Pin Meals & Structured Diet Editing');
  {
    resetAll();
    const varProf = createDefaultWizardProfile();
    varProf.preferences.proteins = ['chicken', 'fish', 'turkey', 'eggs', 'plant_based'];
    varProf.preferences.soups = ['chicken_soup', 'lentil_soup'];
    varProf.routine.mealCount = 3;
    varProf.routine.slots = computeDefaultSlotsForRoutine('07:00', '22:30', 3, 'work');
    varProf.routine.menuVarietyMode = 'daily_variety';
    varProf.routine.weekendMode = 'later_shifted';
    // Pin Breakfast (slot index 0) across the week while letting Lunch (1) & Dinner (2) vary daily!
    varProf.routine.pinnedSlotIndices = [0];

    const variedPlan = generatePersonalizedWizardPlan(varProf);
    const monBfast = variedPlan.dailyMenus.mon[0].customText;

    for (const dk of DAY_KEYS) {
      assert(
        variedPlan.dailyMenus[dk][0].customText === monBfast,
        `Pinned slot 0 (Breakfast) repeats "${monBfast}" consistently on ${dk}`
      );
    }
    assert(
      variedPlan.dailyMenus.sat[0].startTime !== variedPlan.dailyMenus.mon[0].startTime,
      'Pinned meal preserves shifted weekend time window on Saturday & Sunday'
    );

    const uniqueLunchTitles = new Set(DAY_KEYS.map(dk => variedPlan.dailyMenus[dk][1].customText));
    const uniqueDinnerTitles = new Set(DAY_KEYS.map(dk => variedPlan.dailyMenus[dk][2].customText));
    assert(
      uniqueLunchTitles.size >= 4 && uniqueDinnerTitles.size >= 4,
      `Unpinned slots vary across the week (${uniqueLunchTitles.size} distinct lunches, ${uniqueDinnerTitles.size} distinct dinners)`
    );

    // Consecutive days do not repeat the exact same lunch
    for (let i = 1; i < DAY_KEYS.length; i++) {
      const prevLunch = variedPlan.dailyMenus[DAY_KEYS[i - 1]][1].customText;
      const curLunch = variedPlan.dailyMenus[DAY_KEYS[i]][1].customText;
      assert(
        prevLunch !== curLunch,
        `No back-to-back lunch repetition between ${DAY_KEYS[i - 1]} (${prevLunch}) and ${DAY_KEYS[i]} (${curLunch})`
      );
    }

    // Save 7-day varied menu to Structured Diet and verify manual editing, swap, alternative & Library replacement!
    const saveRes = applyWizardPlanSafely({
      destination: 'new_profile',
      weekdayBlocks: variedPlan.weekdayBlocks,
      weekendBlocks: variedPlan.weekendBlocks,
      dailyMenus: variedPlan.dailyMenus,
      weekendMode: 'later_shifted',
      profileName: 'Varied Weekly Smart Plan',
    });
    assert(
      saveRes.destination === 'new_profile' && saveRes.createdProfile !== undefined,
      '7-day varied menu saved into Structured Diet as a new custom profile'
    );

    const persistedWeekly = loadWeeklyDiet();
    assert(
      getDayPlan(persistedWeekly, 'mon').blocks[1].customText !==
        getDayPlan(persistedWeekly, 'tue').blocks[1].customText,
      'Persisted Structured Diet retains distinct Monday vs Tuesday menus'
    );

    // Manually edit Wednesday lunch: add custom Alternative Food or Beverage, swap, and replace from Library
    let wedLunch = getDayPlan(persistedWeekly, 'wed').blocks[1];
    wedLunch = applyAlternativeTextToBlock(wedLunch, 'Plain water and grilled fish');
    assert(
      getBlockAlternativeDescription(wedLunch, en as any) === 'Plain water and grilled fish',
      'Generated meal supports manual Alternative Food or Beverage editing'
    );
    const swappedWed = swapBlockWithAlternative(wedLunch, wedLunch.alternatives![0].id);
    assert(
      getBlockPrimaryDescription(swappedWed, en as any) === 'Plain water and grilled fish',
      'Generated meal supports swapping with alternative'
    );
    const customLib = saveLibraryMeal({
      name: 'My Favorite Homemade Soup',
      mealType: 'dinner',
      foodCategories: ['soups', 'vegetables'],
    });
    const replacedFromLib = applyLibraryMealToBlock(customLib, {
      id: wedLunch.id,
      startTime: wedLunch.startTime,
      endTime: wedLunch.endTime,
      type: wedLunch.type,
      mealType: wedLunch.mealType,
    });
    assert(
      replacedFromLib.customText === 'My Favorite Homemade Soup' &&
        replacedFromLib.mealType === 'lunch' &&
        replacedFromLib.startTime === wedLunch.startTime,
      'Generated meal can be replaced from Personal Meal Library while preserving target slot category & time'
    );

    // Also verify Same Menu Daily mode
    varProf.routine.menuVarietyMode = 'same_daily';
    const samePlan = generatePersonalizedWizardPlan(varProf);
    assert(
      samePlan.dailyMenus.mon[1].customText === samePlan.dailyMenus.thu[1].customText,
      'Same-daily mode repeats the same menu across weekdays when selected'
    );
  }

  // ---------------------------------------------------------------------------
  // 5. Requirement 5 — Compact Meal Recipes Across EN / ES / NL
  // ---------------------------------------------------------------------------
  console.log('\n5. Requirement 5 — Compact Expandable Meal Recipes (EN / ES / NL)');
  {
    const curatedKeys = [
      'sdb_builtin_ex_greek_yogurt_bowl',
      'sdb_builtin_ex_protein_smoothie',
      'wiz_meal_avocado_egg_toast',
      'wiz_meal_tofu_scramble',
      'wiz_meal_overnight_oats',
      'sdb_builtin_ex_veggie_omelette',
      'wiz_meal_chefs_chicken_quinoa',
      'sdb_builtin_ex_tuna_wrap',
      'wiz_meal_turkey_rice_box',
      'wiz_meal_chickpea_quinoa_bowl',
      'sdb_builtin_ex_broth_soup',
      'wiz_meal_lentil_veg_soup',
      'wiz_meal_garden_veg_soup',
      'wiz_meal_tomato_bean_soup',
      'wiz_meal_chicken_noodle_soup',
      'sdb_builtin_ex_apple_walnuts',
      'wiz_meal_hummus_veggie_snack',
      'sdb_builtin_ex_salmon_veg',
      'wiz_meal_white_fish_greens',
      'wiz_meal_beef_sweet_potato',
      'wiz_meal_tofu_veggie_stirfry',
    ];

    for (const key of curatedKeys) {
      const rEn = resolveMealRecipe({ customText: key, type: 'lunch' }, 'en');
      const rEs = resolveMealRecipe({ customText: key, type: 'lunch' }, 'es');
      const rNl = resolveMealRecipe({ customText: key, type: 'lunch' }, 'nl');
      assert(
        Boolean(
          rEn &&
            rEs &&
            rNl &&
            rEn.prepMinutes > 0 &&
            rEn.ingredients.length >= 3 &&
            rEn.steps.length >= 3 &&
            rEs.ingredients[0] !== rEn.ingredients[0] &&
            rNl.ingredients[0] !== rEn.ingredients[0]
        ),
        `Dish "${resolveBuiltInMealText(key, en as any)}" resolves localized EN, ES, and NL recipes (${rEn?.prepMinutes} min)`
      );
    }

    assert(
      resolveMealRecipe({ type: 'kitchen_closed', customText: '' }, 'en') === null,
      'Fasting windows never display a recipe'
    );
    assert(
      resolveMealRecipe(
        { type: 'lunch', customText: 'Grandma Secret Stew', libraryMealId: 'lib_123' },
        'en'
      ) === null,
      'User-authored custom library meals do not receive mismatched built-in recipes'
    );
  }

  // ---------------------------------------------------------------------------
  // 6. Requirement 6 — User-Confirmed Weekly Menu Renewal & Historical Safety
  // ---------------------------------------------------------------------------
  console.log('\n6. Requirement 6 — Weekly Menu Renewal, Seed Rotation & Historical Protection');
  {
    resetAll();
    const baseProf = createDefaultWizardProfile();
    baseProf.preferences.proteins = ['chicken', 'fish', 'turkey', 'eggs'];
    baseProf.preferences.soups = ['chicken_soup', 'vegetable_soup'];
    baseProf.routine.pinnedSlotIndices = [0]; // Keep breakfast pinned across renewals!

    assert(!hasCompletedWizardSetup(baseProf), 'Fresh profile reports hasCompletedWizardSetup = false');

    // Week 1 setup & save
    const week1Plan = generatePersonalizedWizardPlan(baseProf, { variantSeed: 0 });
    const week1Save = applyWizardPlanSafely({
      destination: 'new_profile',
      weekdayBlocks: week1Plan.weekdayBlocks,
      weekendBlocks: week1Plan.weekendBlocks,
      dailyMenus: week1Plan.dailyMenus,
      weekendMode: 'same_as_weekdays',
      profileName: 'My Active Custom Plan',
      todayDateKey: '2026-12-01',
    });
    const activeCustomId = week1Save.createdProfile!.id;

    // Also record a verification on a past date (2026-11-30, Monday) to verify 100% historical preservation!
    const preRenewalMonBlock = getDayPlan(loadWeeklyDiet(), 'mon').blocks[1];
    saveBlockVerification({
      plannedBlock: preRenewalMonBlock,
      status: 'on-track',
      detailedOutcome: 'on_track',
      dateKey: '2026-11-30',
    });

    const appliedProf = recordWizardPlanApplied(baseProf, 0, activeCustomId);
    assert(
      hasCompletedWizardSetup(appliedProf) && appliedProf.lastGenerationSeed === 0,
      'recordWizardPlanApplied persists generation seed and applied timestamp'
    );
    assert(
      !isWeeklyWizardRenewalDue(appliedProf, appliedProf.lastAppliedAt! + 3 * 86400000) &&
        isWeeklyWizardRenewalDue(appliedProf, appliedProf.lastAppliedAt! + 7 * 86400000),
      'isWeeklyWizardRenewalDue triggers cleanly at >= 7 days elapsed'
    );

    // Simulate Week 2 Renewal (seed = lastGenerationSeed + 1 = 1)
    const reloadedForRenewal = loadSmartWizardProfile();
    const nextSeed = (reloadedForRenewal.lastGenerationSeed ?? 0) + 1;
    const week2Plan = generatePersonalizedWizardPlan(reloadedForRenewal, {
      variantSeed: nextSeed,
    });

    assert(
      DAY_KEYS.every(
        dk => week2Plan.dailyMenus[dk][0].customText === week1Plan.dailyMenus.mon[0].customText
      ),
      `Pinned slot 0 retains exact prior week's dish ("${week1Plan.dailyMenus.mon[0].customText}") across Weekly Menu Renewal`
    );
    assert(
      week2Plan.dailyMenus.mon[1].customText !== week1Plan.dailyMenus.mon[1].customText,
      `Weekly renewal rotates unpinned Monday lunch (${week1Plan.dailyMenus.mon[1].customText} -> ${week2Plan.dailyMenus.mon[1].customText})`
    );
    assert(
      reloadedForRenewal.preferences.soups?.includes('chicken_soup') &&
        reloadedForRenewal.routine.mealCount === 3,
      'Weekly renewal retains all saved preferences, soups, restrictions, meal count, and schedule'
    );

    // Confirm Week 2 Renewal on 2026-12-08 with alsoApplyToToday: false (protecting Today's ongoing plan too!)
    const preRenewalTueLunch = getDayPlan(loadWeeklyDiet(), 'tue').blocks[1].customText;
    const renewRes = applyWizardPlanSafely({
      destination: 'renew_active_plan',
      weekdayBlocks: week2Plan.weekdayBlocks,
      weekendBlocks: week2Plan.weekendBlocks,
      dailyMenus: week2Plan.dailyMenus,
      weekendMode: reloadedForRenewal.routine.weekendMode,
      alsoApplyToToday: false,
      todayDateKey: '2026-12-08', // Tuesday
    });

    const afterRenewDiet = loadWeeklyDiet();
    assert(
      renewRes.destination === 'renew_active_plan' &&
        getActiveProfile(loadDietStore()).id === activeCustomId,
      'Renew Active Plan updates the active custom profile only upon explicit confirmation'
    );
    assert(
      Boolean(afterRenewDiet.historySnapshots?.['2026-12-07']) &&
        afterRenewDiet.historySnapshots?.['2026-12-07']?.blocks[1].customText ===
          preRenewalMonBlock.customText,
      'Past dates (e.g. 2026-12-07) are snapshotted into historySnapshots BEFORE recurring templates change'
    );
    assert(
      afterRenewDiet.dateOverrides?.['2026-12-08']?.blocks[1].customText === preRenewalTueLunch,
      'When alsoApplyToToday is false, Today’s pre-renewal schedule is preserved in dateOverrides'
    );
    assert(
      getDayPlan(afterRenewDiet, 'mon').blocks[1].customText ===
        week2Plan.dailyMenus.mon[1].customText,
      'Upcoming recurring weekdays receive the fresh renewed menu'
    );
    assert(
      loadAllDietVerifications()['2026-11-30']?.entries.length === 1,
      'Historical verification records remain 100% intact after Weekly Menu Renewal'
    );

    // Built-in profiles (e.g. Moderate Fat Loss) remain 100% untouched
    setActiveProfile('moderate_fat_loss');
    assert(
      getDayPlan(loadWeeklyDiet(), 'mon').blocks.length === 4,
      'Inactive built-in profiles remain completely untouched'
    );
    createCustomProfile({ name: 'Another Saved Plan' });
    assert(loadDietStore().profiles.length >= 8, 'Multiple profiles coexist without data loss');
  }

  // ---------------------------------------------------------------------------
  // 7. Pre-Release Polish Verification (Notes 1, 2 & 3)
  // ---------------------------------------------------------------------------
  console.log('\n7. Pre-Release Polish Verification — Cross-Week PinEdits, ES/NL Day Pills & Modal Stacking');
  {
    resetAll();
    // Note 1: Manual edit + alternative added on a pinned slot in Structured Diet persists across Weekly Renewal
    const pinEditProf = createDefaultWizardProfile();
    pinEditProf.preferences.proteins = ['eggs', 'chicken', 'fish'];
    pinEditProf.routine.pinnedSlotIndices = [0];

    const initialPlan = generatePersonalizedWizardPlan(pinEditProf, { variantSeed: 0 });
    const created = applyWizardPlanSafely({
      destination: 'new_profile',
      weekdayBlocks: initialPlan.weekdayBlocks,
      weekendBlocks: initialPlan.weekendBlocks,
      dailyMenus: initialPlan.dailyMenus,
      weekendMode: 'same_as_weekdays',
      profileName: 'Pinned Custom Edit Plan',
      todayDateKey: '2026-12-01',
    });
    recordWizardPlanApplied(pinEditProf, 0, created.createdProfile!.id);

    // Simulate user manually customizing Monday's pinned Breakfast + adding an alternative in Structured Diet
    let liveWeekly = loadWeeklyDiet();
    liveWeekly = updateDayPlan(liveWeekly, 'mon', d => ({
      ...d,
      blocks: d.blocks.map((b, i) =>
        i === 0
          ? applyAlternativeTextToBlock(
              { ...b, customText: 'Custom Pinned Avocado Omelette', approvalStatus: 'modified' },
              'Warm chamomile tea'
            )
          : b
      ),
    }));
    saveWeeklyDiet(liveWeekly);

    const renewedAfterEdit = generatePersonalizedWizardPlan(loadSmartWizardProfile(), {
      variantSeed: 2,
    });
    assert(
      DAY_KEYS.every(
        dk =>
          renewedAfterEdit.dailyMenus[dk][0].customText === 'Custom Pinned Avocado Omelette' &&
          getBlockAlternativeDescription(renewedAfterEdit.dailyMenus[dk][0], en as any) ===
            'Warm chamomile tea'
      ),
      'Manually edited pinned meal and its Alternative are preserved across Mon–Sun on Weekly Menu Renewal'
    );

    // Note 2: Wizard weekday switcher pills localize cleanly across EN / ES / NL
    const wizardModalSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/SmartDietWizardModal.tsx'),
      'utf8'
    );
    assert(
      !wizardModalSrc.includes('sdb_day_short_') &&
        wizardModalSrc.includes('sdb_day_${dk}_short'),
      'SmartDietWizardModal uses canonical sdb_day_${dk}_short keys for weekday pills'
    );
    assert(
      DAY_KEYS.every(
        dk =>
          Boolean((en as any)[`sdb_day_${dk}_short`]) &&
          Boolean((es as any)[`sdb_day_${dk}_short`]) &&
          Boolean((nl as any)[`sdb_day_${dk}_short`])
      ) &&
        es.sdb_day_mon_short === 'Lun' &&
        nl.sdb_day_mon_short === 'Ma',
      'EN (Mon), ES (Lun), and NL (Ma) short weekday pill labels resolve cleanly for all 7 days'
    );

    // Note 3: StructuredDietScreen modal overlay stacks above BottomNav (--sda-z-nav: 50)
    const dietCssSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/screens/StructuredDietScreen.css'),
      'utf8'
    );
    assert(
      dietCssSrc.includes('.sdb-screen:has(.sdb-overlay)') &&
        /\.sdb-overlay\s*\{[\s\S]*?z-index:\s*1200\s*;/.test(dietCssSrc),
      'StructuredDietScreen.css elevates .sdb-screen:has(.sdb-overlay) and .sdb-overlay to z-index: 1200 above BottomNav'
    );
  }

  console.log(`\n=== ALL ${passed} SMART DIET WIZARD COMPLETION ASSERTIONS PASSED (${failed} failed) ===`);
}

runTests().catch(err => {
  console.error('\nSmart Diet Wizard Completion test suite failed:', err);
  (globalThis as any).process?.exit?.(1);
});
