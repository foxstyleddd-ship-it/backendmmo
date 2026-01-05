import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { CharactersService } from './characters.service';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';

@ApiTags('Characters')
@Controller('characters')
export class CharactersController {
  constructor(private readonly charactersService: CharactersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new character' })
  create(@Body() createCharacterDto: CreateCharacterDto) {
    return this.charactersService.create(createCharacterDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all characters or by user ID' })
  @ApiQuery({ name: 'userId', required: false })
  async findAll(@Query('userId') userId?: string) {
    if (userId) {
      return this.charactersService.findByUserId(userId);
    }
    return this.charactersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get character by ID' })
  findOne(@Param('id') id: string) {
    return this.charactersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update character' })
  update(@Param('id') id: string, @Body() updateCharacterDto: UpdateCharacterDto) {
    return this.charactersService.update(id, updateCharacterDto);
  }

  @Patch(':id/position')
  @ApiOperation({ summary: 'Update character position' })
  updatePosition(
    @Param('id') id: string,
    @Body() position: { x: number; y: number; z: number; map: string },
  ) {
    return this.charactersService.updatePosition(id, position);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete character' })
  remove(@Param('id') id: string) {
    return this.charactersService.remove(id);
  }
}
