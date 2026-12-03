# Outlook Booking Demo (Calendly)

Mini-site avec **navigation** (Accueil · Disponibilités · Contact) pour embarquer **Calendly** lié à un calendrier **Outlook personnel**, déployable sur **Dokploy**.

Compatible avec un compte type `*@outlook.fr` (Microsoft Bookings ne marche pas sur Outlook perso).

## Pages

- `/` — Accueil
- `/disponibilites.html` — calendrier / créneaux (iframe Calendly)
- `/contact.html` — contact

## Comportement

1. Le menu mène à la page Disponibilités
2. Calendly lit la dispo Outlook
3. Une réservation crée l’événement dans Outlook
4. Le visiteur ne voit pas le détail de votre agenda

## Prérequis

1. Compte [Calendly](https://calendly.com)
2. Calendrier **Outlook** connecté dans Calendly
3. Lien public d’un type d’événement (ex. `https://calendly.com/vous/30min`)

## Déploiement Dokploy

1. App depuis ce dépôt Git
2. Build : **Docker Compose** (ou Dockerfile)
3. Variable d’environnement :

```env
CALENDLY_URL=https://calendly.com/votre-nom/30min
```

4. Deploy → tester une réservation → vérifier Outlook

### Local

```bash
cp .env.example .env
# éditez CALENDLY_URL
docker compose up --build
```

Puis ouvrez [http://localhost:8080](http://localhost:8080).

## Partage SDR

- Plan gratuit Calendly : surtout solo
- Pour plusieurs SDR : plan Team Calendly, ou partage du calendrier Outlook en parallèle
