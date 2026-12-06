# Diagrams (Mermaid source)

## Sequence diagram: language switching

```mermaid
sequenceDiagram
    actor V as Visitor
    participant P as HTML page
    participant I as js/i18n.js
    participant L as locales/xx.json
    V->>P: Click KK, RU or EN
    P->>I: setLang(code)
    I->>L: XMLHttpRequest GET locales/code.json
    L-->>I: translation dictionary
    I->>P: update html lang, title, meta description, texts, aria labels
    I->>I: save choice in localStorage
    I->>P: update lang parameter in URL and aria-pressed on buttons
    P-->>V: same page in the chosen language
```

## Component diagram

```mermaid
classDiagram
    class HtmlPage {
      +header and navigation
      +main content with data-i18n keys
      +footer
    }
    class I18nModule {
      +init()
      +setLang(lang)
      +applyTranslations(lang, dict)
      +detectLang()
    }
    class MainModule {
      +initMenu()
      +initFadeIn()
    }
    class LocaleFile {
      +85 keys per language
    }
    HtmlPage --> I18nModule : loads js/i18n.js
    HtmlPage --> MainModule : loads js/main.js
    MainModule --> I18nModule : calls init on DOMContentLoaded
    I18nModule --> LocaleFile : reads locales/code.json
```
