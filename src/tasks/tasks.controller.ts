import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

/**
 * TasksController - ตัวจัดการ HTTP requests สำหรับ Tasks
 *
 * @Controller decorator กำหนด route prefix เป็น 'tasks'
 * ทุก endpoint ใน controller นี้จะเริ่มต้นด้วย /tasks
 *
 * ตัวอย่าง:
 * - GET /tasks
 * - POST /tasks
 * - GET /tasks/:id
 */
@ApiTags('tasks') // จัดกลุ่ม endpoints ใน Swagger UI
@Controller('tasks')
export class TasksController {
  /**
   * Constructor - inject TasksService เข้ามาใช้งาน
   * NestJS จะทำการ inject service ให้อัตโนมัติ (Dependency Injection)
   */
  constructor(private readonly tasksService: TasksService) {}

  /**
   * GET /tasks
   * ดึงรายการ tasks ทั้งหมด
   *
   * @Get decorator กำหนดว่า method นี้จะรับ HTTP GET request
   * @returns Task[] - array ของ tasks ทั้งหมด
   */
  @Get()
  @ApiOperation({ summary: 'ดึงรายการ tasks ทั้งหมด' })
  @ApiResponse({ status: 200, description: 'ดึงข้อมูลสำเร็จ' })
  findAll() {
    return this.tasksService.findAll();
  }

  /**
   * GET /tasks/:id
   * ดึง task ตาม ID
   *
   * @Param decorator ใช้ดึงค่าจาก URL parameter
   * ตัวอย่าง: GET /tasks/1 จะได้ id = '1'
   *
   * @param id - ID ของ task ที่ต้องการหา
   * @returns Task - task ที่ตรงกับ ID
   */
  @Get(':id')
  @ApiOperation({ summary: 'ดึง task ตาม ID' })
  @ApiResponse({ status: 200, description: 'ดึงข้อมูลสำเร็จ' })
  @ApiResponse({ status: 404, description: 'ไม่พบ task' })
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(id);
  }

  /**
   * POST /tasks
   * สร้าง task ใหม่
   *
   * @Post decorator กำหนดว่า method นี้จะรับ HTTP POST request
   * @Body decorator ใช้ดึงข้อมูลจาก request body
   *
   * ตัวอย่าง request body:
   * {
   *   "title": "เรียน NestJS",
   *   "description": "อ่านเอกสารและทำตัวอย่าง",
   *   "completed": false
   * }
   *
   * @param createTaskDto - ข้อมูลสำหรับสร้าง task
   * @returns Task - task ที่สร้างขึ้นใหม่
   */
  @Post()
  @ApiOperation({ summary: 'สร้าง task ใหม่' })
  @ApiResponse({ status: 201, description: 'สร้าง task สำเร็จ' })
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  /**
   * PATCH /tasks/:id
   * อัพเดท task ที่มีอยู่
   *
   * @Patch decorator กำหนดว่า method นี้จะรับ HTTP PATCH request
   * PATCH ใช้สำหรับอัพเดทบางส่วนของ resource
   *
   * ตัวอย่าง request body:
   * {
   *   "completed": true
   * }
   *
   * @param id - ID ของ task ที่ต้องการอัพเดท
   * @param updateTaskDto - ข้อมูลที่ต้องการอัพเดท
   * @returns Task - task ที่ถูกอัพเดทแล้ว
   */
  @Patch(':id')
  @ApiOperation({ summary: 'อัพเดท task' })
  @ApiResponse({ status: 200, description: 'อัพเดทสำเร็จ' })
  @ApiResponse({ status: 404, description: 'ไม่พบ task' })
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(id, updateTaskDto);
  }

  /**
   * DELETE /tasks/:id
   * ลบ task
   *
   * @Delete decorator กำหนดว่า method นี้จะรับ HTTP DELETE request
   * @HttpCode decorator กำหนด HTTP status code ที่จะ return (204 = No Content)
   *
   * @param id - ID ของ task ที่ต้องการลบ
   * @returns void - ไม่ return ข้อมูลอะไร (HTTP 204)
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'ลบ task' })
  @ApiResponse({ status: 204, description: 'ลบสำเร็จ' })
  @ApiResponse({ status: 404, description: 'ไม่พบ task' })
  remove(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }
}
