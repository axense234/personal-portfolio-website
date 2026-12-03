// Nest
import { Injectable } from '@nestjs/common';
// Services
import { PrismaService } from 'src/modules/db';
// Status Codes
import { StatusCodes } from 'http-status-codes';
// Types
import { DeleteProjectsResponse } from '@personal-portfolio-website/shared';

@Injectable()
export class DeleteProjectsService {
  constructor(private prisma: PrismaService) {}

  async deleteProjects(): Promise<DeleteProjectsResponse> {
    try {
      const deletedProjects = await this.prisma.project.deleteMany();

      if (deletedProjects.count == 0) {
        return {
          status: StatusCodes.NOT_FOUND,
          message: `No projects to delete.`,
        };
      }

      return {
        status: StatusCodes.OK,
        message: `Successfully deleted ${deletedProjects?.count} projects.`,
      };
    } catch (error: any) {
      throw error;
    }
  }
}
