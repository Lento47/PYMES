import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { WorkspacesService } from './workspaces.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthUser } from '../auth/strategies/jwt.strategy';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { InviteUserDto } from './dto/invite-user.dto';
import { ChangeMemberRoleDto } from './dto/change-member-role.dto';

@Controller('workspaces')
@UseGuards(JwtAuthGuard, RolesGuard)
export class WorkspacesController {
  constructor(private readonly service: WorkspacesService) {}

  // ── Workspace ──────────────────────────────────────────────────────────────

  @Get('current')
  getCurrent(@CurrentUser('workspace_id') workspaceId: string) {
    return this.service.getCurrent(workspaceId);
  }

  @Patch('current')
  @Roles('ADMIN' as any)
  updateCurrent(
    @CurrentUser('workspace_id') workspaceId: string,
    @Body() dto: UpdateWorkspaceDto,
  ) {
    return this.service.updateCurrent(workspaceId, dto);
  }

  // ── Members ────────────────────────────────────────────────────────────────

  @Get('current/members')
  getMembers(@CurrentUser('workspace_id') workspaceId: string) {
    return this.service.getMembers(workspaceId);
  }

  @Post('current/members/invite')
  @Roles('ADMIN' as any)
  inviteUser(
    @CurrentUser() user: AuthUser,
    @Body() dto: InviteUserDto,
  ) {
    return this.service.inviteUser(user.workspace_id, user, dto);
  }

  @Patch('current/members/:userId/role')
  @Roles('ADMIN' as any)
  changeMemberRole(
    @CurrentUser() user: AuthUser,
    @Param('userId') targetUserId: string,
    @Body() dto: ChangeMemberRoleDto,
  ) {
    return this.service.changeMemberRole(user.workspace_id, user, targetUserId, dto);
  }

  @Delete('current/members/:userId')
  @Roles('ADMIN' as any)
  removeMember(
    @CurrentUser() user: AuthUser,
    @Param('userId') targetUserId: string,
  ) {
    return this.service.removeMember(user.workspace_id, user, targetUserId);
  }
}
