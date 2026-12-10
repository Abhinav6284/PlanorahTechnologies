-- AlterTable
ALTER TABLE "user" ADD COLUMN     "deviceHash" TEXT,
ADD COLUMN     "deviceLinkedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "phone_alert" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "phoneOwnerId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "phone_alert_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "phone_alert_createdAt_idx" ON "phone_alert"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "user_deviceHash_key" ON "user"("deviceHash");

-- AddForeignKey
ALTER TABLE "phone_alert" ADD CONSTRAINT "phone_alert_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "phone_alert" ADD CONSTRAINT "phone_alert_phoneOwnerId_fkey" FOREIGN KEY ("phoneOwnerId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
