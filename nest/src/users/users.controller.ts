import {
  Body,
  Delete,
  Controller,
  Get,
  InternalServerErrorException,
  Inject,
  Logger,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import type { LoggerService } from '@nestjs/common';
import { AppService } from '../app.service';
import { Redirect } from '@nestjs/common';
import { LoggingInterceptor } from '../logging.interceptor';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UsersService } from '../users.service';

@UseInterceptors(LoggingInterceptor)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    // @Inject(WINSTON_MODULE_NEST_PROVIDER) private readonly logger: Logger,
    @Inject(Logger)
    private readonly logger: LoggerService,
  ) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    this.printLoggerService(createUserDto);
    return this.usersService.create(createUserDto);
  }

  private printLoggerService(dto: CreateUserDto) {
    try {
      throw new InternalServerErrorException('test');
    } catch (e) {
      if (e instanceof Error) {
        this.logger.error('error:' + JSON.stringify(dto), e.stack);
      } else {
        this.logger.error('error:' + JSON.stringify(dto));
      }
    }
    this.logger.warn('error:' + JSON.stringify(dto));
    this.logger.log('error:' + JSON.stringify(dto));
    this.logger.verbose('error:' + JSON.stringify(dto));
    this.logger.debug('error:' + JSON.stringify(dto));
  }
  
  //@UseInterceptors(LoggingInterceptor)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.usersService.findOne(+id);
  // }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Redirect('https://nestjs.com', 301)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Delete(':userId/memo/:memoId')
  deleteUserMemo(
    @Param('userId') userId: string,
    @Param('memoId') memoId: string,
  ) {
    return `userId: ${memoId}, memoId: ${userId}`;
  }
}
