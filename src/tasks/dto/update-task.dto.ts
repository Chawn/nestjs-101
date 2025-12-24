import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

/**
 * DTO สำหรับการอัพเดท Task
 * ใช้ PartialType เพื่อทำให้ทุก field เป็น optional
 * หมายความว่าเราสามารถอัพเดทเฉพาะบาง field ได้ โดยไม่ต้องส่งทุก field มา
 */
export class UpdateTaskDto extends PartialType(CreateTaskDto) {}
