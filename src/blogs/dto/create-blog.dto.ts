import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO (Data Transfer Object) สำหรับการสร้าง Blog ใหม่
 * ใช้สำหรับ validate ข้อมูลที่ส่งมาจาก client
 */
export class CreateBlogDto {
  /**
   * หัวข้อของ blog (required)
   * @example "เรียนรู้ NestJS ฉบับสมบูรณ์"
   */
  @ApiProperty({
    description: 'หัวข้อของ blog',
    example: 'เรียนรู้ NestJS ฉบับสมบูรณ์',
  })
  title: string;

  /**
   * เนื้อหาของ blog (required)
   * @example "NestJS เป็น framework ที่ทรงพลังสำหรับสร้าง server-side applications..."
   */
  @ApiProperty({
    description: 'เนื้อหาของ blog',
    example:
      'NestJS เป็น framework ที่ทรงพลังสำหรับสร้าง server-side applications',
  })
  content: string;

  /**
   * ชื่อผู้เขียน (required)
   * @example "John Doe"
   */
  @ApiProperty({
    description: 'ชื่อผู้เขียน',
    example: 'John Doe',
  })
  author: string;

  /**
   * Tags สำหรับจัดหมวดหมู่ (optional)
   * @example ["nestjs", "typescript", "backend"]
   */
  @ApiProperty({
    description: 'Tags สำหรับจัดหมวดหมู่',
    example: ['nestjs', 'typescript', 'backend'],
    required: false,
    type: [String],
  })
  tags?: string[];

  /**
   * สถานะการเผยแพร่ (optional, default: false)
   * @example true
   */
  @ApiProperty({
    description: 'สถานะการเผยแพร่',
    example: true,
    default: false,
    required: false,
  })
  published?: boolean;
}
