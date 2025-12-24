import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO สำหรับ Pagination Query Parameters
 * ใช้รับค่า page และ limit จาก query string
 */
export class PaginationQueryDto {
  /**
   * หมายเลขหน้า (เริ่มจาก 1)
   * @example 1
   * @default 1
   */
  @ApiProperty({
    description: 'หมายเลขหน้า (เริ่มจาก 1)',
    example: 1,
    default: 1,
    required: false,
  })
  page?: number;

  /**
   * จำนวนรายการต่อหน้า
   * @example 10
   * @default 10
   */
  @ApiProperty({
    description: 'จำนวนรายการต่อหน้า',
    example: 10,
    default: 10,
    required: false,
  })
  limit?: number;
}
