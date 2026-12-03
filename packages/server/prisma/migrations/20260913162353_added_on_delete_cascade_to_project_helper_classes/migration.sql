-- DropForeignKey
ALTER TABLE "ProjectAward" DROP CONSTRAINT "ProjectAward_project_id_fkey";

-- DropForeignKey
ALTER TABLE "ProjectImages" DROP CONSTRAINT "ProjectImages_project_id_fkey";

-- AddForeignKey
ALTER TABLE "ProjectAward" ADD CONSTRAINT "ProjectAward_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectImages" ADD CONSTRAINT "ProjectImages_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
