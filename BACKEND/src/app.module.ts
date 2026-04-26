import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TasksModule } from './tasks/tasks.module';
import { ProjectsModule } from './projects/projects.module';
import { ClientsModule } from './clients/clients.module';
import { NotesModule } from './notes/notes.module';
import { CalendarModule } from './calendar/calendar.module';
import { ListsModule } from './lists/lists.module';
import { RemindersModule } from './reminders/reminders.module';
import { SettingsModule } from './settings/settings.module';
import { MailModule } from './mail/mail.module';
import { StorageModule } from './storage/storage.module';
import { StripeModule } from './stripe/stripe.module';
import { UploadsModule } from './uploads/uploads.module';
import { TeamModule } from './team/team.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    PrismaModule,
    AuthModule,
    UsersModule,
    TasksModule,
    ProjectsModule,
    ClientsModule,
    NotesModule,
    CalendarModule,
    ListsModule,
    RemindersModule,
    SettingsModule,
    MailModule,
    StorageModule,
    StripeModule,
    UploadsModule,
    TeamModule,
    NotificationsModule,
  ],
})
export class AppModule {}
