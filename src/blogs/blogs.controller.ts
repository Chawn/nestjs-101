import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { BlogsService } from './blogs.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';

/**
 * BlogsController - ตัวจัดการ HTTP requests สำหรับ Blogs
 *
 * @Controller decorator กำหนด route prefix เป็น 'blogs'
 * ทุก endpoint ใน controller นี้จะเริ่มต้นด้วย /blogs
 *
 * ตัวอย่าง:
 * - GET /blogs
 * - POST /blogs
 * - GET /blogs/:id
 */
@ApiTags('blogs') // จัดกลุ่ม endpoints ใน Swagger UI
@Controller('blogs')
export class BlogsController {
  /**
   * Constructor - inject BlogsService เข้ามาใช้งาน
   * NestJS จะทำการ inject service ให้อัตโนมัติ (Dependency Injection)
   */
  constructor(private readonly blogsService: BlogsService) {}

  /**
   * GET /blogs?page=1&limit=10
   * ดึงรายการ blogs พร้อม pagination
   *
   * @Query decorator ใช้ดึงค่าจาก query string
   * ตัวอย่าง: GET /blogs?page=2&limit=5
   *
   * @param paginationQuery - pagination parameters (page, limit)
   * @returns PaginatedResponse - ข้อมูล blogs พร้อม pagination info
   */
  @Get()
  @ApiOperation({ summary: 'ดึงรายการ blogs พร้อม pagination' })
  @ApiResponse({ status: 200, description: 'ดึงข้อมูลสำเร็จ' })
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    const { page, limit } = paginationQuery;
    return this.blogsService.findAll(page, limit);
  }

  /**
   * GET /blogs/:id
   * ดึง blog ตาม ID
   *
   * @Param decorator ใช้ดึงค่าจาก URL parameter
   * ตัวอย่าง: GET /blogs/1 จะได้ id = '1'
   *
   * @param id - ID ของ blog ที่ต้องการหา
   * @returns Blog - blog ที่ตรงกับ ID
   */
  @Get(':id')
  @ApiOperation({ summary: 'ดึง blog ตาม ID' })
  @ApiResponse({ status: 200, description: 'ดึงข้อมูลสำเร็จ' })
  @ApiResponse({ status: 404, description: 'ไม่พบ blog' })
  findOne(@Param('id') id: string) {
    return this.blogsService.findOne(id);
  }

  /**
   * POST /blogs
   * สร้าง blog ใหม่
   *
   * @Post decorator กำหนดว่า method นี้จะรับ HTTP POST request
   * @Body decorator ใช้ดึงข้อมูลจาก request body
   *
   * ตัวอย่าง request body:
   * {
   *   "title": "เรียนรู้ NestJS",
   *   "content": "NestJS เป็น framework ที่ทรงพลัง...",
   *   "author": "John Doe",
   *   "tags": ["nestjs", "typescript"],
   *   "published": true
   * }
   *
   * @param createBlogDto - ข้อมูลสำหรับสร้าง blog
   * @returns Blog - blog ที่สร้างขึ้นใหม่
   */
  @Post()
  @ApiOperation({ summary: 'สร้าง blog ใหม่' })
  @ApiResponse({ status: 201, description: 'สร้าง blog สำเร็จ' })
  create(@Body() createBlogDto: CreateBlogDto) {
    return this.blogsService.create(createBlogDto);
  }

  /**
   * PATCH /blogs/:id
   * อัพเดท blog ที่มีอยู่
   *
   * @Patch decorator กำหนดว่า method นี้จะรับ HTTP PATCH request
   * PATCH ใช้สำหรับอัพเดทบางส่วนของ resource
   *
   * ตัวอย่าง request body:
   * {
   *   "published": true,
   *   "tags": ["nestjs", "backend", "api"]
   * }
   *
   * @param id - ID ของ blog ที่ต้องการอัพเดท
   * @param updateBlogDto - ข้อมูลที่ต้องการอัพเดท
   * @returns Blog - blog ที่ถูกอัพเดทแล้ว
   */
  @Patch(':id')
  @ApiOperation({ summary: 'อัพเดท blog' })
  @ApiResponse({ status: 200, description: 'อัพเดทสำเร็จ' })
  @ApiResponse({ status: 404, description: 'ไม่พบ blog' })
  update(@Param('id') id: string, @Body() updateBlogDto: UpdateBlogDto) {
    return this.blogsService.update(id, updateBlogDto);
  }

  /**
   * DELETE /blogs?ids=1,2,3
   * ลบ blogs หลายรายการพร้อมกัน
   *
   * @Delete decorator กำหนดว่า method นี้จะรับ HTTP DELETE request
   * @Query decorator ใช้รับ IDs จาก query string
   *
   * ตัวอย่าง: DELETE /blogs?ids=1,2,3
   * จะลบ blogs ที่มี ID 1, 2, และ 3
   *
   * @param ids - string ของ IDs คั่นด้วย comma (เช่น "1,2,3")
   * @returns object - จำนวนรายการที่ลบสำเร็จ
   */
  @Delete()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'ลบ blogs หลายรายการ' })
  @ApiQuery({
    name: 'ids',
    description: 'IDs ของ blogs ที่ต้องการลบ (คั่นด้วย comma)',
    example: '1,2,3',
  })
  @ApiResponse({ status: 200, description: 'ลบสำเร็จ' })
  @ApiResponse({ status: 404, description: 'ไม่พบ blog บาง ID' })
  remove(@Query('ids') ids: string) {
    // แปลง string "1,2,3" เป็น array ["1", "2", "3"]
    const idsArray = ids.split(',').map((id) => id.trim());
    return this.blogsService.remove(idsArray);
  }
}
