-- CreateTable
CREATE TABLE "public"."minister_correspondence" (
    "id" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "senderType" VARCHAR(20) NOT NULL,
    "priority" VARCHAR(20) NOT NULL DEFAULT 'medium',
    "status" VARCHAR(20) NOT NULL DEFAULT 'pending',
    "category" VARCHAR(50) NOT NULL,
    "attachments" JSONB,
    "dueDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "minister_correspondence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."minister_decisions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "decisionType" VARCHAR(50) NOT NULL,
    "priority" VARCHAR(20) NOT NULL DEFAULT 'medium',
    "status" VARCHAR(20) NOT NULL DEFAULT 'draft',
    "decisionNumber" VARCHAR(50) NOT NULL,
    "approvedBy" TEXT,
    "approvedAt" TIMESTAMP(3),
    "implementationDate" TIMESTAMP(3),
    "budget" DOUBLE PRECISION,
    "relatedCorrespondenceId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "minister_decisions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."minister_meetings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "meetingType" VARCHAR(50) NOT NULL,
    "scheduledDate" TIMESTAMP(3) NOT NULL,
    "actualStartTime" TIMESTAMP(3),
    "actualEndTime" TIMESTAMP(3),
    "location" TEXT,
    "virtualLink" TEXT,
    "status" VARCHAR(20) NOT NULL DEFAULT 'scheduled',
    "agenda" JSONB,
    "attendees" JSONB,
    "minutes" TEXT,
    "followUpActions" JSONB,
    "relatedCorrespondenceId" TEXT,
    "relatedDecisionId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "minister_meetings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."digital_signatures" (
    "id" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "documentType" VARCHAR(50) NOT NULL,
    "signerId" TEXT NOT NULL,
    "signerRole" VARCHAR(50) NOT NULL,
    "signatureHash" VARCHAR(255) NOT NULL,
    "signatureMethod" VARCHAR(50) NOT NULL DEFAULT 'digital',
    "signedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "isValid" BOOLEAN NOT NULL DEFAULT true,
    "verificationData" JSONB,
    "relatedCorrespondenceId" TEXT,
    "relatedDecisionId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "digital_signatures_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."minister_reports" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" VARCHAR(50) NOT NULL,
    "category" VARCHAR(50) NOT NULL,
    "departmentId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "summary" TEXT,
    "metrics" JSONB,
    "recommendations" JSONB,
    "attachments" JSONB,
    "priority" VARCHAR(20) NOT NULL DEFAULT 'medium',
    "status" VARCHAR(20) NOT NULL DEFAULT 'draft',
    "submittedAt" TIMESTAMP(3),
    "reviewedAt" TIMESTAMP(3),
    "reviewedBy" TEXT,
    "relatedCorrespondenceId" TEXT,
    "relatedDecisionId" TEXT,
    "relatedMeetingId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "minister_reports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."external_api_integrations" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" TEXT NOT NULL,
    "baseUrl" VARCHAR(255) NOT NULL,
    "encrypted_api_key" TEXT NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'active',
    "lastSync" TIMESTAMP(3),
    "syncFrequency" VARCHAR(20) NOT NULL DEFAULT 'daily',
    "endpoints" JSONB NOT NULL,
    "authentication" JSONB NOT NULL,
    "rateLimit" INTEGER NOT NULL DEFAULT 1000,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "external_api_integrations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."api_logs" (
    "id" TEXT NOT NULL,
    "integrationId" TEXT NOT NULL,
    "endpoint" VARCHAR(255) NOT NULL,
    "method" VARCHAR(10) NOT NULL,
    "requestData" JSONB,
    "responseData" JSONB,
    "statusCode" INTEGER NOT NULL,
    "responseTime" INTEGER NOT NULL,
    "success" BOOLEAN NOT NULL,
    "errorMessage" TEXT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "api_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."archives" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" VARCHAR(50) NOT NULL,
    "archiveType" VARCHAR(20) NOT NULL DEFAULT 'digital',
    "relatedId" TEXT NOT NULL,
    "relatedType" VARCHAR(50) NOT NULL,
    "filePath" TEXT,
    "metadata" JSONB NOT NULL,
    "accessLevel" VARCHAR(20) NOT NULL DEFAULT 'restricted',
    "retentionPeriod" INTEGER NOT NULL,
    "archivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "archivedBy" TEXT NOT NULL,
    "tags" TEXT[],
    "relatedCorrespondenceId" TEXT,
    "relatedDecisionId" TEXT,
    "relatedReportId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "archives_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ai_assistant_logs" (
    "id" TEXT NOT NULL,
    "query" TEXT NOT NULL,
    "response" TEXT NOT NULL,
    "confidence" REAL NOT NULL,
    "context" JSONB,
    "suggestions" JSONB,
    "relatedData" JSONB,
    "processingTime" INTEGER NOT NULL,
    "modelUsed" VARCHAR(50) NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ai_assistant_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."predictive_alerts" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "type" VARCHAR(50) NOT NULL,
    "priority" VARCHAR(20) NOT NULL DEFAULT 'medium',
    "status" VARCHAR(20) NOT NULL DEFAULT 'active',
    "predictedDate" TIMESTAMP(3) NOT NULL,
    "confidence" REAL NOT NULL,
    "impact" VARCHAR(20) NOT NULL,
    "affectedArea" VARCHAR(100) NOT NULL,
    "recommendedAction" TEXT NOT NULL,
    "aiGenerated" BOOLEAN NOT NULL DEFAULT true,
    "relatedCorrespondenceId" TEXT,
    "aiAssistantId" TEXT,
    "acknowledgedAt" TIMESTAMP(3),
    "acknowledgedBy" TEXT,
    "resolvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "predictive_alerts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."performance_analytics" (
    "id" TEXT NOT NULL,
    "period" VARCHAR(20) NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "metrics" JSONB NOT NULL,
    "insights" JSONB NOT NULL,
    "recommendations" JSONB NOT NULL,
    "trends" JSONB NOT NULL,
    "benchmarks" JSONB NOT NULL,
    "generatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "aiGenerated" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "performance_analytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."minister_stats" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(100) NOT NULL,
    "value" VARCHAR(50) NOT NULL,
    "subtitle" VARCHAR(255),
    "icon" VARCHAR(50) NOT NULL DEFAULT 'Mail',
    "color" VARCHAR(30) NOT NULL DEFAULT 'text-blue-600',
    "trend" VARCHAR(20) NOT NULL DEFAULT '+0%',
    "trendValue" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "progress" INTEGER,
    "target" VARCHAR(50),
    "status" VARCHAR(20) NOT NULL DEFAULT 'info',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "minister_stats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."activities" (
    "id" TEXT NOT NULL,
    "type" VARCHAR(100) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "priority" VARCHAR(20) NOT NULL DEFAULT 'متوسط',
    "status" VARCHAR(20) NOT NULL DEFAULT 'pending',
    "assignee" VARCHAR(100),
    "category" VARCHAR(50),
    "attachments" INTEGER NOT NULL DEFAULT 0,
    "comments" INTEGER NOT NULL DEFAULT 0,
    "time" VARCHAR(50),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "relatedCorrespondenceId" TEXT,
    "relatedDecisionId" TEXT,
    "relatedMeetingId" TEXT,

    CONSTRAINT "activities_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "minister_decisions_decisionNumber_key" ON "public"."minister_decisions"("decisionNumber");

-- CreateIndex
CREATE UNIQUE INDEX "external_api_integrations_name_key" ON "public"."external_api_integrations"("name");

-- AddForeignKey
ALTER TABLE "public"."minister_decisions" ADD CONSTRAINT "minister_decisions_relatedCorrespondenceId_fkey" FOREIGN KEY ("relatedCorrespondenceId") REFERENCES "public"."minister_correspondence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."minister_meetings" ADD CONSTRAINT "minister_meetings_relatedCorrespondenceId_fkey" FOREIGN KEY ("relatedCorrespondenceId") REFERENCES "public"."minister_correspondence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."minister_meetings" ADD CONSTRAINT "minister_meetings_relatedDecisionId_fkey" FOREIGN KEY ("relatedDecisionId") REFERENCES "public"."minister_decisions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."digital_signatures" ADD CONSTRAINT "digital_signatures_relatedCorrespondenceId_fkey" FOREIGN KEY ("relatedCorrespondenceId") REFERENCES "public"."minister_correspondence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."digital_signatures" ADD CONSTRAINT "digital_signatures_relatedDecisionId_fkey" FOREIGN KEY ("relatedDecisionId") REFERENCES "public"."minister_decisions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."minister_reports" ADD CONSTRAINT "minister_reports_relatedCorrespondenceId_fkey" FOREIGN KEY ("relatedCorrespondenceId") REFERENCES "public"."minister_correspondence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."minister_reports" ADD CONSTRAINT "minister_reports_relatedDecisionId_fkey" FOREIGN KEY ("relatedDecisionId") REFERENCES "public"."minister_decisions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."minister_reports" ADD CONSTRAINT "minister_reports_relatedMeetingId_fkey" FOREIGN KEY ("relatedMeetingId") REFERENCES "public"."minister_meetings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."api_logs" ADD CONSTRAINT "api_logs_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "public"."external_api_integrations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."archives" ADD CONSTRAINT "archives_relatedCorrespondenceId_fkey" FOREIGN KEY ("relatedCorrespondenceId") REFERENCES "public"."minister_correspondence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."archives" ADD CONSTRAINT "archives_relatedDecisionId_fkey" FOREIGN KEY ("relatedDecisionId") REFERENCES "public"."minister_decisions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."archives" ADD CONSTRAINT "archives_relatedReportId_fkey" FOREIGN KEY ("relatedReportId") REFERENCES "public"."minister_reports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."predictive_alerts" ADD CONSTRAINT "predictive_alerts_relatedCorrespondenceId_fkey" FOREIGN KEY ("relatedCorrespondenceId") REFERENCES "public"."minister_correspondence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."predictive_alerts" ADD CONSTRAINT "predictive_alerts_aiAssistantId_fkey" FOREIGN KEY ("aiAssistantId") REFERENCES "public"."ai_assistant_logs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."activities" ADD CONSTRAINT "activities_relatedCorrespondenceId_fkey" FOREIGN KEY ("relatedCorrespondenceId") REFERENCES "public"."minister_correspondence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."activities" ADD CONSTRAINT "activities_relatedDecisionId_fkey" FOREIGN KEY ("relatedDecisionId") REFERENCES "public"."minister_decisions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."activities" ADD CONSTRAINT "activities_relatedMeetingId_fkey" FOREIGN KEY ("relatedMeetingId") REFERENCES "public"."minister_meetings"("id") ON DELETE SET NULL ON UPDATE CASCADE;
