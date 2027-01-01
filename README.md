<p align="center">
  <a href="https://ag.tavardt.com/fr/">
    <img src="https://ag.tavardt.com/assets/img/tavardt-banner.png" alt="TAVARDT" width="1024" />
  </a>
</p>

# Framework Consent Mode v2 & RGPD & CNIL (`@tavardt-fr/consent-mode-v2-framework`)

[![CI](https://github.com/TAVARDT-France/consent-mode-v2-cnil-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/TAVARDT-France/consent-mode-v2-cnil-framework/actions/workflows/ci.yml)
[![TAVARDT Validateur Web](https://img.shields.io/badge/TAVARDT-Validateur%20Web-1e00ff.svg)](https://tools.tavardt.com/fr/validateur-consent-mode-v2-rgpd/)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

RGPD (UE) 2016/679, Loi Informatique et Libertés (Art. 82) et Délibérations CNIL n° 2020-091 & 2020-092 (durée de conservation recommandée à 6 mois): runtime JavaScript sans dépendances + **Auditeur CLI via `npx`** + **GitHub Action**.

## Exigences Réglementaires Locales

" + "
".join(f"* {it}" for it in r['checklist_items']) + "

***

## 1. Auditez votre site en 5 secondes (CLI)

Sans cloner le dépôt ni installer de dépendances :

```bash
npx @tavardt-fr/consent-mode-v2-framework https://ag.tavardt.com/fr/
```

### Exemple réel de sortie terminal

```text
==============================================================
  TAVARDT: Auditeur Consent Mode v2 & RGPD & CNIL
==============================================================
  Cible:  https://ag.tavardt.com/fr/
  Score:   [####################] 100/100 (Note A+)
  Statut:  CONFORME (>= 80)
--------------------------------------------------------------
  [OK]    Déclaration consent default présente (+25 pts)
  [OK]    Ordre d'exécution avant GTM / gtag.js (+20 pts)
  [OK]    4 signaux obligatoires v2 à "denied" (+25 pts)
  [OK]    ads_data_redaction & url_passthrough actifs (+10 pts)
  [OK]    Aucun pixel tiers déclenché avant consentement (+15 pts)
  [OK]    Mention Confidentialité / RGPD & CNIL détectée (+5 pts)
--------------------------------------------------------------
  Validateur web: https://tools.tavardt.com/fr/validateur-consent-mode-v2-rgpd/
==============================================================
```

### Options CLI (prêt pour CI/CD et rapports)

* `--markdown`: génère un tableau prêt pour Pull Requests, Notion ou rapports clients.
* `--json`: sortie structurée pour automatisation et supervision.
* `--strict`: retourne le code `1` si le score est inférieur à `80`.

***

## 2. Automatisation GitHub Actions

Ajoutez à `.github/workflows/consent-audit.yml` :

```yaml
name: Consent Mode v2 Audit
on: [push, pull_request]

jobs:
  consent-audit:
    runs-on: ubuntu-latest
    steps:
      - uses: TAVARDT-France/consent-mode-v2-cnil-framework@v1
        with:
          target: https://ag.tavardt.com/fr/
          strict: 'true'
          format: 'markdown'
```

***

## 3. Intégration du Runtime dans `<head>`

Insérez `consent-mode-v2.js` strictement **avant** Google Tag Manager ou `gtag.js` :

```html
<script src="consent-mode-v2.js"></script>
```

### Blocage déclaratif des pixels tiers (`Meta`, `TikTok`, `Hotjar`, etc.)

Les pixels sans support natif Consent Mode doivent utiliser `type="text/plain"` et `data-tavardt-consent` :

```html
<script type="text/plain" data-tavardt-consent="marketing">
  fbq('init', 'VOTRE_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

### API navigateur / npm (persistance automatique et TypeScript)

```javascript
window.tavardtUpdateConsent({
  marketing: true,
  analytics: true,
  preferences: false
});

const current = window.tavardtGetConsent();
window.tavardtResetConsent();
```

Ou via npm / bundler (inclut `index.d.ts`) :

```bash
npm install @tavardt-fr/consent-mode-v2-framework
```

```ts
import TAVARDTConsent from '@tavardt-fr/consent-mode-v2-framework';

TAVARDTConsent.updateConsent({ marketing: true, analytics: true, preferences: false });
```

***

## 4. Tests Automatisés

```bash
npm test
```

***

## 5. Foire Aux Questions (FAQ Juridique & Technique en France)

### 1. Pourquoi la durée de conservation par défaut est-elle fixée à 180 jours (6 mois) ?

Conformément aux lignes directrices de la CNIL (Délibérations n° 2020-091 et n° 2020-092), la durée de conservation du choix de l’utilisateur (consentement comme refus) est recommandée à 6 mois (`DEFAULT_TTL_DAYS = 180`).

### 2. Le Consent Mode v2 dispense-t-il du bouton « Tout refuser » au premier niveau ?

Non. L’article 82 de la Loi Informatique et Libertés et la CNIL imposent qu’il soit aussi simple de refuser que d’accepter dès le premier écran. Ce runtime bloque techniquement les balises tant que le choix n’est pas exprimé.

### 3. Google Analytics bénéficie-t-il de l’exemption CNIL avec ce framework ?

Par défaut, Google Analytics ne remplit pas l’ensemble des critères stricts d’exemption CNIL (absence de recoupement inter-sites et transfert encadré) ; c’est pourquoi `analytics_storage` démarre strictement à `denied`.

### 4. Comment bloquer les pixels tiers (Meta, TikTok, Hotjar) avant le consentement ?

Déclarez ces scripts avec `type="text/plain" data-tavardt-consent="marketing"`. Ils ne seront injectés et exécutés qu’après `window.tavardtUpdateConsent({ marketing: true })`.

### 5. Comment auditer un site français avant la mise en production ?

Lancez `npx @tavardt-fr/consent-mode-v2-framework https://votre-site.fr --strict` ou activez la GitHub Action dans vos Pull Requests pour vérifier l’ordre GTM et l’absence de fuites de pixels.

***

## Liens Utiles

* **Validateur Web Gratuit (Navigateur):** https://tools.tavardt.com/fr/validateur-consent-mode-v2-rgpd/
* **Portail Entreprise:** https://ag.tavardt.com/fr/
* **Checklist Technique:** [checklist.md](checklist.md)
* **Contact Technique:** https://ag.tavardt.com/fr/contact/

***

## Licence

Distribué sous licence MIT. Voir [LICENSE](LICENSE).

© 2027 TAVARDT. Tous droits réservés.
