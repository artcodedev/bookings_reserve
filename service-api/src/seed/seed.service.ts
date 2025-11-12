import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  private fakeEvents = [
    { name: 'Конференция по NestJS и Bun', totalSeats: 50 },
    { name: 'Мастер-класс по Drizzle ORM', totalSeats: 20 },
    { name: 'Вебинар по Docker и Prisma', totalSeats: 100 },
  ];

  constructor(private readonly prisma: PrismaService) {}

  async seed() {
    this.logger.log('--- Начинаем проверку и наполнение БД начальными данными ---');
    
    const existingEventsCount = await this.prisma.event.count();

    if (existingEventsCount > 0) {
      this.logger.log(`Обнаружено ${existingEventsCount} существующих событий. Пропускаем наполнение.`);
      return;
    }

    const creationPromises = this.fakeEvents.map(event =>
      this.prisma.event.create({
        data: event,
      }),
    );

    await Promise.all(creationPromises);
    
    this.logger.log(`Успешно добавлено ${this.fakeEvents.length} фейковых событий в базу данных.`);
  }
}