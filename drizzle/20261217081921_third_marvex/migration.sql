ALTER TABLE "articles" ADD COLUMN "auteur" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "articles" ADD COLUMN "nombre" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "articles" ADD COLUMN "publie" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "articles" ADD COLUMN "dateAjout" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "articles" DROP COLUMN "prix";