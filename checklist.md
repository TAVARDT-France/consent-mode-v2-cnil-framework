# Checklist Technique RGPD & CNIL (France)

**Cadre Réglementaire :** RGPD (UE) 2016/679, Loi Informatique et Libertés (Art. 82) et Délibérations CNIL n° 2020-091 & 2020-092 (durée de conservation recommandée à 6 mois)  
**Maintenu par :** [TAVARDT France](https://ag.tavardt.com/fr/)

---

## Contrôles Techniques et Légaux Obligatoires

* **Refus aussi simple que l’acceptation (Délib. CNIL 2020-091) :** Proposer un bouton « Tout refuser » au même niveau que « Tout accepter » dès le premier écran.
* **Consentement préalable (Art. 82 Loi Informatique et Libertés) :** Maintenir `ad_storage`, `ad_user_data`, `ad_personalization` et `analytics_storage` à `denied` avant le chargement de GTM.
* **Durée de conservation de 6 mois (180 jours) :** Le runtime enregistre le choix (acceptation ou refus) avec un TTL par défaut de `180` jours conforme aux recommandations CNIL.
* **Blocage des traceurs tiers & retrait :** Différer les pixels tiers via `data-tavardt-consent` et permettre le retrait à tout moment (`tavardtResetConsent()`).

---

## Outils de Diagnostic en Ligne

Validez la gouvernance de vos balises avec la suite TAVARDT :

* [Consent Mode v2 & RGPD & CNIL Validator](https://tools.tavardt.com/fr/validateur-consent-mode-v2-rgpd/)
* [TAVARDT France Diagnostic Portal](https://tools.tavardt.com/fr/)

---

## Conseil Spécialisé

Pour un audit RGPD/CNIL et une gouvernance des balises en France, contactez **[TAVARDT France](https://ag.tavardt.com/fr/contact/)**.
