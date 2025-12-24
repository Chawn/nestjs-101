import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

/**
 * Unit Tests สำหรับ TasksController
 * ทดสอบว่า controller เรียก service methods ถูกต้อง
 */
describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;

  // ก่อนแต่ละ test จะสร้าง controller และ service
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  // ทดสอบว่า controller ถูกสร้างสำเร็จ
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  /**
   * ทดสอบ findAll()
   */
  describe('findAll', () => {
    it('ควรเรียก service.findAll() และ return ผลลัพธ์', () => {
      const result = [
        {
          id: '1',
          title: 'Test Task',
          completed: false,
          createdAt: new Date(),
        },
      ];

      jest.spyOn(service, 'findAll').mockReturnValue(result);

      expect(controller.findAll()).toBe(result);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  /**
   * ทดสอบ findOne()
   */
  describe('findOne', () => {
    it('ควรเรียก service.findOne() ด้วย ID ที่ถูกต้อง', () => {
      const result = {
        id: '1',
        title: 'Test Task',
        completed: false,
        createdAt: new Date(),
      };

      jest.spyOn(service, 'findOne').mockReturnValue(result);

      expect(controller.findOne('1')).toBe(result);
      expect(service.findOne).toHaveBeenCalledWith('1');
    });
  });

  /**
   * ทดสอบ create()
   */
  describe('create', () => {
    it('ควรเรียก service.create() ด้วย DTO', () => {
      const dto: CreateTaskDto = {
        title: 'New Task',
        description: 'Description',
        completed: false,
      };

      const result = {
        id: '1',
        ...dto,
        createdAt: new Date(),
      };

      jest.spyOn(service, 'create').mockReturnValue(result);

      expect(controller.create(dto)).toBe(result);
      expect(service.create).toHaveBeenCalledWith(dto);
    });
  });

  /**
   * ทดสอบ update()
   */
  describe('update', () => {
    it('ควรเรียก service.update() ด้วย ID และ DTO', () => {
      const dto: UpdateTaskDto = { completed: true };
      const result = {
        id: '1',
        title: 'Test Task',
        completed: true,
        createdAt: new Date(),
      };

      jest.spyOn(service, 'update').mockReturnValue(result);

      expect(controller.update('1', dto)).toBe(result);
      expect(service.update).toHaveBeenCalledWith('1', dto);
    });
  });

  /**
   * ทดสอบ remove()
   */
  describe('remove', () => {
    it('ควรเรียก service.remove() ด้วย ID', () => {
      jest.spyOn(service, 'remove').mockReturnValue(undefined);

      controller.remove('1');

      expect(service.remove).toHaveBeenCalledWith('1');
    });
  });
});
