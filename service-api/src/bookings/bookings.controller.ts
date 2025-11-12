import { Controller, Post, Body, HttpCode, HttpStatus, Get } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { ReserveBookingDto } from './dto/reserve-booking.dto';

@Controller('api/bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}



  @Post('reserve')
  @HttpCode(HttpStatus.CREATED) 
  async reserve(@Body() dto: ReserveBookingDto) {

    return this.bookingsService.reserve(dto);
  }
}