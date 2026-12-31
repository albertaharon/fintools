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
   "id": "phoenix",
   "name": "הפניקס",
   "url": "https://www.fnx.co.il/calculators/year/",
   "tracks": {}
  },
  {
   "id": "harel",
   "name": "הראל",
   "url": "https://www.harel-group.co.il/long-term-savings/pension/information/annual-cost",
   "tracks": {}
  },
  {
   "id": "infinity",
   "name": "אינפיניטי",
   "url": "https://infinity.co.il/calculator/",
   "tracks": {}
  },
  {
   "id": "yelin",
   "name": "ילין לפידות",
   "url": "https://www.yl-invest.co.il/uploads/n/1769679829.5713.pdf",
   "tracks": {}
  },
  {
   "id": "other",
   "name": "גוף אחר",
   "url": "",
   "tracks": {}
  }
 ]
};
