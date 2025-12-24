import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

/**
 * Bootstrap function - จุดเริ่มต้นของแอปพลิเคชัน
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /**
   * ตั้งค่า Swagger Documentation
   * Swagger จะสร้าง API documentation อัตโนมัติจากโค้ด
   * เข้าถึงได้ที่: http://localhost:3000/api
   */
  const config = new DocumentBuilder()
    .setTitle('NestJS 101 API') // ชื่อ API
    .setDescription('REST API สำหรับจัดการ Tasks และ Blogs') // คำอธิบาย
    .setVersion('1.0') // เวอร์ชัน
    .addTag('tasks', 'API สำหรับจัดการ Tasks') // Tag สำหรับ Tasks
    .addTag('blogs', 'API สำหรับจัดการ Blogs พร้อม Pagination') // Tag สำหรับ Blogs
    .build();

  // สร้าง Swagger document จาก config
  const document = SwaggerModule.createDocument(app, config);

  // ตั้งค่า Swagger UI ที่ path '/api'
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('🚀 Application is running on: http://localhost:3000');
  console.log('📚 Swagger documentation: http://localhost:3000/api');
}
bootstrap();
