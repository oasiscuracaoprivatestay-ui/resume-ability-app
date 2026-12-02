/**
 * Super Diet-Ability — Compact Curated Meal Recipes (EN / ES / NL)
 *
 * Lightweight, zero-storage-bloat recipe lookup for suggested Smart Diet Wizard meals
 * and built-in Structured Diet sample meals:
 * - Zero calorie counts, zero macro prescriptions, zero separate recipe management complexity.
 * - Resolves localized household-measure ingredients, prep time, and 3 concise preparation steps.
 * - Never attaches mismatched recipes to fasting windows, plain beverages, or user-authored custom meals.
 */

import type { Language } from '../i18n/types';

export interface MealRecipeLocaleContent {
  ingredients: string[];
  steps: string[];
}

export interface CuratedRecipeDefinition {
  id: string;
  prepMinutes: number;
  locales: Record<Language, MealRecipeLocaleContent>;
}

export interface ResolvedMealRecipe {
  id: string;
  prepMinutes: number;
  ingredients: string[];
  steps: string[];
}

export interface MealRecipeTarget {
  type?: string;
  mealType?: string;
  name?: string;
  customText?: string;
  description?: string;
  items?: string[];
  foodCategories?: string[];
  foodSelections?: Partial<Record<string, string[]>>;
  libraryMealId?: string;
}

const CURATED_RECIPES: Record<string, CuratedRecipeDefinition> = {
  // ── BREAKFASTS & SMOOTHIES ──
  sdb_builtin_ex_greek_yogurt_bowl: {
    id: 'sdb_builtin_ex_greek_yogurt_bowl',
    prepMinutes: 5,
    locales: {
      en: {
        ingredients: [
          '1 cup plain Greek yogurt',
          '1/3 cup rolled oats',
          '1/2 cup fresh berries',
          '1 tbsp sliced or whole almonds',
        ],
        steps: [
          'Spoon the Greek yogurt into a bowl as a smooth base.',
          'Sprinkle the rolled oats and fresh berries evenly on top.',
          'Finish with almonds for crunch and serve chilled.',
        ],
      },
      es: {
        ingredients: [
          '1 taza de yogur griego natural',
          '1/3 taza de avena en hojuelas',
          '1/2 taza de frutos rojos frescos',
          '1 cda. de almendras fileteadas o enteras',
        ],
        steps: [
          'Sirve el yogur griego en un bol como base cremosa.',
          'Agrega la avena en hojuelas y los frutos rojos por encima.',
          'Termina con las almendras para dar textura crujiente y sirve frío.',
        ],
      },
      nl: {
        ingredients: [
          '200 g naturel Griekse yoghurt',
          '30 g havermout',
          '75 g verse bessen',
          '1 el amandelen',
        ],
        steps: [
          'Schep de Griekse yoghurt in een kom als romige basis.',
          'Verdeel de havermout en verse bessen gelijkmatig erover.',
          'Werk af met amandelen voor extra bite en serveer direct.',
        ],
      },
    },
  },

  sdb_builtin_ex_protein_smoothie: {
    id: 'sdb_builtin_ex_protein_smoothie',
    prepMinutes: 5,
    locales: {
      en: {
        ingredients: [
          '1 scoop whey or plant protein powder',
          '1 small ripe banana',
          '1/2 cup mixed berries (fresh or frozen)',
          '1 cup unsweetened almond milk or water',
        ],
        steps: [
          'Pour the almond milk or water into a blender first.',
          'Add the protein powder, sliced banana, and berries.',
          'Blend for 30–45 seconds until smooth and pour into a glass or shaker.',
        ],
      },
      es: {
        ingredients: [
          '1 medida de proteína de suero o vegetal',
          '1 plátano pequeño maduro',
          '1/2 taza de frutos rojos (frescos o congelados)',
          '1 taza de bebida de almendra sin azúcar o agua',
        ],
        steps: [
          'Vierte primero la bebida de almendra o el agua en la licuadora.',
          'Añade la proteína en polvo, el plátano en trozos y los frutos rojos.',
          'Licúa durante 30–45 segundos hasta obtener una mezcla suave.',
        ],
      },
      nl: {
        ingredients: [
          '1 schep wei- of plantaardig eiwitpoeder',
          '1 kleine rijpe banaan',
          '75 g gemengde bessen (vers of diepvries)',
          '250 ml ongezoete amandelmelk of water',
        ],
        steps: [
          'Schenk eerst de amandelmelk of het water in de blender.',
          'Voeg het eiwitpoeder, de banaan en de bessen toe.',
          'Mix 30–45 seconden glad en schenk in een glas of beker.',
        ],
      },
    },
  },

  wiz_meal_avocado_egg_toast: {
    id: 'wiz_meal_avocado_egg_toast',
    prepMinutes: 10,
    locales: {
      en: {
        ingredients: [
          '2 eggs',
          '1–2 slices whole-grain bread, toasted',
          '1/2 ripe avocado',
          '1/2 cup fresh berries, salt, black pepper & lemon squeeze',
        ],
        steps: [
          'Toast the whole-grain bread until crisp and mash the avocado on top with a pinch of salt and lemon.',
          'Cook the eggs to your liking (poached, scrambled, or sunny-side up) in a lightly oiled pan.',
          'Place the warm eggs over the avocado toast and serve with fresh berries on the side.',
        ],
      },
      es: {
        ingredients: [
          '2 huevos',
          '1–2 rebanadas de pan integral tostado',
          '1/2 aguacate maduro',
          '1/2 taza de frutos rojos, sal, pimienta y unas gotas de limón',
        ],
        steps: [
          'Tuesta el pan integral y unta el aguacate machacado con una pizca de sal y limón.',
          'Cocina los huevos a tu gusto (revueltos, pochados o a la plancha) en una sartén antiadherente.',
          'Coloca los huevos sobre las tostadas y acompaña con los frutos rojos frescos.',
        ],
      },
      nl: {
        ingredients: [
          '2 eieren',
          '1–2 sneetjes volkorenbrood, geroosterd',
          '1/2 rijpe avocado',
          'handje verse bessen, snufje zout, peper en citroensap',
        ],
        steps: [
          'Rooster het volkorenbrood en prak de avocado erop met een snufje zout en citroensap.',
          'Bak of pocheer de eieren naar wens in een koekenpan met weinig olie.',
          'Leg de warme eieren op de avocadotoast en serveer met verse bessen ernaast.',
        ],
      },
    },
  },

  wiz_meal_tofu_scramble: {
    id: 'wiz_meal_tofu_scramble',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '150 g firm tofu, crumbled or cubed',
          '1/2 cup cooked quinoa',
          '1 cup baby spinach & 1/2 cup broccoli florets',
          '1/4 sliced avocado, 1 tsp olive oil, turmeric & garlic powder',
        ],
        steps: [
          'Warm olive oil in a skillet over medium heat and sear the tofu with a pinch of turmeric, garlic, and salt for 5 minutes.',
          'Toss in broccoli florets with a splash of water for 3 minutes, then wilt the baby spinach.',
          'Serve over warm quinoa and top with sliced avocado.',
        ],
      },
      es: {
        ingredients: [
          '150 g de tofu firme desmenuzado o en dados',
          '1/2 taza de quinua cocida',
          '1 taza de espinaca tierna y 1/2 taza de brócoli',
          '1/4 de aguacate en láminas, 1 cdta. de aceite de oliva, cúrcuma y ajo',
        ],
        steps: [
          'Calienta el aceite de oliva en una sartén y dora el tofu con cúrcuma, ajo y sal durante 5 minutos.',
          'Añade el brócoli con un chorrito de agua por 3 minutos e incorpora la espinaca hasta que suavice.',
          'Sirve sobre la quinua tibia y decora con aguacate en láminas.',
        ],
      },
      nl: {
        ingredients: [
          '150 g stevige tofu, verkruimeld of in blokjes',
          '80 g gekookte quinoa',
          '1 hand bladspinazie & 75 g broccoliroosjes',
          '1/4 avocado in plakjes, 1 tl olijfolie, kurkuma & knoflookpoeder',
        ],
        steps: [
          'Verhit olijfolie in een pan en bak de tofu met kurkuma, knoflook en zout in 5 minuten goudbruin.',
          'Voeg de broccoli met een scheutje water 3 minuten toe en laat daarna de spinazie slinken.',
          'Schep op een kom warme quinoa en garneer met plakjes avocado.',
        ],
      },
    },
  },

  wiz_meal_overnight_oats: {
    id: 'wiz_meal_overnight_oats',
    prepMinutes: 5,
    locales: {
      en: {
        ingredients: [
          '1/2 cup rolled oats',
          '1 tbsp chia or flax seeds',
          '2/3 cup unsweetened plant or dairy milk',
          '1/2 cup fresh berries & pinch of cinnamon',
        ],
        steps: [
          'Stir rolled oats, seeds, cinnamon, and milk together in a jar or lidded container.',
          'Cover and refrigerate for at least 4 hours or overnight until thick and creamy.',
          'Top with fresh berries right before eating or packing to go.',
        ],
      },
      es: {
        ingredients: [
          '1/2 taza de avena en hojuelas',
          '1 cda. de semillas de chía o linaza',
          '2/3 taza de leche o bebida vegetal sin azúcar',
          '1/2 taza de frutos rojos frescos y una pizca de canela',
        ],
        steps: [
          'Mezcla la avena, las semillas, la canela y la leche en un frasco o recipiente con tapa.',
          'Tapa y refrigera al menos 4 horas o durante toda la noche hasta que espese.',
          'Añade los frutos rojos frescos justo antes de disfrutar o llevar contigo.',
        ],
      },
      nl: {
        ingredients: [
          '50 g havermout',
          '1 el chia- of lijnzaad',
          '160 ml ongezoete plantaardige melk of koemelk',
          '75 g verse bessen & snufje kaneel',
        ],
        steps: [
          'Roer de havermout, zaden, kaneel en melk door elkaar in een potje of bakje met deksel.',
          'Dek af en zet minstens 4 uur of een hele nacht in de koelkast.',
          'Verdeel de verse bessen er vlak voor het eten of meenemen overheen.',
        ],
      },
    },
  },

  sdb_builtin_ex_veggie_omelette: {
    id: 'sdb_builtin_ex_veggie_omelette',
    prepMinutes: 10,
    locales: {
      en: {
        ingredients: [
          '2–3 eggs, whisked with a pinch of salt & herbs',
          '1 cup baby spinach',
          '1/3 cup diced bell pepper',
          '1 tsp olive oil & crisp side greens',
        ],
        steps: [
          'Sauté diced bell pepper in olive oil over medium heat for 2 minutes, then add spinach until just wilted.',
          'Pour the whisked eggs evenly over the vegetables and cook gently until set.',
          'Fold the omelette in half and plate alongside crisp salad greens.',
        ],
      },
      es: {
        ingredients: [
          '2–3 huevos batidos con una pizca de sal y finas hierbas',
          '1 taza de espinaca tierna',
          '1/3 taza de pimiento picado',
          '1 cdta. de aceite de oliva y ensalada verde fresca',
        ],
        steps: [
          'Saltea el pimiento en aceite de oliva durante 2 minutos y agrega la espinaca hasta que suavice.',
          'Vierte los huevos batidos sobre las verduras y cocina a fuego medio-bajo hasta que cuaje.',
          'Dobla el omelette por la mitad y acompaña con hojas verdes frescas.',
        ],
      },
      nl: {
        ingredients: [
          '2–3 eieren, losgeklopt met zout en tuinkruiden',
          '1 hand bladspinazie',
          '1/3 paprika in blokjes',
          '1 tl olijfolie & frisse gemengde sla',
        ],
        steps: [
          'Bak de paprikablokjes 2 minuten in olijfolie en laat de spinazie kort meeslinken.',
          'Schenk de losgeklopte eieren over de groenten en laat rustig stollen op middelhoog vuur.',
          'Vouw de omelet dubbel en serveer met frisse bladsla ernaast.',
        ],
      },
    },
  },

  // ── LUNCHES, BOWLS & WRAPS ──
  wiz_meal_chefs_chicken_quinoa: {
    id: 'wiz_meal_chefs_chicken_quinoa',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '140 g chicken breast, seasoned with herbs',
          '1/2 cup cooked quinoa',
          '1.5 cups mixed salad greens & sliced cucumber',
          '1 tbsp extra-virgin olive oil & lemon juice',
        ],
        steps: [
          'Grill or pan-sear the seasoned chicken breast for 5–6 minutes per side until cooked through, then slice.',
          'Arrange mixed greens, cucumber, and fluffy quinoa in a wide bowl.',
          'Top with warm or chilled sliced chicken and drizzle with olive oil and lemon.',
        ],
      },
      es: {
        ingredients: [
          '140 g de pechuga de pollo sazonada con hierbas',
          '1/2 taza de quinua cocida',
          '1.5 tazas de hojas verdes mixtas y pepino en rodajas',
          '1 cda. de aceite de oliva virgen extra y jugo de limón',
        ],
        steps: [
          'Cocina la pechuga de pollo a la plancha 5–6 minutos por lado hasta dorar y córtala en tiras.',
          'Coloca las hojas verdes, el pepino y la quinua en un bol amplio.',
          'Añade el pollo encima y aliña con aceite de oliva y limón.',
        ],
      },
      nl: {
        ingredients: [
          '140 g kipfilet met kruiden',
          '80 g gekookte quinoa',
          '2 handen gemengde sla & plakjes komkommer',
          '1 el extra vierge olijfolie & citroensap',
        ],
        steps: [
          'Gril of bak de gekruide kipfilet in 5–6 minuten per kant gaar en snijd in reepjes.',
          'Verdeel de gemengde sla, komkommer en quinoa over een ruime kom.',
          'Leg de kip erop en besprenkel met olijfolie en fris citroensap.',
        ],
      },
    },
  },

  sdb_builtin_ex_tuna_wrap: {
    id: 'sdb_builtin_ex_tuna_wrap',
    prepMinutes: 7,
    locales: {
      en: {
        ingredients: [
          '1 can (120 g) tuna in water or olive oil, drained',
          '1 whole-grain tortilla wrap',
          'Handful of crisp lettuce & diced cucumber or celery',
          '1 tsp olive oil or light yogurt-mustard dressing & black pepper',
        ],
        steps: [
          'Flake the drained tuna in a bowl with black pepper, diced cucumber, and light dressing.',
          'Lay crisp lettuce leaves across the center of the whole-grain wrap and spoon the tuna mixture on top.',
          'Fold in the sides, roll tightly, and slice in half to serve or pack.',
        ],
      },
      es: {
        ingredients: [
          '1 lata (120 g) de atún al natural o en aceite de oliva, escurrido',
          '1 tortilla integral para wrap',
          'Un puñado de lechuga crujiente y pepino picado',
          '1 cdta. de aceite de oliva o aderezo ligero con limón y pimienta',
        ],
        steps: [
          'Mezcla el atún escurrido con el pepino picado, pimienta negra y el aderezo ligero.',
          'Coloca las hojas de lechuga en el centro de la tortilla integral y añade el atún encima.',
          'Dobla los bordes, enrolla con firmeza y corta por la mitad.',
        ],
      },
      nl: {
        ingredients: [
          '1 blikje (120 g) tonijn op water of olijfolie, uitgelekt',
          '1 volkoren tortillawrap',
          'handje knapperige sla & blokjes komkommer',
          '1 tl olijfolie of lichte citroendressing & zwarte peper',
        ],
        steps: [
          'Meng de uitgelekte tonijn in een kommetje met komkommer, peper en lichte dressing.',
          'Beleg het midden van de volkorenwrap met knapperige sla en schep de tonijn erop.',
          'Vouw de zijkanten naar binnen, rol stevig op en snijd doormidden.',
        ],
      },
    },
  },

  wiz_meal_turkey_rice_box: {
    id: 'wiz_meal_turkey_rice_box',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '140 g turkey breast slices or cutlets',
          '2/3 cup cooked brown rice',
          '1 cup broccoli florets',
          '1 tsp olive oil, garlic powder & herbs',
        ],
        steps: [
          'Sear the seasoned turkey breast in a lightly oiled skillet for 4–5 minutes per side.',
          'Steam the broccoli florets for 4 minutes until bright green and tender-crisp.',
          'Portion the brown rice, turkey, and broccoli together and drizzle with olive oil.',
        ],
      },
      es: {
        ingredients: [
          '140 g de pechuga de pavo en filetes o tiras',
          '2/3 taza de arroz integral cocido',
          '1 taza de arbolitos de brócoli',
          '1 cdta. de aceite de oliva, ajo en polvo y hierbas',
        ],
        steps: [
          'Dora la pechuga de pavo sazonada en una sartén durante 4–5 minutos por lado.',
          'Cuece al vapor el brócoli durante 4 minutos hasta que esté tierno y crujiente.',
          'Sirve junto al arroz integral y rocía con aceite de oliva.',
        ],
      },
      nl: {
        ingredients: [
          '140 g kalkoenfilet in plakjes of reepjes',
          '100 g gekookte zilvervliesrijst',
          '125 g broccoliroosjes',
          '1 tl olijfolie, knoflook & kruiden',
        ],
        steps: [
          'Bak de gekruide kalkoenfilet in 4–5 minuten per kant goudbruin en gaar.',
          'Stoom de broccoliroosjes in circa 4 minuten beetgaar.',
          'Schep de zilvervliesrijst, kalkoen en broccoli samen op en besprenkel met olijfolie.',
        ],
      },
    },
  },

  wiz_meal_chickpea_quinoa_bowl: {
    id: 'wiz_meal_chickpea_quinoa_bowl',
    prepMinutes: 10,
    locales: {
      en: {
        ingredients: [
          '2/3 cup cooked chickpeas or beans, rinsed',
          '1/2 cup cooked quinoa',
          '1 cup mixed greens & 1/2 diced cucumber',
          '1 tbsp olive oil, lemon juice & dried oregano',
        ],
        steps: [
          'Combine cooked quinoa and rinsed chickpeas in a bowl.',
          'Add crisp mixed greens and diced cucumber.',
          'Whisk olive oil, lemon juice, salt, and oregano, then toss gently before serving.',
        ],
      },
      es: {
        ingredients: [
          '2/3 taza de garbanzos o legumbres cocidas y escurridas',
          '1/2 taza de quinua cocida',
          '1 taza de hojas verdes y 1/2 pepino en cubos',
          '1 cda. de aceite de oliva, limón y orégano',
        ],
        steps: [
          'Coloca la quinua cocida y los garbanzos escurridos en un bol.',
          'Incorpora las hojas verdes frescas y el pepino en cubos.',
          'Aliña con aceite de oliva, jugo de limón, sal y orégano al gusto.',
        ],
      },
      nl: {
        ingredients: [
          '120 g gekookte kikkererwten of peulvruchten, afgespoeld',
          '80 g gekookte quinoa',
          '1 ruime hand gemengde sla & 1/2 komkommer in blokjes',
          '1 el olijfolie, citroensap & oregano',
        ],
        steps: [
          'Doe de gekookte quinoa en afgespoelde kikkererwten samen in een kom.',
          'Voeg de gemengde bladsla en komkommerblokjes toe.',
          'Breng op smaak met olijfolie, citroensap, oregano en een snufje zout.',
        ],
      },
    },
  },

  // ── SOUPS & BROTHS ──
  sdb_builtin_ex_broth_soup: {
    id: 'sdb_builtin_ex_broth_soup',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '2 cups low-sodium chicken or vegetable broth',
          '100 g cooked shredded chicken breast',
          '1 cup diced carrots, celery & zucchini',
          'Fresh parsley or thyme & black pepper',
        ],
        steps: [
          'Bring the broth to a gentle simmer in a saucepan and add the diced vegetables for 8 minutes.',
          'Stir in the shredded chicken breast and warm through for 3–4 minutes.',
          'Ladle into a warm bowl and finish with fresh herbs and black pepper.',
        ],
      },
      es: {
        ingredients: [
          '2 tazas de caldo suave de pollo o verduras',
          '100 g de pechuga de pollo cocida y deshebrada',
          '1 taza de zanahoria, apio y calabacín en cubitos',
          'Perejil o tomillo fresco y pimienta negra',
        ],
        steps: [
          'Calienta el caldo a fuego medio-bajo y cocina las verduras picadas durante 8 minutos.',
          'Incorpora el pollo deshebrado y calienta 3–4 minutos más.',
          'Sirve caliente con hierbas frescas y una pizca de pimienta negra.',
        ],
      },
      nl: {
        ingredients: [
          '450 ml milde kippen- of groentebouillon',
          '100 g gare kipfilet in reepjes',
          '150 g blokjes wortel, bleekselderij & courgette',
          'verse peterselie of tijm & zwarte peper',
        ],
        steps: [
          'Breng de bouillon zachtjes aan de kook en laat de groenten 8 minuten garen.',
          'Voeg de kipreepjes toe en verwarm nog 3–4 minuten mee.',
          'Schep in een diepe kom en werk af met verse kruiden en peper.',
        ],
      },
    },
  },

  wiz_meal_lentil_veg_soup: {
    id: 'wiz_meal_lentil_veg_soup',
    prepMinutes: 20,
    locales: {
      en: {
        ingredients: [
          '2/3 cup red or pre-cooked green lentils',
          '2 cups savory vegetable broth',
          '1 diced carrot & 1 cup baby spinach',
          '1 tsp olive oil, garlic, cumin & lemon wedge',
        ],
        steps: [
          'Sauté diced carrot and garlic in olive oil with a pinch of cumin for 3 minutes.',
          'Add lentils and vegetable broth; simmer gently for 12–15 minutes until tender.',
          'Stir in baby spinach until wilted and brighten with a squeeze of lemon.',
        ],
      },
      es: {
        ingredients: [
          '2/3 taza de lentejas rojas o lentejas cocidas',
          '2 tazas de caldo de verduras',
          '1 zanahoria en cubos y 1 taza de espinaca fresca',
          '1 cdta. de aceite de oliva, ajo, comino suave y limón',
        ],
        steps: [
          'Sofríe la zanahoria y el ajo en aceite de oliva con una pizca de comino durante 3 minutos.',
          'Agrega las lentejas y el caldo; cocina a fuego suave 12–15 minutos hasta que estén tiernas.',
          'Añade la espinaca al final y sirve con unas gotas de limón.',
        ],
      },
      nl: {
        ingredients: [
          '120 g rode linzen of voorgekookte linzen',
          '450 ml groentebouillon',
          '1 wortel in blokjes & 1 hand bladspinazie',
          '1 tl olijfolie, knoflook, snufje komijn & citroen',
        ],
        steps: [
          'Fruit de wortel en knoflook 3 minuten in olijfolie met een snufje komijn.',
          'Voeg de linzen en groentebouillon toe en laat 12–15 minuten zachtjes koken.',
          'Roer op het laatst de spinazie erdoor en fris op met een beetje citroensap.',
        ],
      },
    },
  },

  wiz_meal_garden_veg_soup: {
    id: 'wiz_meal_garden_veg_soup',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '2/3 cup white beans (cannellini), rinsed',
          '2 cups vegetable broth',
          '1 cup diced zucchini & carrots, plus a handful of greens',
          '1 tsp olive oil & Italian herbs (rosemary or thyme)',
        ],
        steps: [
          'Warm olive oil in a pot and lightly sauté carrots, zucchini, and herbs for 4 minutes.',
          'Pour in the vegetable broth and white beans; simmer gently for 8–10 minutes.',
          'Fold in leafy greens for the final minute and serve warm.',
        ],
      },
      es: {
        ingredients: [
          '2/3 taza de alubias blancas cocidas y escurridas',
          '2 tazas de caldo vegetal',
          '1 taza de calabacín y zanahoria en dados, más hojas verdes',
          '1 cdta. de aceite de oliva y hierbas aromáticas (tomillo o romero)',
        ],
        steps: [
          'Saltea la zanahoria y el calabacín con aceite de oliva y hierbas durante 4 minutos.',
          'Vierte el caldo vegetal y las alubias blancas; cocina a fuego suave 8–10 minutos.',
          'Incorpora las hojas verdes en el último minuto y sirve caliente.',
        ],
      },
      nl: {
        ingredients: [
          '120 g witte bonen, afgespoeld',
          '450 ml groentebouillon',
          '150 g courgette & wortel in blokjes + handje bladgroente',
          '1 tl olijfolie & gedroogde tuinkruiden (tijm of rozemarijn)',
        ],
        steps: [
          'Bak de wortel en courgette 4 minuten zachtjes aan in olijfolie met kruiden.',
          'Schenk de groentebouillon erbij, voeg de witte bonen toe en laat 8–10 minuten trekken.',
          'Roer in de laatste minuut de bladgroente erdoor en serveer warm.',
        ],
      },
    },
  },

  wiz_meal_tomato_bean_soup: {
    id: 'wiz_meal_tomato_bean_soup',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '1.5 cups crushed ripe tomatoes & 1 cup vegetable broth',
          '2/3 cup tender white beans, rinsed',
          '1 clove garlic & fresh or dried basil',
          '1 tsp extra-virgin olive oil & black pepper',
        ],
        steps: [
          'Warm olive oil and garlic gently in a saucepan for 1 minute until fragrant.',
          'Add crushed tomatoes, vegetable broth, and white beans; simmer for 10–12 minutes.',
          'Stir in basil and black pepper, then serve warm as a rich bowl.',
        ],
      },
      es: {
        ingredients: [
          '1.5 tazas de tomate natural triturado y 1 taza de caldo vegetal',
          '2/3 taza de alubias tiernas cocidas',
          '1 diente de ajo y hojas de albahaca',
          '1 cdta. de aceite de oliva virgen extra y pimienta negra',
        ],
        steps: [
          'Dora suavemente el ajo en aceite de oliva durante 1 minuto sin quemarlo.',
          'Añade el tomate triturado, el caldo vegetal y las alubias; cocina 10–12 minutos.',
          'Perfuma con albahaca y pimienta negra antes de servir.',
        ],
      },
      nl: {
        ingredients: [
          '300 g gepelde of gezeefde tomaten & 200 ml groentebouillon',
          '120 g zachte witte bonen, afgespoeld',
          '1 teentje knoflook & verse of gedroogde basilicum',
          '1 tl extra vierge olijfolie & zwarte peper',
        ],
        steps: [
          'Verwarm de olijfolie met fijngesneden knoflook 1 minuut op laag vuur.',
          'Voeg de tomaten, bouillon en witte bonen toe en laat 10–12 minuten zacht pruttelen.',
          'Breng op smaak met basilicum en zwarte peper en serveer warm.',
        ],
      },
    },
  },

  wiz_meal_chicken_noodle_soup: {
    id: 'wiz_meal_chicken_noodle_soup',
    prepMinutes: 18,
    locales: {
      en: {
        ingredients: [
          '2 cups chicken broth',
          '110 g cooked chicken breast, shredded or diced',
          '1/2 cup whole-grain noodles or small pasta',
          '1 diced carrot & 1 cup spinach or greens',
        ],
        steps: [
          'Bring the chicken broth and diced carrot to a gentle boil for 5 minutes.',
          'Add the noodles and simmer for 7–8 minutes until tender.',
          'Stir in the chicken and greens for the final 2 minutes until piping hot.',
        ],
      },
      es: {
        ingredients: [
          '2 tazas de caldo de pollo',
          '110 g de pechuga de pollo cocida en tiras o dados',
          '1/2 taza de fideos integrales o pasta pequeña',
          '1 zanahoria en cubos y 1 taza de espinaca tierna',
        ],
        steps: [
          'Hierve suavemente el caldo de pollo con la zanahoria picada durante 5 minutos.',
          'Agrega los fideos y cocina durante 7–8 minutos hasta que estén al dente.',
          'Incorpora el pollo y la espinaca los últimos 2 minutos antes de servir.',
        ],
      },
      nl: {
        ingredients: [
          '450 ml kippenbouillon',
          '110 g gare kipfilet in blokjes of reepjes',
          '45 g volkoren noedels of fijne soeppasta',
          '1 wortel in plakjes & 1 hand spinazie',
        ],
        steps: [
          'Breng de kippenbouillon met de wortel aan de kook en kook 5 minuten zachtjes.',
          'Voeg de noedels toe en kook in 7–8 minuten beetgaar.',
          'Verwarm de kip en spinazie de laatste 2 minuten mee en serveer direct.',
        ],
      },
    },
  },

  // ── SNACKS ──
  sdb_builtin_ex_apple_walnuts: {
    id: 'sdb_builtin_ex_apple_walnuts',
    prepMinutes: 3,
    locales: {
      en: {
        ingredients: [
          '1 crisp medium apple',
          'Small handful (20 g) raw walnuts',
          'Optional pinch of ground cinnamon',
        ],
        steps: [
          'Wash, core, and slice the apple into wedges.',
          'Dust lightly with cinnamon if desired and pair with raw walnuts.',
          'Enjoy fresh at home or pack in a small snack container.',
        ],
      },
      es: {
        ingredients: [
          '1 manzana mediana crujiente',
          'Un puñado pequeño (20 g) de nueces naturales',
          'Pizca opcional de canela molida',
        ],
        steps: [
          'Lava, descorazona y corta la manzana en gajos.',
          'Espolvorea una pizca de canela si lo deseas y acompaña con las nueces.',
          'Disfruta al momento o guárdalo en un recipiente práctico.',
        ],
      },
      nl: {
        ingredients: [
          '1 knapperige middelgrote appel',
          'klein handje (20 g) ongebrande walnoten',
          'optioneel snufje kaneel',
        ],
        steps: [
          'Was de appel, verwijder het klokhuis en snijd in partjes.',
          'Bestrooi naar wens met kaneel en serveer met de walnoten.',
          'Direct klaar om te eten of mee te nemen voor onderweg.',
        ],
      },
    },
  },

  wiz_meal_hummus_veggie_snack: {
    id: 'wiz_meal_hummus_veggie_snack',
    prepMinutes: 5,
    locales: {
      en: {
        ingredients: [
          '1/2 sliced apple & 1/2 cup fresh berries',
          '1/2 cucumber cut into crisp sticks',
          '1 tbsp pumpkin or sunflower seeds',
        ],
        steps: [
          'Wash and slice the apple and cucumber into easy bite-size pieces.',
          'Arrange alongside rinsed berries on a plate or snack box.',
          'Sprinkle seeds over top for light plant-based crunch.',
        ],
      },
      es: {
        ingredients: [
          '1/2 manzana en rodajas y 1/2 taza de frutos rojos',
          '1/2 pepino cortado en bastones crujientes',
          '1 cda. de semillas de calabaza o girasol',
        ],
        steps: [
          'Lava y corta la manzana y el pepino en bastones cómodos.',
          'Acompaña con los frutos rojos frescos en un plato o recipiente.',
          'Añade las semillas por encima para un toque crujiente.',
        ],
      },
      nl: {
        ingredients: [
          '1/2 appel in plakjes & handje verse bessen',
          '1/2 komkommer in knapperige reepjes',
          '1 el pompoen- of zonnebloempitten',
        ],
        steps: [
          'Was en snijd de appel en komkommer in handzame stukjes.',
          'Leg samen met de gewassen bessen op een bordje of in een snackdoosje.',
          'Strooi de pitten eroverheen voor een lichte bite.',
        ],
      },
    },
  },

  // ── DINNERS ──
  sdb_builtin_ex_salmon_veg: {
    id: 'sdb_builtin_ex_salmon_veg',
    prepMinutes: 20,
    locales: {
      en: {
        ingredients: [
          '150 g salmon fillet',
          '1/2 cup cooked brown rice or roasted sweet potato',
          '1.5 cups broccoli florets or mixed greens',
          '1 tsp olive oil, lemon wedge, salt & pepper',
        ],
        steps: [
          'Brush the salmon with olive oil, salt, and pepper; bake at 200°C (400°F) for 12–14 minutes or pan-sear 4 minutes per side.',
          'Steam the broccoli until tender-crisp and warm the brown rice.',
          'Plate together and finish the salmon with fresh lemon juice.',
        ],
      },
      es: {
        ingredients: [
          '150 g de filete de salmón',
          '1/2 taza de arroz integral cocido o batata asada',
          '1.5 tazas de brócoli o verduras verdes',
          '1 cdta. de aceite de oliva, limón, sal y pimienta',
        ],
        steps: [
          'Unta el salmón con aceite de oliva, sal y pimienta; hornéalo a 200°C por 12–14 minutos o dóralo 4 minutos por lado.',
          'Cuece el brócoli al vapor hasta que esté tierno y calienta el arroz integral.',
          'Sirve el plato completo con unas gotas de limón fresco.',
        ],
      },
      nl: {
        ingredients: [
          '150 g zalmfilet',
          '90 g gekookte zilvervliesrijst of geroosterde zoete aardappel',
          '150 g broccoliroosjes of groene groenten',
          '1 tl olijfolie, partje citroen, zout & peper',
        ],
        steps: [
          'Bestrijk de zalm met olijfolie, zout en peper; bak 12–14 minuten in de oven op 200°C of 4 minuten per kant in de pan.',
          'Stoom de broccoli beetgaar en verwarm de zilvervliesrijst.',
          'Serveer samen op een bord met een kneepje verse citroen.',
        ],
      },
    },
  },

  wiz_meal_white_fish_greens: {
    id: 'wiz_meal_white_fish_greens',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '160 g white fish fillet (cod, tilapia, or hake)',
          '1 cup asparagus spears & 1 sliced zucchini',
          '1 tsp olive oil, lemon zest, garlic & parsley',
        ],
        steps: [
          'Season the white fish with olive oil, garlic, salt, and lemon; bake or pan-cook for 8–10 minutes until flaky.',
          'Steam or lightly sauté the asparagus and zucchini for 5 minutes.',
          'Plate the flaky fish over the tender vegetables and garnish with herbs.',
        ],
      },
      es: {
        ingredients: [
          '160 g de filete de pescado blanco (merluza, bacalao o tilapia)',
          '1 taza de espárragos verdes y 1 calabacín en medias lunas',
          '1 cdta. de aceite de oliva, limón, ajo y perejil',
        ],
        steps: [
          'Sazona el pescado blanco con aceite, ajo y limón; cocínalo a la plancha o al horno 8–10 minutos.',
          'Saltea o cuece al vapor los espárragos y el calabacín durante 5 minutos.',
          'Sirve el pescado sobre las verduras tiernas con perejil fresco.',
        ],
      },
      nl: {
        ingredients: [
          '160 g witvisfilet (kabeljauw of koolvis)',
          '125 g groene asperges & 1/2 courgette in plakjes',
          '1 tl olijfolie, citroen, knoflook & peterselie',
        ],
        steps: [
          'Kruid de witvis met olijfolie, knoflook en citroen; bak of gaar in 8–10 minuten tot de vis mooi vlokt.',
          'Stoom of roerbak de asperges en courgette in 5 minuten beetgaar.',
          'Leg de vis bij de groenten en bestrooi met verse peterselie.',
        ],
      },
    },
  },

  wiz_meal_beef_sweet_potato: {
    id: 'wiz_meal_beef_sweet_potato',
    prepMinutes: 22,
    locales: {
      en: {
        ingredients: [
          '140 g lean beef sirloin or tenderloin strips',
          '1 medium sweet potato, cubed',
          '1 cup trimmed green beans',
          '1 tsp olive oil, rosemary, salt & black pepper',
        ],
        steps: [
          'Roast or microwave-steam the cubed sweet potato for 12–15 minutes until fork-tender.',
          'Sear the seasoned lean beef in a hot skillet for 3–4 minutes per side, then rest briefly.',
          'Steam or toss the green beans in the warm pan for 4 minutes and plate together.',
        ],
      },
      es: {
        ingredients: [
          '140 g de res magra (solomillo o lomo) en medallones o tiras',
          '1 batata / camote mediano en cubos',
          '1 taza de ejotes / judías verdes',
          '1 cdta. de aceite de oliva, romero, sal y pimienta',
        ],
        steps: [
          'Asa o cuece al vapor los cubos de batata durante 12–15 minutos hasta que estén suaves.',
          'Sella la carne magra sazonada en una sartén caliente 3–4 minutos por lado y deja reposar.',
          'Saltea o cuece al vapor las judías verdes 4 minutos y sirve todo junto.',
        ],
      },
      nl: {
        ingredients: [
          '140 g mager rundvlees (biefstukreepjes of tartaar)',
          '1 middelgrote zoete aardappel in blokjes',
          '125 g sperziebonen, gepunt',
          '1 tl olijfolie, rozemarijn, zout & peper',
        ],
        steps: [
          'Rooster of stoom de blokjes zoete aardappel in 12–15 minuten gaar.',
          'Bak het gekruide rundvlees op hoog vuur 3–4 minuten en laat kort rusten.',
          'Kook of roerbak de sperziebonen 4 minuten beetgaar en serveer samen.',
        ],
      },
    },
  },

  wiz_meal_tofu_veggie_stirfry: {
    id: 'wiz_meal_tofu_veggie_stirfry',
    prepMinutes: 15,
    locales: {
      en: {
        ingredients: [
          '150 g extra-firm tofu, cubed',
          '1/2 cup cooked quinoa',
          '1.5 cups broccoli florets & baby spinach',
          '1 tsp olive oil, splash of tamari/soy or lemon & ginger',
        ],
        steps: [
          'Pan-sear the tofu cubes in olive oil over medium-high heat for 6–7 minutes until golden on all sides.',
          'Add broccoli florets with 2 tbsp water and steam-toss for 4 minutes, then fold in spinach.',
          'Serve over fluffy quinoa with a light squeeze of lemon or tamari.',
        ],
      },
      es: {
        ingredients: [
          '150 g de tofu firme en dados',
          '1/2 taza de quinua cocida',
          '1.5 tazas de brócoli y espinaca fresca',
          '1 cdta. de aceite de oliva, toque de limón o salsa de soja baja en sal y jengibre',
        ],
        steps: [
          'Dora los dados de tofu en aceite de oliva a fuego medio-alto durante 6–7 minutos.',
          'Añade el brócoli con 2 cdas. de agua por 4 minutos e incorpora la espinaca al final.',
          'Sirve sobre la quinua esponjosa con unas gotas de limón.',
        ],
      },
      nl: {
        ingredients: [
          '150 g stevige tofu in blokjes',
          '80 g gekookte quinoa',
          '150 g broccoliroosjes & bladspinazie',
          '1 tl olijfolie, scheutje citroensap of lichte sojasaus & gember',
        ],
        steps: [
          'Bak de tofublokjes in 6–7 minuten rondom goudbruin in olijfolie.',
          'Voeg de broccoli met een scheutje water 4 minuten toe en roer de spinazie erdoor.',
          'Serveer op luchtige quinoa met citroensap of een drupje sojasaus.',
        ],
      },
    },
  },

  // ── ADDITIONAL BUILT-IN TEMPLATE MEALS ──
  builtin_eggs_oatmeal_berries: {
    id: 'builtin_eggs_oatmeal_berries',
    prepMinutes: 10,
    locales: {
      en: {
        ingredients: [
          '2 eggs',
          '1/2 cup rolled oats cooked in water or milk',
          '1/2 cup fresh berries & pinch of cinnamon',
        ],
        steps: [
          'Simmer the rolled oats with water or milk for 4–5 minutes until creamy.',
          'Scramble or boil the eggs alongside for steady morning protein.',
          'Top the warm oatmeal with berries and cinnamon and serve together.',
        ],
      },
      es: {
        ingredients: [
          '2 huevos',
          '1/2 taza de avena cocida con agua o leche',
          '1/2 taza de frutos rojos frescos y canela',
        ],
        steps: [
          'Cocina la avena con agua o leche durante 4–5 minutos hasta que esté cremosa.',
          'Prepara los huevos revueltos o cocidos aparte.',
          'Corona la avena con los frutos rojos y canela y sirve junto a los huevos.',
        ],
      },
      nl: {
        ingredients: [
          '2 eieren',
          '45 g havermout gekookt met water of melk',
          '75 g verse bessen & snufje kaneel',
        ],
        steps: [
          'Kook de havermout in 4–5 minuten zacht en romig met water of melk.',
          'Bak of kook ondertussen de eieren naar wens.',
          'Werk de havermout af met bessen en kaneel en serveer samen.',
        ],
      },
    },
  },

  builtin_chicken_rice_broccoli: {
    id: 'builtin_chicken_rice_broccoli',
    prepMinutes: 18,
    locales: {
      en: {
        ingredients: [
          '150 g chicken breast',
          '2/3 cup cooked rice',
          '1.5 cups broccoli florets & 1 tsp olive oil',
        ],
        steps: [
          'Season the chicken breast with herbs, salt, and pepper, then grill or pan-sear 5–6 minutes per side.',
          'Steam the broccoli florets for 4 minutes until crisp-tender.',
          'Serve with warm rice and a light drizzle of olive oil.',
        ],
      },
      es: {
        ingredients: [
          '150 g de pechuga de pollo',
          '2/3 taza de arroz cocido',
          '1.5 tazas de brócoli y 1 cdta. de aceite de oliva',
        ],
        steps: [
          'Sazona la pechuga de pollo con hierbas y cocínala a la plancha 5–6 minutos por lado.',
          'Cuece el brócoli al vapor durante 4 minutos.',
          'Acompaña con arroz caliente y un hilo de aceite de oliva.',
        ],
      },
      nl: {
        ingredients: [
          '150 g kipfilet',
          '100 g gekookte rijst',
          '150 g broccoliroosjes & 1 tl olijfolie',
        ],
        steps: [
          'Kruid de kipfilet en bak of gril deze in 5–6 minuten per kant gaar.',
          'Stoom de broccoli in 4 minuten beetgaar.',
          'Serveer met warme rijst en een drupje olijfolie.',
        ],
      },
    },
  },

  builtin_yogurt_almonds_snack: {
    id: 'builtin_yogurt_almonds_snack',
    prepMinutes: 3,
    locales: {
      en: {
        ingredients: [
          '3/4 cup plain Greek yogurt',
          '1–2 tbsp raw almonds or walnuts',
          'Optional handful of berries',
        ],
        steps: [
          'Portion the chilled Greek yogurt into a small bowl.',
          'Top with raw almonds or walnuts (and berries if included).',
          'Serve immediately as a balanced, no-cook snack.',
        ],
      },
      es: {
        ingredients: [
          '3/4 taza de yogur griego natural',
          '1–2 cdas. de almendras o nueces naturales',
          'Puñado opcional de frutos rojos',
        ],
        steps: [
          'Sirve el yogur griego frío en un tazón pequeño.',
          'Agrega las almendras o nueces por encima.',
          'Disfruta al instante como merienda práctica sin cocción.',
        ],
      },
      nl: {
        ingredients: [
          '150 g naturel Griekse yoghurt',
          '1–2 el ongebrande amandelen of walnoten',
          'optioneel handje bessen',
        ],
        steps: [
          'Schep de gekoelde Griekse yoghurt in een schaaltje.',
          'Strooi de amandelen of walnoten eroverheen.',
          'Direct klaar als voedzame tussendoormaaltijd.',
        ],
      },
    },
  },
};

// Map canonical / translated built-in titles to recipe IDs
const NORMALIZED_TITLE_TO_RECIPE_ID: Record<string, string> = {
  // EN keys & titles
  sdb_builtin_ex_greek_yogurt_bowl: 'sdb_builtin_ex_greek_yogurt_bowl',
  'greek yogurt bowl': 'sdb_builtin_ex_greek_yogurt_bowl',
  'bol de yogur griego': 'sdb_builtin_ex_greek_yogurt_bowl',
  'griekse yoghurtkom': 'sdb_builtin_ex_greek_yogurt_bowl',

  sdb_builtin_ex_protein_smoothie: 'sdb_builtin_ex_protein_smoothie',
  'protein smoothie': 'sdb_builtin_ex_protein_smoothie',
  'batido de proteína': 'sdb_builtin_ex_protein_smoothie',
  eiwitsmoothie: 'sdb_builtin_ex_protein_smoothie',

  wiz_meal_avocado_egg_toast: 'wiz_meal_avocado_egg_toast',
  'eggs & avocado whole-grain plate': 'wiz_meal_avocado_egg_toast',
  'plato integral de huevos y aguacate': 'wiz_meal_avocado_egg_toast',
  'volkoren bord met ei & avocado': 'wiz_meal_avocado_egg_toast',

  wiz_meal_tofu_scramble: 'wiz_meal_tofu_scramble',
  'savory tofu & spinach bowl': 'wiz_meal_tofu_scramble',
  'bol salado de tofu y espinaca': 'wiz_meal_tofu_scramble',
  'hartige tofu- & spinaziekom': 'wiz_meal_tofu_scramble',

  wiz_meal_overnight_oats: 'wiz_meal_overnight_oats',
  'berry & seed overnight oats': 'wiz_meal_overnight_oats',
  'avena nocturna con frutos rojos y semillas': 'wiz_meal_overnight_oats',
  'koude havermout met bessen & zaden': 'wiz_meal_overnight_oats',

  sdb_builtin_ex_veggie_omelette: 'sdb_builtin_ex_veggie_omelette',
  'spinach & herb veggie omelette': 'sdb_builtin_ex_veggie_omelette',
  'omelette de espinaca y finas hierbas': 'sdb_builtin_ex_veggie_omelette',
  'groente-omelet met spinazie & kruiden': 'sdb_builtin_ex_veggie_omelette',

  wiz_meal_chefs_chicken_quinoa: 'wiz_meal_chefs_chicken_quinoa',
  sdb_builtin_ex_chicken_quinoa: 'wiz_meal_chefs_chicken_quinoa',
  "chef's grilled chicken & quinoa bowl": 'wiz_meal_chefs_chicken_quinoa',
  'grilled chicken & quinoa salad': 'wiz_meal_chefs_chicken_quinoa',
  'bol del chef de pollo a la plancha y quinua': 'wiz_meal_chefs_chicken_quinoa',
  'gegrilde kip- & quinoakom van de chef': 'wiz_meal_chefs_chicken_quinoa',

  sdb_builtin_ex_tuna_wrap: 'sdb_builtin_ex_tuna_wrap',
  'tuna whole-grain wrap': 'sdb_builtin_ex_tuna_wrap',
  'wrap integral de atún': 'sdb_builtin_ex_tuna_wrap',
  'volkoren tonijnwrap': 'sdb_builtin_ex_tuna_wrap',

  wiz_meal_turkey_rice_box: 'wiz_meal_turkey_rice_box',
  'turkey, brown rice & broccoli box': 'wiz_meal_turkey_rice_box',
  'pavo, arroz integral y brócoli': 'wiz_meal_turkey_rice_box',
  'kalkoen, zilvervliesrijst & broccoli': 'wiz_meal_turkey_rice_box',

  wiz_meal_chickpea_quinoa_bowl: 'wiz_meal_chickpea_quinoa_bowl',
  'mediterranean quinoa & legume bowl': 'wiz_meal_chickpea_quinoa_bowl',
  'bol mediterráneo de quinua y legumbres': 'wiz_meal_chickpea_quinoa_bowl',
  'mediterrane quinoa- & peulvruchtenkom': 'wiz_meal_chickpea_quinoa_bowl',

  sdb_builtin_ex_broth_soup: 'sdb_builtin_ex_broth_soup',
  'warm vegetable & chicken broth': 'sdb_builtin_ex_broth_soup',
  'caldo tibio de verduras y pollo': 'sdb_builtin_ex_broth_soup',
  'warme groente- & kippenbouillon': 'sdb_builtin_ex_broth_soup',

  wiz_meal_lentil_veg_soup: 'wiz_meal_lentil_veg_soup',
  'hearty lentil & vegetable soup': 'wiz_meal_lentil_veg_soup',
  'sopa reconfortante de lentejas y verduras': 'wiz_meal_lentil_veg_soup',
  'stevige linzen- & groentesoep': 'wiz_meal_lentil_veg_soup',

  wiz_meal_garden_veg_soup: 'wiz_meal_garden_veg_soup',
  'garden vegetable & white bean soup': 'wiz_meal_garden_veg_soup',
  'sopa de verduras de la huerta y alubias blancas': 'wiz_meal_garden_veg_soup',
  'tuingroente- & wittebonensoep': 'wiz_meal_garden_veg_soup',

  wiz_meal_tomato_bean_soup: 'wiz_meal_tomato_bean_soup',
  'roasted tomato & herb bean soup': 'wiz_meal_tomato_bean_soup',
  'sopa de tomate asado, alubias y hierbas': 'wiz_meal_tomato_bean_soup',
  'geroosterde tomaten- & bonensoep met kruiden': 'wiz_meal_tomato_bean_soup',

  wiz_meal_chicken_noodle_soup: 'wiz_meal_chicken_noodle_soup',
  'classic chicken, noodle & greens soup': 'wiz_meal_chicken_noodle_soup',
  'sopa clásica de pollo, fideos y verduras': 'wiz_meal_chicken_noodle_soup',
  'klassieke kippennoedelsoep met groenten': 'wiz_meal_chicken_noodle_soup',

  sdb_builtin_ex_apple_walnuts: 'sdb_builtin_ex_apple_walnuts',
  'crisp apple & walnuts': 'sdb_builtin_ex_apple_walnuts',
  'manzana crujiente y nueces': 'sdb_builtin_ex_apple_walnuts',
  'knapperige appel & walnoten': 'sdb_builtin_ex_apple_walnuts',

  wiz_meal_hummus_veggie_snack: 'wiz_meal_hummus_veggie_snack',
  'fresh fruit & crisp veggie snack': 'wiz_meal_hummus_veggie_snack',
  'merienda fresca de fruta y vegetales': 'wiz_meal_hummus_veggie_snack',
  'frisse fruit- & groentesnack': 'wiz_meal_hummus_veggie_snack',

  sdb_builtin_ex_salmon_veg: 'sdb_builtin_ex_salmon_veg',
  'baked salmon & vegetables': 'sdb_builtin_ex_salmon_veg',
  'salmón al horno con verduras': 'sdb_builtin_ex_salmon_veg',
  'gebakken zalm & groenten': 'sdb_builtin_ex_salmon_veg',

  wiz_meal_white_fish_greens: 'wiz_meal_white_fish_greens',
  'baked white fish & steamed vegetables': 'wiz_meal_white_fish_greens',
  'pescado blanco al horno y verduras': 'wiz_meal_white_fish_greens',
  'gebakken witvis & gestoomde groenten': 'wiz_meal_white_fish_greens',

  wiz_meal_beef_sweet_potato: 'wiz_meal_beef_sweet_potato',
  'lean beef, sweet potato & green beans': 'wiz_meal_beef_sweet_potato',
  'res magra, batata y ejotes': 'wiz_meal_beef_sweet_potato',
  'mager rundvlees, zoete aardappel & sperziebonen': 'wiz_meal_beef_sweet_potato',

  wiz_meal_tofu_veggie_stirfry: 'wiz_meal_tofu_veggie_stirfry',
  'roasted tofu, quinoa & mixed greens': 'wiz_meal_tofu_veggie_stirfry',
  'tofu dorado, quinua y verduras mixtas': 'wiz_meal_tofu_veggie_stirfry',
  'geroosterde tofu, quinoa & groenten': 'wiz_meal_tofu_veggie_stirfry',
};

function toLocalizedRecipe(def: CuratedRecipeDefinition, lang: Language): ResolvedMealRecipe {
  const safeLang: Language = lang === 'es' || lang === 'nl' ? lang : 'en';
  const loc = def.locales[safeLang] || def.locales.en;
  return {
    id: def.id,
    prepMinutes: def.prepMinutes,
    ingredients: [...loc.ingredients],
    steps: [...loc.steps],
  };
}

/**
 * Resolves a compact, localized recipe for a suggested Wizard or built-in meal block/alternative.
 * Returns `null` for fasting windows, simple beverages, or user-created custom meals without a curated match.
 */
export function resolveMealRecipe(
  target?: MealRecipeTarget | null,
  lang: Language = 'en'
): ResolvedMealRecipe | null {
  if (!target) return null;

  const rawType = (target.type || target.mealType || '').trim().toLowerCase();
  if (rawType === 'kitchen_closed' || rawType === 'micro_fasting') {
    return null;
  }

  // 1. Direct lookup on raw customText / name i18n keys or canonical titles
  const candidates = [target.customText, target.name]
    .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
    .map(s => s.trim());

  for (const c of candidates) {
    if (CURATED_RECIPES[c]) {
      return toLocalizedRecipe(CURATED_RECIPES[c], lang);
    }
    const mappedId = NORMALIZED_TITLE_TO_RECIPE_ID[c.toLowerCase()];
    if (mappedId && CURATED_RECIPES[mappedId]) {
      return toLocalizedRecipe(CURATED_RECIPES[mappedId], lang);
    }
  }

  // Never guess or attach generic recipes onto user-created Personal Meal Library entries or custom typed meals
  if (target.libraryMealId || (target.customText && target.customText.trim().length > 0)) {
    return null;
  }

  // 2. Built-in Structure Goal sample meal matching (when customText is empty and sample `items` exist)
  const itemsLower = Array.isArray(target.items)
    ? target.items.map(x => String(x || '').trim().toLowerCase())
    : [];
  if (itemsLower.length < 2) return null;

  const has = (kw: string) => itemsLower.some(i => i.includes(kw));

  if (has('eggs') && has('oatmeal')) {
    return toLocalizedRecipe(CURATED_RECIPES.builtin_eggs_oatmeal_berries, lang);
  }
  if (has('oatmeal') && has('protein powder')) {
    return toLocalizedRecipe(CURATED_RECIPES.wiz_meal_overnight_oats, lang);
  }
  if (has('eggs') && has('avocado')) {
    return toLocalizedRecipe(CURATED_RECIPES.wiz_meal_avocado_egg_toast, lang);
  }
  if (has('eggs') && has('spinach')) {
    return toLocalizedRecipe(CURATED_RECIPES.sdb_builtin_ex_veggie_omelette, lang);
  }
  if (has('chicken') && (has('rice') || has('broccoli') || has('pasta'))) {
    return toLocalizedRecipe(CURATED_RECIPES.builtin_chicken_rice_broccoli, lang);
  }
  if (has('turkey') && has('quinoa')) {
    return toLocalizedRecipe(CURATED_RECIPES.wiz_meal_chefs_chicken_quinoa, lang);
  }
  if (has('salmon')) {
    return toLocalizedRecipe(CURATED_RECIPES.sdb_builtin_ex_salmon_veg, lang);
  }
  if (has('white fish')) {
    return toLocalizedRecipe(CURATED_RECIPES.wiz_meal_white_fish_greens, lang);
  }
  if (has('lean beef') || has('beef')) {
    return toLocalizedRecipe(CURATED_RECIPES.wiz_meal_beef_sweet_potato, lang);
  }
  if (has('greek yogurt')) {
    return toLocalizedRecipe(CURATED_RECIPES.builtin_yogurt_almonds_snack, lang);
  }
  if (has('apple') && (has('almonds') || has('walnuts'))) {
    return toLocalizedRecipe(CURATED_RECIPES.sdb_builtin_ex_apple_walnuts, lang);
  }
  if (has('chicken soup') || has('broth')) {
    return toLocalizedRecipe(CURATED_RECIPES.sdb_builtin_ex_broth_soup, lang);
  }

  return null;
}
