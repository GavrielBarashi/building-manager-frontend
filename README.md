# Building Manager – Skeleton לפי האפיון שלך

זהו פרויקט מוכן להורדה (Backend + Frontend) שנותן שלד מלא:

- מודול התחברות
- מודול דיירים ודירות
- מודול תשלומים וגבייה (מחזור אחד לדוגמה)
- מודול תקלות
- מודול הוצאות
- מודול הודעות
- מודול קבלות
- מסכי מנהל + מסכי דייר בסיסיים

הקוד משתמש בדטה־בייס בזיכרון בלבד (In-Memory) כדי שתוכל להריץ בלי התקנה של DB.
אח"כ אפשר להחליף ב-PostgreSQL / MySQL וכו'.

## איך מריצים

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

השרת יעלה על פורט 4000.

Endpoints עיקריים:
- `POST /auth/login`
- `GET /buildings`
- `GET /residents`
- `GET /payments/cycle/pc1`
- `POST /payments/report`
- `POST /payments/:id/approve`
- `POST /payments/manual`
- `GET /service-requests`
- `POST /service-requests`
- `GET /expenses`
- `POST /expenses`
- `GET /messages`
- `POST /messages`
- `GET /receipts`
- `GET /receipts/:id/download`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

הפרונט יעלה על פורט 3000 ויעבוד מול ה-Backend דרך proxy `/api`.

מסכים עיקריים שכבר קיימים:
- `/manager/login` – התחברות מנהל
- `/manager/dashboard` – דשבורד (סטטי כרגע)
- `/manager/residents` – רשימת דיירים ודירות מתוך ה-"DB" שבקוד
- `/manager/payments` – תשלומים וגבייה למחזור תשלום לדוגמה
- `/manager/service-requests` – רשימת תקלות
- `/manager/expenses` – הוצאות
- `/manager/messages` – הודעות ועד
- `/manager/receipts` – קבלות
- `/manager/settings` – הגדרות (שלד)

- `/resident/home` – מסך בית דייר (שלד)
- `/resident/payments` – תשלומים וקבלות (שלד)
- `/resident/service-requests` – תקלות (שלד)
- `/resident/messages` – הודעות (שלד)
- `/resident/profile` – פרופיל דייר (שלד)

מכאן אפשר להתחיל להעמיק לוגיקה, חיבורים לדטה-בייס אמיתי, PDF אמיתי, הרשאות ועוד – לפי האפיון.