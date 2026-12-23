// Хмарні акаунти (синхронізація між пристроями) — через безкоштовний Firebase.
// Якщо поля порожні, акаунти працюють локально, у межах одного пристрою.
// Як увімкнути — див. README.md, розділ «Хмарні акаунти».
// Ці значення не є секретом: доступ до даних захищають правила Firestore (firestore.rules).
export const FIREBASE = {
  apiKey: 'AIzaSyD3zFk-LOqU8a26hYf9YSwmEUQ2hrLqyTc',
  projectId: 'azulejo-872fa',
};
export const CLOUD = !!(FIREBASE.apiKey && FIREBASE.projectId);
