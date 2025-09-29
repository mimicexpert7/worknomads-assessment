import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  Max,
  Min,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateFeedbackDto {
  @ApiProperty({ minimum: 1, maximum: 5 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number;

  @ApiProperty()
  @IsString()
  @MinLength(3)
  @MaxLength(500)
  comment!: string;
}
