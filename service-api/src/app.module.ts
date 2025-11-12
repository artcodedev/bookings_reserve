import { Module, OnModuleInit } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { BookingsModule } from './bookings/bookings.module';
import { SeedModule } from './seed/seed.module';
import { SeedService } from './seed/seed.service';

@Module({
  imports: [PrismaModule, BookingsModule, SeedModule],
  controllers: [AppController],
  providers: [AppService, SeedService],
})
export class AppModule implements OnModuleInit {

  constructor(private readonly seedService: SeedService) {}

  async onModuleInit() {

    if (process.env.NODE_ENV !== 'production') {
       await this.seedService.seed();
    }
  }
}
