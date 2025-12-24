import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { BlogsModule } from './blogs/blogs.module';

/**
 * AppModule - Root Module ของแอปพลิเคชัน
 *
 * นี่คือ module หลักที่รวม modules อื่นๆ เข้าด้วยกัน
 * ทุก module ที่เราสร้างขึ้นต้องถูก import เข้ามาที่นี่
 */
@Module({
  imports: [TasksModule, BlogsModule], // import TasksModule และ BlogsModule
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
