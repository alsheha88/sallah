-- AlterTable
ALTER TABLE "CatalogItem" ADD COLUMN     "pinned" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "ListItem" ADD COLUMN     "needsRecheck" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Member" ADD COLUMN     "removedAt" TIMESTAMP(3);
