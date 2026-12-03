# Plateforme RDV (Calendly + Outlook)

Plateforme simple de prise de rendez-vous avec navigation :

- `/` Accueil
- `/disponibilites.html` Calendrier / disponibilités
- `/equipe.html` Équipe & SDR
- `/contact.html` Contact

## Variables Dokploy

```env
CALENDLY_URL=https://calendly.com/votre-compte/votre-event
SITE_NAME=Plateforme RDV
```

1. Créez / mettez à jour votre événement Calendly
2. Connectez Outlook
3. Copiez le lien → `CALENDLY_URL`
4. Redéployez

URL prod actuelle : https://rdv.hdorbite.com
