CREATE TABLE "articles" (
	"id" serial PRIMARY KEY,
	"titre" varchar(255) NOT NULL,
	"auteur" varchar(255) NOT NULL,
	"contenu" text NOT NULL,
	"nombrePages" integer,
	"publie" boolean DEFAULT false NOT NULL,
	"dateAjout" timestamp DEFAULT now() NOT NULL
);
