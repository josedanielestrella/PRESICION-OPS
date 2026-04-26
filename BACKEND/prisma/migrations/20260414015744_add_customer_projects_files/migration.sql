-- CreateEnum
CREATE TYPE "FileCategory" AS ENUM ('PROJECT', 'DOCUMENT', 'INVOICE', 'CONTRACT', 'TAX', 'RECEIPT', 'OTHER');

-- CreateEnum
CREATE TYPE "CustomerProjectStatus" AS ENUM ('SUBMITTED', 'IN_REVIEW', 'IN_PROGRESS', 'COMPLETED', 'ON_HOLD');

-- CreateTable
CREATE TABLE "customer_projects" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "status" "CustomerProjectStatus" NOT NULL DEFAULT 'SUBMITTED',
    "serviceType" TEXT,
    "notes" TEXT,
    "userId" TEXT NOT NULL,
    "adminNotes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "customer_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "customer_files" (
    "id" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" TEXT NOT NULL,
    "s3Key" TEXT NOT NULL,
    "category" "FileCategory" NOT NULL DEFAULT 'OTHER',
    "notes" TEXT,
    "userId" TEXT NOT NULL,
    "projectId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "customer_files_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "customer_projects_userId_idx" ON "customer_projects"("userId");

-- CreateIndex
CREATE INDEX "customer_projects_userId_status_idx" ON "customer_projects"("userId", "status");

-- CreateIndex
CREATE INDEX "customer_files_userId_idx" ON "customer_files"("userId");

-- CreateIndex
CREATE INDEX "customer_files_userId_category_idx" ON "customer_files"("userId", "category");

-- AddForeignKey
ALTER TABLE "customer_projects" ADD CONSTRAINT "customer_projects_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "customer_files" ADD CONSTRAINT "customer_files_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "customer_files" ADD CONSTRAINT "customer_files_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "customer_projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;
