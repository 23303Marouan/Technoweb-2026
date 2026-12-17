ALTER TABLE "articles" RENAME COLUMN "auteur" TO "prix";--> statement-breakpoint
ALTER TABLE "articles" DROP COLUMN "nombrePages";--> statement-breakpoint
ALTER TABLE "articles" DROP COLUMN "publie";--> statement-breakpoint
ALTER TABLE "articles" DROP COLUMN "dateAjout";--> statement-breakpoint
ALTER TABLE "articles" ALTER COLUMN "prix" SET DATA TYPE integer USING "prix"::integer;