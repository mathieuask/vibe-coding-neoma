# 🎵 Vibe Coding Petition - NEOMA

Site de pétition pour proposer des cours de vibe coding gratuits à NEOMA Business School avec Martin Bonan.

## 🚀 Stack Technique

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (base de données)
- **Vercel** (hébergement)

## 📦 Installation

1. Cloner le repo
```bash
git clone <your-repo>
cd vibe-coding-petition
```

2. Installer les dépendances
```bash
npm install
```

3. Configurer Supabase

### Créer un projet Supabase

1. Va sur [supabase.com](https://supabase.com)
2. Crée un nouveau projet
3. Dans l'onglet "SQL Editor", exécute ce script :

```sql
-- Créer la table signatures
create table signatures (
  id uuid default gen_random_uuid() primary key,
  nom text not null,
  prenom text not null,
  email text not null unique,
  programme text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index sur email pour les recherches rapides
create index signatures_email_idx on signatures(email);

-- Enable Row Level Security
alter table signatures enable row level security;

-- Politique : tout le monde peut lire
create policy "Signatures are viewable by everyone"
  on signatures for select
  using (true);

-- Politique : tout le monde peut insérer
create policy "Anyone can insert signatures"
  on signatures for insert
  with check (true);
```

4. Récupère tes clés dans Settings > API :
   - `Project URL`
   - `anon/public` key

5. Crée un fichier `.env.local` à la racine :
```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 🔧 Développement Local

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000)

## 🌍 Déploiement sur Vercel

1. Push ton code sur GitHub
2. Va sur [vercel.com](https://vercel.com)
3. Import ton repo GitHub
4. Ajoute les variables d'environnement :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy !

## 📊 Voir les signatures

Dans Supabase, onglet "Table Editor" > `signatures`

Ou exporte en CSV pour l'envoyer à l'administration.

## 🎯 Utilisation

1. Les étudiants signent via le site
2. Les données sont stockées dans Supabase
3. Tu peux exporter la liste pour la présenter à Molka ABBES

## 📧 Contact

Mathieu Askamp - NEOMA Business School Reims
