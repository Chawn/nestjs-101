import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO (Data Transfer Object) สำหรับการสร้าง Task ใหม่
 * ใช้สำหรับ validate ข้อมูลที่ส่งมาจาก client
 */
export class CreateTaskDto {
  /**
   * ชื่อของ task
   * @example "เรียน NestJS"
   */
  @ApiProperty({
    description: 'ชื่อของ task',
    example: 'เรียน NestJS',
  })
  title: string;

  /**
   * รายละเอียดของ task (optional)
   * @example "อ่านเอกสาร NestJS และทำตัวอย่าง"
   */
  @ApiProperty({
    description: 'รายละเอียดของ task',
    example: 'อ่านเอกสาร NestJS และทำตัวอย่าง',
    required: false,
  })
  description?: string;

  /**
   * สถานะของ task
   * @example false
   */
  @ApiProperty({
    description: 'สถานะของ task',
    example: false,
    default: false,
    required: false,
  })
  completed?: boolean;
}
