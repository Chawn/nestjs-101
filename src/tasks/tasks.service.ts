import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

/**
 * Interface สำหรับกำหนดโครงสร้างของ Task
 */
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
}

/**
 * TasksService - ตัวจัดการ Business Logic ของ Tasks
 * @Injectable decorator ทำให้ class นี้สามารถถูก inject เข้าไปใน class อื่นได้
 */
@Injectable()
export class TasksService {
  /**
   * เก็บข้อมูล tasks ใน memory (array)
   * ในการใช้งานจริงควรใช้ database แทน
   */
  private tasks: Task[] = [];
  private idCounter = 1; // ใช้สำหรับสร้าง ID ของ task

  /**
   * ดึงรายการ tasks ทั้งหมด
   * @returns Task[] - array ของ tasks ทั้งหมด
   */
  findAll(): Task[] {
    return this.tasks;
  }

  /**
   * ดึง task ตาม ID
   * @param id - ID ของ task ที่ต้องการหา
   * @returns Task - task ที่ตรงกับ ID
   * @throws NotFoundException - ถ้าไม่พบ task ที่มี ID นี้
   */
  findOne(id: string): Task {
    const task = this.tasks.find((task) => task.id === id);

    if (!task) {
      // ถ้าไม่เจอ task ให้ throw error
      throw new NotFoundException(`ไม่พบ Task ที่มี ID: ${id}`);
    }

    return task;
  }

  /**
   * สร้าง task ใหม่
   * @param createTaskDto - ข้อมูลสำหรับสร้าง task
   * @returns Task - task ที่สร้างขึ้นใหม่
   */
  create(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: String(this.idCounter++), // สร้าง ID ใหม่และเพิ่มค่า counter
      title: createTaskDto.title,
      description: createTaskDto.description,
      completed: createTaskDto.completed || false, // ถ้าไม่ระบุจะเป็น false
      createdAt: new Date(), // บันทึกเวลาที่สร้าง
    };

    this.tasks.push(newTask); // เพิ่ม task ใหม่เข้าไปใน array
    return newTask;
  }

  /**
   * อัพเดท task ที่มีอยู่
   * @param id - ID ของ task ที่ต้องการอัพเดท
   * @param updateTaskDto - ข้อมูลที่ต้องการอัพเดท
   * @returns Task - task ที่ถูกอัพเดทแล้ว
   * @throws NotFoundException - ถ้าไม่พบ task ที่มี ID นี้
   */
  update(id: string, updateTaskDto: UpdateTaskDto): Task {
    const task = this.findOne(id); // หา task ก่อน (จะ throw error ถ้าไม่เจอ)

    // อัพเดทเฉพาะ field ที่ส่งมา
    if (updateTaskDto.title !== undefined) {
      task.title = updateTaskDto.title;
    }
    if (updateTaskDto.description !== undefined) {
      task.description = updateTaskDto.description;
    }
    if (updateTaskDto.completed !== undefined) {
      task.completed = updateTaskDto.completed;
    }

    return task;
  }

  /**
   * ลบ task
   * @param id - ID ของ task ที่ต้องการลบ
   * @throws NotFoundException - ถ้าไม่พบ task ที่มี ID นี้
   */
  remove(id: string): void {
    const index = this.tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      // ถ้าไม่เจอ task ให้ throw error
      throw new NotFoundException(`ไม่พบ Task ที่มี ID: ${id}`);
    }

    this.tasks.splice(index, 1); // ลบ task ออกจาก array
  }
}
