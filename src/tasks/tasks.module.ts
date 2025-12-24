import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';

/**
 * TasksModule - Module สำหรับจัดการ Tasks
 *
 * Module ใน NestJS ใช้สำหรับจัดกลุ่ม components ที่เกี่ยวข้องกัน
 * ทำให้โค้ดมีโครงสร้างที่ดีและง่ายต่อการจัดการ
 *
 * @Module decorator รับ object ที่มี:
 * - controllers: array ของ controllers ที่อยู่ใน module นี้
 * - providers: array ของ services/providers ที่อยู่ใน module นี้
 */
@Module({
  controllers: [TasksController], // ลงทะเบียน TasksController
  providers: [TasksService], // ลงทะเบียน TasksService
})
export class TasksModule {}
