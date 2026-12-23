# Todo App 4.0

Додаток на React Native (Expo) + Convex з налаштованими середовищами (`development`, `preview`, `production`), хмарними збірками EAS та OTA-оновленнями.

## Що зроблено
- Перевів конфіг на динамічний `app.config.ts` (різні назви, package/bundle id, схеми та іконки під кожне середовище).
- Налаштував `eas.json` з трьома профілями та каналами.
- Додав іконки з бейджами `DEV` і `PREVIEW` в `assets/images/icons/`.
- Додав змінні середовища в EAS Dashboard (`APP_ENV`, `EXPO_PUBLIC_CONVEX_URL`, `CONVEX_DEPLOYMENT`).
- Зібрав автономний Preview APK, протестував без Metro.
- Перевірив OTA-оновлення через `eas update`.
- Задеплоїв Convex у production (`npx convex deploy`).

## Preview збірка
- Посилання на збірку / APK: [вставити лінк з expo.dev/builds]

## Скріншоти
### Список збірок в Expo Dashboard
![builds](./screenshots/builds.png)

### Встановлений Preview додаток на телефоні
![preview-app](./screenshots/preview-app.png)
