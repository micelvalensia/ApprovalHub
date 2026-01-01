-- CreateEnum
CREATE TYPE "ApproverType" AS ENUM ('ROLE', 'USER', 'DEPARTMENT');

-- CreateTable
CREATE TABLE "approvalflows" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "approvalflows_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "approvalflowsteps" (
    "id" SERIAL NOT NULL,
    "flowId" INTEGER NOT NULL,
    "stepOrder" INTEGER NOT NULL,
    "stepName" TEXT NOT NULL,
    "approverType" "ApproverType" NOT NULL,
    "approverId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "approvalflowsteps_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "approvalflows_name_key" ON "approvalflows"("name");

-- AddForeignKey
ALTER TABLE "approvalflowsteps" ADD CONSTRAINT "approvalflowsteps_flowId_fkey" FOREIGN KEY ("flowId") REFERENCES "approvalflows"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "approvalflowsteps" ADD CONSTRAINT "approvalflowsteps_approverId_fkey" FOREIGN KEY ("approverId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
