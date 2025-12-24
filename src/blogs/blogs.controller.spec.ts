import { Test, TestingModule } from '@nestjs/testing';
import { BlogsController } from './blogs.controller';
import { BlogsService } from './blogs.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';

/**
 * Unit Tests สำหรับ BlogsController
 * ทดสอบว่า controller เรียก service methods ถูกต้อง
 */
describe('BlogsController', () => {
  let controller: BlogsController;
  let service: BlogsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BlogsController],
      providers: [BlogsService],
    }).compile();

    controller = module.get<BlogsController>(BlogsController);
    service = module.get<BlogsService>(BlogsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  /**
   * ทดสอบ findAll() - Pagination
   */
  describe('findAll', () => {
    it('ควรเรียก service.findAll() ด้วย pagination parameters', () => {
      const paginationQuery: PaginationQueryDto = { page: 2, limit: 5 };
      const result = {
        data: [],
        total: 10,
        page: 2,
        limit: 5,
        totalPages: 2,
      };

      jest.spyOn(service, 'findAll').mockReturnValue(result);

      expect(controller.findAll(paginationQuery)).toBe(result);
      expect(service.findAll).toHaveBeenCalledWith(2, 5);
    });

    it('ควรส่ง undefined ถ้าไม่มี pagination parameters', () => {
      const paginationQuery: PaginationQueryDto = {};
      const result = {
        data: [],
        total: 0,
        page: 1,
        limit: 10,
        totalPages: 0,
      };

      jest.spyOn(service, 'findAll').mockReturnValue(result);

      controller.findAll(paginationQuery);

      expect(service.findAll).toHaveBeenCalledWith(undefined, undefined);
    });
  });

  /**
   * ทดสอบ findOne()
   */
  describe('findOne', () => {
    it('ควรเรียก service.findOne() ด้วย ID', () => {
      const result = {
        id: '1',
        title: 'Test Blog',
        content: 'Content',
        author: 'Author',
        tags: [],
        published: false,
        createdAt: new Date(),
        updatedAt: new Date(),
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
      const dto: CreateBlogDto = {
        title: 'New Blog',
        content: 'Blog content',
        author: 'John Doe',
        tags: ['nestjs'],
        published: true,
      };

      const result = {
        id: '1',
        ...dto,
        createdAt: new Date(),
        updatedAt: new Date(),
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
      const dto: UpdateBlogDto = { published: true };
      const result = {
        id: '1',
        title: 'Blog',
        content: 'Content',
        author: 'Author',
        tags: [],
        published: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest.spyOn(service, 'update').mockReturnValue(result);

      expect(controller.update('1', dto)).toBe(result);
      expect(service.update).toHaveBeenCalledWith('1', dto);
    });
  });

  /**
   * ทดสอบ remove() - Bulk Delete
   */
  describe('remove', () => {
    it('ควรแปลง IDs string เป็น array และเรียก service.remove()', () => {
      const idsString = '1,2,3';
      const result = { deleted: 3, ids: ['1', '2', '3'] };

      jest.spyOn(service, 'remove').mockReturnValue(result);

      expect(controller.remove(idsString)).toBe(result);
      expect(service.remove).toHaveBeenCalledWith(['1', '2', '3']);
    });

    it('ควร trim whitespace จาก IDs', () => {
      const idsString = ' 1 , 2 , 3 ';
      const result = { deleted: 3, ids: ['1', '2', '3'] };

      jest.spyOn(service, 'remove').mockReturnValue(result);

      controller.remove(idsString);

      expect(service.remove).toHaveBeenCalledWith(['1', '2', '3']);
    });

    it('ควรทำงานกับ ID เดียว', () => {
      const idsString = '1';
      const result = { deleted: 1, ids: ['1'] };

      jest.spyOn(service, 'remove').mockReturnValue(result);

      expect(controller.remove(idsString)).toBe(result);
      expect(service.remove).toHaveBeenCalledWith(['1']);
    });
  });
});
