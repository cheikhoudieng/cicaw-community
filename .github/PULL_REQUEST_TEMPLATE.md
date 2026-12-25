## Type de contribution
- [ ] Nouveau plugin (`plugins/<slug>/`)
- [ ] Mise à jour de plugin existant
- [ ] Nouveau template (`templates/<slug>/`)
- [ ] Mise à jour de template existant
- [ ] Documentation

## Checklist sécurité & qualité
- [ ] Aucun secret, token ni `site_key` codé en dur
- [ ] Aucun `eval`, `new Function` ou API interdite
- [ ] Entrée ajoutée / mise à jour dans `registry.json`
- [ ] `npm run validate` passe en local
