/* נתוני הוצאות ישירות לפי מסלול, מהמחשבונים הרשמיים של הגופים.
   עדכון: ראו tools/annual_cost/README.md */
window.ANNUAL_COST_DATA = {
 "asOf": "2026-12-31",
 "note": "הוצאות ישירות = עמלת ניהול חיצוני + הוצאות ישירות אחרות, לפי המחשבון הרשמי של כל גוף",
 "products": {
  "gemel_invest": "קופת גמל להשקעה",
  "hishtalmut": "קרן השתלמות"
 },
 "providers": [
  {
   "id": "migdal",
   "name": "מגדל",
   "url": "https://www.migdal.co.il/macro/annualcost",
   "asOf": "2026-12-31",
   "tracks": {
    "gemel_invest": [
     {
      "name": "כללי",
      "direct": 0.32
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.19
     },
     {
      "name": "כספי (שקלי)",
      "direct": 0.04
     },
     {
      "name": "אג\"ח ממשלות",
      "direct": 0.08
     },
     {
      "name": "מניות",
      "direct": 0.26
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.15
     },
     {
      "name": "משולב סחיר",
      "direct": 0.13
     },
     {
      "name": "מניות סחיר",
      "direct": 0.08
     },
     {
      "name": "עוקב מדד S&P500",
      "direct": 0.06
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.27
     },
     {
      "name": "עוקב מדדים - גמיש",
      "direct": 0.26
     },
     {
      "name": "עוקב מדדי אג\"ח",
      "direct": 0.84
     },
     {
      "name": "הלכה",
      "direct": 0.16
     }
    ],
    "hishtalmut": [
     {
      "name": "כללי",
      "direct": 0.37
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.15
     },
     {
      "name": "כספי (שקלי)",
      "direct": 0.04
     },
     {
      "name": "אג\"ח ממשלות",
      "direct": 0.07
     },
     {
      "name": "מניות",
      "direct": 0.26
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.18
     },
     {
      "name": "משולב סחיר",
      "direct": 0.13
     },
     {
      "name": "מניות סחיר",
      "direct": 0.08
     },
     {
      "name": "עוקב מדדים - גמיש",
      "direct": 0.23
     },
     {
      "name": "עוקב מדד S&P500",
      "direct": 0.06
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.27
     },
     {
      "name": "עוקב מדדי אג\"ח",
      "direct": 0.66
     },
     {
      "name": "הלכה",
      "direct": 0.15
     }
    ]
   }
  },
  {
   "id": "clal",
   "name": "כלל",
   "url": "https://www.clalbit.co.il/annualcostsimulator/",
   "asOf": "2026-12-31",
   "tracks": {
    "gemel_invest": [
     {
      "name": "אג\"ח סחיר",
      "direct": 0.12
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.13
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.18
     },
     {
      "name": "הלכה",
      "direct": 0.18
     },
     {
      "name": "כללי",
      "direct": 0.34
     },
     {
      "name": "כספי (שקלי)",
      "direct": 0.11
     },
     {
      "name": "מניות",
      "direct": 0.26
     },
     {
      "name": "מניות סחיר",
      "direct": 0.12
     },
     {
      "name": "משולב סחיר",
      "direct": 0.12
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.09
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.37
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.21
     }
    ],
    "hishtalmut": [
     {
      "name": "אג\"ח סחיר",
      "direct": 0.13
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.19
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.25
     },
     {
      "name": "הלכה",
      "direct": 0.17
     },
     {
      "name": "כללי",
      "direct": 0.34
     },
     {
      "name": "כספי (שקלי)",
      "direct": 0.11
     },
     {
      "name": "מניות",
      "direct": 0.26
     },
     {
      "name": "מניות סחיר",
      "direct": 0.13
     },
     {
      "name": "משולב סחיר",
      "direct": 0.13
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.09
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.37
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.21
     }
    ]
   },
   "note": "בכלל אין מוצר בשם גמל להשקעה, ולכן כאן מוצגים מסלולי \"כלל גמל לעתיד\", שמטופלים כגמל להשקעה."
  },
  {
   "id": "phoenix",
   "name": "הפניקס",
   "url": "https://www.fnx.co.il/calculators/year/",
   "tracks": {
    "gemel_invest": [
     {
      "name": "כללי",
      "direct": 0.34
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.11
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.4
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.23
     },
     {
      "name": "מניות",
      "direct": 0.24
     },
     {
      "name": "כספי (שקלי)",
      "direct": 0.08
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.06
     },
     {
      "name": "שריעה",
      "direct": 0.71
     }
    ],
    "hishtalmut": [
     {
      "name": "כללי",
      "direct": 0.34
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.25
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.06
     },
     {
      "name": "מניות",
      "direct": 0.29
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.11
     }
    ]
   },
   "asOf": "2026-12-31",
   "partialList": true,
   "partialListNote": "רשימת המסלולים של הפניקס חלקית. למסלול שאינו ברשימה, בחרו \"הזנה ידנית\" והעתיקו את שיעור ההוצאות הישירות (עמלת ניהול חיצוני ועוד הוצאות אחרות) מהמחשבון הרשמי."
  },
  {
   "id": "harel",
   "name": "הראל",
   "url": "https://www.harel-group.co.il/long-term-savings/pension/information/annual-cost",
   "tracks": {
    "gemel_invest": [
     {
      "name": "כללי",
      "direct": 0.59
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.45
     },
     {
      "name": "מניות",
      "direct": 0.4
     },
     {
      "name": "הלכה",
      "direct": 0.18
     },
     {
      "name": "כספי (שקלי)",
      "direct": 0.06
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.1
     },
     {
      "name": "קיימות",
      "direct": 1.05
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.41
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.15
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.32
     },
     {
      "name": "עוקב מדדי אג\"ח",
      "direct": 0.79
     },
     {
      "name": "מניות סחיר",
      "direct": 0.17
     },
     {
      "name": "אג\"ח סחיר",
      "direct": 0.09
     },
     {
      "name": "משולב סחיר",
      "direct": 1.15
     },
     {
      "name": "סחיר אג\"ח עם מניות עד 25% מניות",
      "direct": 0.19
     },
     {
      "name": "עוקב מדדים אגח מניות עד 25% מניות",
      "direct": 0.22
     }
    ],
    "hishtalmut": [
     {
      "name": "כללי",
      "direct": 0.47
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.35
     },
     {
      "name": "מניות",
      "direct": 0.41
     },
     {
      "name": "משולב סחיר",
      "direct": 0.6
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.37
     },
     {
      "name": "כהלכה",
      "direct": 0.12
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.1
     },
     {
      "name": "כספי (שקלי)",
      "direct": 0.05
     },
     {
      "name": "קיימות",
      "direct": 1.05
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.32
     },
     {
      "name": "עוקב מדדי אג\"ח",
      "direct": 0.79
     },
     {
      "name": "עוקב מדדים אגח עם מניות 25% מניות",
      "direct": 0.22
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.41
     },
     {
      "name": "אג\"ח סחיר",
      "direct": 0.06
     },
     {
      "name": "מניות סחיר",
      "direct": 0.1
     },
     {
      "name": "סחיר אג\"ח עם מניות עד 25% מניות",
      "direct": 0.14
     }
    ]
   },
   "asOf": "2026-12-31"
  },
  {
   "id": "infinity",
   "name": "אינפיניטי",
   "url": "https://infinity.co.il/calculator/",
   "tracks": {
    "gemel_invest": [
     {
      "name": "כללי",
      "direct": 0.25
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.25
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.25
     },
     {
      "name": "מניות",
      "direct": 0.25
     },
     {
      "name": "הלכה",
      "direct": 0.35
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.35
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 1.5
     },
     {
      "name": "משולב סחיר",
      "direct": 1.0
     }
    ],
    "hishtalmut": [
     {
      "name": "כללי",
      "direct": 0.25
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.25
     },
     {
      "name": "אג\"ח ממשלות",
      "direct": 0.25
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.25
     },
     {
      "name": "משולב סחיר",
      "direct": 1.0
     },
     {
      "name": "מניות",
      "direct": 0.25
     },
     {
      "name": "מחקה מדד S&P 500",
      "direct": 0.35
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 1.5
     },
     {
      "name": "הלכה",
      "direct": 0.5
     }
    ]
   },
   "asOf": "2026-12-31"
  },
  {
   "id": "yelin",
   "name": "ילין לפידות",
   "url": "https://www.yl-invest.co.il/%D7%A7%D7%95%D7%A4%D7%AA-%D7%92%D7%9E%D7%9C-%D7%9C%D7%94%D7%A9%D7%A7%D7%A2%D7%94/",
   "tracks": {
    "gemel_invest": [
     {
      "name": "כללי",
      "direct": 0.07
     },
     {
      "name": "אג\"ח ממשלות",
      "direct": 0.02
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.08
     },
     {
      "name": "מניות",
      "direct": 0.07
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.08
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.05
     },
     {
      "name": "מניות סחיר",
      "direct": 0.02
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.2
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.14
     }
    ],
    "hishtalmut": [
     {
      "name": "כללי",
      "direct": 0.07
     },
     {
      "name": "אג\"ח ממשלות",
      "direct": 0.02
     },
     {
      "name": "אשראי ואג\"ח",
      "direct": 0.08
     },
     {
      "name": "מניות",
      "direct": 0.07
     },
     {
      "name": "אשראי ואג\"ח עם מניות (עד 25% מניות)",
      "direct": 0.08
     },
     {
      "name": "עוקב מדד S&P 500",
      "direct": 0.05
     },
     {
      "name": "מניות סחיר",
      "direct": 0.02
     },
     {
      "name": "עוקב מדדי מניות",
      "direct": 0.2
     },
     {
      "name": "עוקב מדדים גמיש",
      "direct": 0.14
     }
    ]
   },
   "asOf": "2026-06-22",
   "partial": true,
   "partialNote": "במדיניות ההשקעות של ילין לפידות מפורסמת רק מגבלת עמלת הניהול החיצוני של המסלול. הוצאות ישירות אחרות (עמלות קנייה ומכירה, דמי משמרת) לא מפורסמות שם, ולכן העלות בפועל גבוהה מהמוצג. אפשר להוסיף אותן בשדה ידנית."
  },
  {
   "id": "other",
   "name": "גוף אחר",
   "url": "",
   "tracks": {}
  }
 ]
};
