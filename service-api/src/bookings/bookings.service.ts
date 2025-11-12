
import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ReserveBookingDto } from './dto/reserve-booking.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async reserve(dto: ReserveBookingDto) {
    const { event_id, user_id } = dto;

    const event = await this.prisma.event.findUnique({
      where: { id: event_id },
      include: { bookings: { select: { id: true } } },
    });

    console.log(event);

    if (!event) {
      throw new NotFoundException(`События нет такого: ${event_id}`);
    }

    if (event.bookings.length >= event.totalSeats) {
      throw new ConflictException(`Событие ${event_id} полностью забронировано.`);
    }

    try {
      await this.prisma.booking.create({
        data: {
          event: { connect: { id: event_id } },
          userId: user_id,
        },
      });

      return {
        success: true,
        message: `Событие добавлено для пользователя: ${user_id}`,
        eventId: event_id,
        userId: user_id,
      };

    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(
          `Событие ${event_id} уже было добавлено такому пользователю: ${user_id}`,
        );
      }
      throw error;
    }
  }
}