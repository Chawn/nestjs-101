import { Module } from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { BlogsController } from './blogs.controller';

/**
 * BlogsModule - Module สำหรับจัดการ Blogs
 *
 * Module ใน NestJS ใช้สำหรับจัดกลุ่ม components ที่เกี่ยวข้องกัน
 * ทำให้โค้ดมีโครงสร้างที่ดีและง่ายต่อการจัดการ
 *
 * @Module decorator รับ object ที่มี:
 * - controllers: array ของ controllers ที่อยู่ใน module นี้
 * - providers: array ของ services/providers ที่อยู่ใน module นี้
 */
@Module({
  controllers: [BlogsController], // ลงทะเบียน BlogsController
  providers: [BlogsService], // ลงทะเบียน BlogsService
})
export class BlogsModule {}
