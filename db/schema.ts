import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
  uuid,
} from 'drizzle-orm/pg-core'

// Exemple : une ligne par information du sujet (adapte les noms et les types)
export const articles = pgTable('articles', {
  id: serial().primaryKey(), // entier auto-incrémenté, clé primaire
  titre: varchar({ length: 255 }).notNull(), // texte court, obligatoire
  contenu: text().notNull(), // texte long (plusieurs lignes), obligatoire
  nombre: integer().notNull(), // nombre entier, facultatif (pas de .notNull())
  dateAjout: timestamp().notNull().defaultNow(), // date et heure, remplies automatiquement
})

// =============================================================================
// AIDE-MÉMOIRE DRIZZLE (PostgreSQL) : types et indications possibles
// Syntaxe d'une colonne :  nomDansLeCode: type(options).indication().indication()
// Chaque type utilisé doit être ajouté dans l'import en haut du fichier.
// =============================================================================
//
// ---- IDENTIFIANT (clé primaire, une par table) ----
// id: serial().primaryKey()                        entier auto-incrémenté 1, 2, 3... (le plus courant)
// id: integer().primaryKey().generatedAlwaysAsIdentity()   pareil, version SQL moderne (IDENTITY)
// id: uuid().primaryKey().defaultRandom()          identifiant aléatoire (3f2a9c...), impossible à deviner
// smallserial() / bigserial({ mode: 'number' })    auto-incrémenté plus petit / beaucoup plus grand
//
// ---- TEXTE ----
// varchar({ length: 255 })    texte court avec une longueur maximale (titre, nom, e-mail)
// char({ length: 2 })         texte de longueur fixe (code pays « BE »)
// text()                      texte long sans limite (résumé, contenu, description)
//
// ---- NOMBRES ----
// integer()                   nombre entier (quantité, nombre de pages, année)
// smallint()                  petit entier, de -32768 à 32767 (note sur 20, âge)
// bigint({ mode: 'number' })  très grand entier
// numeric({ precision: 10, scale: 2 })   décimal EXACT, 10 chiffres dont 2 après la virgule (prix) ;
//                             attention : arrive en JavaScript comme du texte ("12.50")
// real() / doublePrecision()  nombre à virgule approché (moyenne, coordonnées GPS)
//
// ---- OUI / NON ----
// boolean()                   true ou false (lu, publié, disponible)
//
// ---- DATES ET HEURES ----
// timestamp()                 date + heure ; arrive en JavaScript comme un objet Date
// timestamp({ withTimezone: true })   date + heure avec le fuseau horaire
// date()                      date seule (date de naissance) ; arrive comme du texte "2026-12-10"
// time()                      heure seule (14:30:00)
// interval()                  durée (« 2 hours »)
//
// ---- AUTRES ----
// json() / jsonb()            objet JSON (jsonb : stocké en binaire, plus rapide à interroger)
// text().array()              liste de textes (mots-clés) ; marche avec les autres types
// statutEnum()                une valeur parmi une liste fixe, liste déclarée AVANT la table :
//                             export const statutEnum = pgEnum('statut', ['a_lire', 'en_cours', 'lu'])
//
// ---- INDICATIONS (à enchaîner après le type, dans n'importe quel ordre) ----
// .notNull()                  obligatoire ; sans elle, la colonne peut rester vide (NULL)
// .primaryKey()               clé primaire : identifie chaque ligne, unique et obligatoire
// .unique()                   deux lignes ne peuvent pas avoir la même valeur (login, e-mail)
// .default(0)                 valeur utilisée si on n'en donne pas : .default(false), .default('a_lire')
// .defaultNow()               date et heure du moment de l'ajout (avec timestamp)
// .defaultRandom()            identifiant aléatoire (avec uuid)
// .$defaultFn(() => valeur)   valeur par défaut calculée en TypeScript au moment du db.insert()
// .$onUpdate(() => new Date())   valeur recalculée à chaque db.update() (ex. colonne modifieLe)
// .references(() => autreTable.id)   clé étrangère : la valeur doit exister dans autreTable
// .references(() => autreTable.id, { onDelete: 'cascade' })   supprimer la ligne de autreTable
//                             supprime aussi les lignes qui y renvoient
// .array()                    transforme la colonne en liste de ce type
//
// ---- NOM DIFFÉRENT DANS LA BASE ----
// dateAjout: timestamp('date_ajout')   dans le code : dateAjout ; dans PostgreSQL : date_ajout
//
// ---- RÈGLES SUR TOUTE LA TABLE (3e argument de pgTable, imports : unique, index, check, sql) ----
// export const livres = pgTable('livres', { ...colonnes... }, (t) => [
//   unique().on(t.titre, t.auteur),               le couple titre + auteur ne peut pas exister deux fois
//   index('idx_titre').on(t.titre),               recherche et tri plus rapides sur titre
//   check('prix_positif', sql`${t.prix} >= 0`),   la base refuse un prix négatif
// ])
//
// =============================================================================
// CHANGER LA TABLE PLUS TARD : 3 ÉTAPES, TOUJOURS DANS CET ORDRE
// =============================================================================
// Étape 1. Ouvre ce fichier (db/schema.ts) et modifie tes colonnes.
//   C'est le seul fichier où tu décris ta table.
//   Exemple : tu veux ajouter une colonne « prix ». Tu ajoutes une ligne :
//     prix: integer(),
//
// Étape 2. Dans le Terminal, tape :
//     cd ~/Technoweb-2026 && npm run db:generate
//   Cette commande écrit toute seule le code SQL qui modifie la base.
//   Tu n'as rien d'autre à faire.
//   S'il te pose une question, réponds rename (renommer).
//
// Étape 3. Mets à jour les fichiers qui affichent ou remplissent la table.
//   Exemple pour « prix » :
//   - dans le formulaire, ajoute un champ <input name="prix">
//   - dans la page, affiche article.prix
//   Pour savoir si tu as oublié un endroit, colle le bloc 5 :
//   il t'affiche une croix rouge avec le fichier à corriger.
//
// Ensuite, pour mettre en ligne :
//     git add -A && git commit -m "modif table" && git push
//   La VM se met à jour toute seule.

export const users = pgTable('users', {
  id: uuid().defaultRandom().primaryKey(),
  login: text().notNull().unique(),
  password: text().notNull(),
})
