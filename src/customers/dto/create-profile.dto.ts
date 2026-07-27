import { IsDateString, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateProfileDto {
  @IsNotEmpty()
  @IsString()
  fullName!: string;

  @IsNotEmpty()
  @IsString()
  phoneNumber!: string;

  @IsNotEmpty()
  @IsString()
  @Length(5, 30)
  nationalId!: string;

  @IsNotEmpty()
  @IsString()
  address!: string;

  @IsNotEmpty()
  @IsDateString()
  dateOfBirth!: string;
}