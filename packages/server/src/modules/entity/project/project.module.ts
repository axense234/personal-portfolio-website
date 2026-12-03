// NestJS
import { Module } from '@nestjs/common';
// Services
import {
  CreateProjectService,
  DeleteProjectsService,
  GetProjectsService,
  InjectProjectsService,
  ProjectServices,
} from './services';
// Controllers
import { ProjectController } from './project.controller';

@Module({
  providers: [
    ProjectServices,
    GetProjectsService,
    CreateProjectService,
    InjectProjectsService,
    DeleteProjectsService,
  ],
  controllers: [ProjectController],
})
export class ProjectModule {}
