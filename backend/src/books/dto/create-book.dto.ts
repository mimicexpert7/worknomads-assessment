import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateBookDto {
  @ApiProperty() @IsString() title!: string;
  @ApiProperty() @IsString() author!: string;
  @ApiProperty() @IsString() @MaxLength(17) isbn!: string;
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;
  @ApiProperty({ required: false }) @IsOptional() @IsString() coverUrl?: string;
}
