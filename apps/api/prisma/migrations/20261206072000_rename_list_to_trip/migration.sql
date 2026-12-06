-- Rename ShoppingList -> Trip and ListItem -> TripItem.
-- Hand-written renames so every row is kept (Prisma would otherwise drop and recreate the tables).

-- Enum
ALTER TYPE "ListStatus" RENAME TO "TripStatus";

-- ShoppingList -> Trip
ALTER TABLE "ShoppingList" RENAME TO "Trip";
ALTER TABLE "Trip" RENAME CONSTRAINT "ShoppingList_pkey" TO "Trip_pkey";
ALTER TABLE "Trip" RENAME CONSTRAINT "ShoppingList_createdById_fkey" TO "Trip_createdById_fkey";
ALTER TABLE "Trip" RENAME CONSTRAINT "ShoppingList_closedById_fkey" TO "Trip_closedById_fkey";
ALTER TABLE "Trip" RENAME CONSTRAINT "ShoppingList_householdId_fkey" TO "Trip_householdId_fkey";

-- ListItem -> TripItem, listId -> tripId
ALTER TABLE "ListItem" RENAME TO "TripItem";
ALTER TABLE "TripItem" RENAME COLUMN "listId" TO "tripId";
ALTER TABLE "TripItem" RENAME CONSTRAINT "ListItem_pkey" TO "TripItem_pkey";
ALTER TABLE "TripItem" RENAME CONSTRAINT "ListItem_addedById_fkey" TO "TripItem_addedById_fkey";
ALTER TABLE "TripItem" RENAME CONSTRAINT "ListItem_handledById_fkey" TO "TripItem_handledById_fkey";
ALTER TABLE "TripItem" RENAME CONSTRAINT "ListItem_catalogItemId_fkey" TO "TripItem_catalogItemId_fkey";
ALTER TABLE "TripItem" RENAME CONSTRAINT "ListItem_listId_fkey" TO "TripItem_tripId_fkey";
ALTER INDEX "ListItem_listId_catalogItemId_key" RENAME TO "TripItem_tripId_catalogItemId_key";
