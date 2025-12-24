import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { NotFoundException } from '@nestjs/common';

/**
 * Unit Tests สำหรับ TasksService
 * ทดสอบ business logic ทั้งหมดของ Tasks
 */
describe('TasksService', () => {
  let service: TasksService;

  // ก่อนแต่ละ test จะสร้าง service instance ใหม่
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TasksService],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  // ทดสอบว่า service ถูกสร้างสำเร็จ
  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  /**
   * ทดสอบ findAll()
   */
  describe('findAll', () => {
    it('ควร return array ว่างเปล่าเมื่อไม่มี tasks', () => {
      const result = service.findAll();
      expect(result).toEqual([]);
    });

    it('ควร return array ของ tasks ทั้งหมด', () => {
      // สร้าง tasks 2 รายการ
      service.create({ title: 'Task 1', description: 'Description 1' });
      service.create({ title: 'Task 2', description: 'Description 2' });

      const result = service.findAll();
      expect(result).toHaveLength(2);
      expect(result[0].title).toBe('Task 1');
      expect(result[1].title).toBe('Task 2');
    });
  });

  /**
   * ทดสอบ findOne()
   */
  describe('findOne', () => {
    it('ควร return task ที่ตรงกับ ID', () => {
      const created = service.create({ title: 'Test Task' });
      const result = service.findOne(created.id);

      expect(result).toBeDefined();
      expect(result.id).toBe(created.id);
      expect(result.title).toBe('Test Task');
    });

    it('ควร throw NotFoundException ถ้าไม่พบ task', () => {
      expect(() => service.findOne('999')).toThrow(NotFoundException);
      expect(() => service.findOne('999')).toThrow('ไม่พบ Task ที่มี ID: 999');
    });
  });

  /**
   * ทดสอบ create()
   */
  describe('create', () => {
    it('ควรสร้าง task ใหม่พร้อม ID และ createdAt', () => {
      const dto = {
        title: 'New Task',
        description: 'Task description',
        completed: false,
      };

      const result = service.create(dto);

      expect(result).toBeDefined();
      expect(result.id).toBeDefined();
      expect(result.title).toBe(dto.title);
      expect(result.description).toBe(dto.description);
      expect(result.completed).toBe(false);
      expect(result.createdAt).toBeInstanceOf(Date);
    });

    it('ควรตั้ง default value completed = false ถ้าไม่ระบุ', () => {
      const dto = { title: 'Task without completed' };
      const result = service.create(dto);

      expect(result.completed).toBe(false);
    });

    it('ควรสร้าง ID ที่ unique สำหรับแต่ละ task', () => {
      const task1 = service.create({ title: 'Task 1' });
      const task2 = service.create({ title: 'Task 2' });

      expect(task1.id).not.toBe(task2.id);
    });
  });

  /**
   * ทดสอบ update()
   */
  describe('update', () => {
    it('ควรอัพเดท task ที่มีอยู่', () => {
      const created = service.create({ title: 'Original Title' });
      const updated = service.update(created.id, { title: 'Updated Title' });

      expect(updated.id).toBe(created.id);
      expect(updated.title).toBe('Updated Title');
    });

    it('ควรอัพเดทเฉพาะ fields ที่ส่งมา', () => {
      const created = service.create({
        title: 'Original',
        description: 'Original Description',
        completed: false,
      });

      const updated = service.update(created.id, { completed: true });

      expect(updated.title).toBe('Original');
      expect(updated.description).toBe('Original Description');
      expect(updated.completed).toBe(true);
    });

    it('ควร throw NotFoundException ถ้าไม่พบ task', () => {
      expect(() => service.update('999', { title: 'Updated' })).toThrow(
        NotFoundException,
      );
    });
  });

  /**
   * ทดสอบ remove()
   */
  describe('remove', () => {
    it('ควรลบ task ที่มีอยู่', () => {
      const created = service.create({ title: 'To be deleted' });

      service.remove(created.id);

      expect(() => service.findOne(created.id)).toThrow(NotFoundException);
    });

    it('ควร throw NotFoundException ถ้าไม่พบ task', () => {
      expect(() => service.remove('999')).toThrow(NotFoundException);
      expect(() => service.remove('999')).toThrow('ไม่พบ Task ที่มี ID: 999');
    });

    it('ควรลดจำนวน tasks ลง 1', () => {
      service.create({ title: 'Task 1' });
      const task2 = service.create({ title: 'Task 2' });
      service.create({ title: 'Task 3' });

      expect(service.findAll()).toHaveLength(3);

      service.remove(task2.id);

      expect(service.findAll()).toHaveLength(2);
    });
  });
});
