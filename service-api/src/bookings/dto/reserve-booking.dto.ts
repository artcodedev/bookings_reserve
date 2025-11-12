import { IsInt, IsString, IsNotEmpty } from 'class-validator';

export class ReserveBookingDto {
  @IsInt()
  @IsNotEmpty()
  event_id: number; // Соответствует eventId в Prisma

  @IsString()
  @IsNotEmpty()
  user_id: string; // Соответствует userId в Prisma
}