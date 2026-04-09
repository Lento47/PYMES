import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { AutomationsService } from './automations.service';
import { CreateAutomationDto } from './dto/create-automation.dto';
import { UpdateAutomationDto } from './dto/update-automation.dto';
import { FilterAutomationsDto } from './dto/filter-automations.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('automations')
export class AutomationsController {
  constructor(private readonly automationsService: AutomationsService) {}

  @Get()
  @Roles('VIEWER', 'AGENT', 'ADMIN', 'OWNER')
  findAll(
    @CurrentUser() user: any,
    @Query() filters: FilterAutomationsDto,
  ) {
    return this.automationsService.findAll(user.workspaceId, filters);
  }

  @Post()
  @Roles('ADMIN', 'OWNER')
  create(
    @CurrentUser() user: any,
    @Body() dto: CreateAutomationDto,
  ) {
    return this.automationsService.create(user.workspaceId, user.id, dto);
  }

  @Get(':id')
  @Roles('VIEWER', 'AGENT', 'ADMIN', 'OWNER')
  findOne(
    @CurrentUser() user: any,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.automationsService.findOne(user.workspaceId, id);
  }

  @Patch(':id')
  @Roles('ADMIN', 'OWNER')
  update(
    @CurrentUser() user: any,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAutomationDto,
  ) {
    return this.automationsService.update(user.workspaceId, id, dto);
  }

  @Post(':id/toggle')
  @Roles('ADMIN', 'OWNER')
  toggle(
    @CurrentUser() user: any,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.automationsService.toggle(user.workspaceId, id);
  }

  @Get(':id/executions')
  @Roles('AGENT', 'ADMIN', 'OWNER')
  getExecutions(
    @CurrentUser() user: any,
    @Param('id', ParseUUIDPipe) id: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    return this.automationsService.getExecutions(
      user.workspaceId,
      id,
      page,
      limit,
    );
  }
}
