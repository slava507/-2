# Архив — сюда свален мусор из корня репозитория

Ничего отсюда НЕ грузится и НЕ участвует в сборке APK/Pages. Хранится только на случай,
если что-то понадобится сравнить с историей. **Не открывай эти файлы при правках приложения** —
весь живой код в `www/js/*.js` (грузятся через `www/boot.js` + `www/files.json`).

Содержимое:
- `old-root-files/index.html` — легаси-сборка 2025 года (373 КБ, весь JS внутри). Живой вход: `www/index.html`.
- `old-root-files/27-planer.js`, `43-cinema.js`, `36-cloud-old.js` — устаревшие копии файлов, которые уже есть (в более новых версиях) в `www/js/`.
- `old-root-files/shortcuts.xml`, `shortcut_strings.xml`, `res-extra/` — неиспользуемые Android-ресурсы (сборка берёт ресурсы только из `icons/`).
- `build.yml` — копия `.github/workflows/build.yml` (GitHub её игнорирует, лежит в корне только путём).
- `icons-duplicates/` — дубли иконок с цифрами в имени; рабочие иконки: `ic_launcher.png`, `ic_launcher_foreground.png`, `ic_launcher_round.png` и папка `icons/`.

Удалить всё это можно одной командой: `git rm -r archive && git commit`.
