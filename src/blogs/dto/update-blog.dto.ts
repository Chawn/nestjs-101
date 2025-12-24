import { PartialType } from '@nestjs/mapped-types';
import { CreateBlogDto } from './create-blog.dto';

/**
 * DTO สำหรับการอัพเดท Blog
 * ใช้ PartialType เพื่อทำให้ทุก field เป็น optional
 * หมายความว่าเราสามารถอัพเดทเฉพาะบาง field ได้ โดยไม่ต้องส่งทุก field มา
 */
export class UpdateBlogDto extends PartialType(CreateBlogDto) {}
