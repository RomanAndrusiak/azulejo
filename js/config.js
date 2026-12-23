// Хмарні акаунти (синхронізація між пристроями) — через безкоштовний Firebase.
// Поки поля порожні, акаунти працюють локально, у межах одного пристрою.
// Як увімкнути — див. README.md, розділ «Хмарні акаунти».
// Ці значення не є секретом: доступ до даних захищають правила Firestore (firestore.rules).
export const FIREBASE = {
  apiKey: '',
  projectId: '',
};
export const CLOUD = !!(FIREBASE.apiKey && FIREBASE.projectId);
