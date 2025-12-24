import { Test, TestingModule } from '@nestjs/testing';
import { BlogsService } from './blogs.service';
import { NotFoundException } from '@nestjs/common';

/**
 * Unit Tests สำหรับ BlogsService
 * ทดสอบ business logic รวมถึง pagination และ bulk delete
 */
describe('BlogsService', () => {
  let service: BlogsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BlogsService],
    }).compile();

    service = module.get<BlogsService>(BlogsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  /**
   * ทดสอบ findAll() - Pagination
   */
  describe('findAll', () => {
    it('ควร return paginated response ที่ถูกต้อง', () => {
      // สร้าง blogs 5 รายการ
      for (let i = 1; i <= 5; i++) {
        service.create({
          title: `Blog ${i}`,
          content: `Content ${i}`,
          author: 'Author',
        });
      }

      const result = service.findAll(1, 2);

      expect(result.data).toHaveLength(2);
      expect(result.total).toBe(5);
      expect(result.page).toBe(1);
      expect(result.limit).toBe(2);
      expect(result.totalPages).toBe(3); // 5 รายการ ÷ 2 ต่อหน้า = 3 หน้า
    });

    it('ควรคำนวณ totalPages ถูกต้อง', () => {
      // สร้าง 10 blogs
      for (let i = 1; i <= 10; i++) {
        service.create({
          title: `Blog ${i}`,
          content: 'Content',
          author: 'Author',
        });
      }

      const result1 = service.findAll(1, 3);
      expect(result1.totalPages).toBe(4); // 10 ÷ 3 = 3.33 → 4

      const result2 = service.findAll(1, 5);
      expect(result2.totalPages).toBe(2); // 10 ÷ 5 = 2
    });

    it('ควรใช้ default values (page=1, limit=10)', () => {
      service.create({ title: 'Blog', content: 'Content', author: 'Author' });

      const result = service.findAll();

      expect(result.page).toBe(1);
      expect(result.limit).toBe(10);
    });

    it('ควร return หน้าที่ 2 ถูกต้อง', () => {
      // สร้าง 5 blogs
      for (let i = 1; i <= 5; i++) {
        service.create({
          title: `Blog ${i}`,
          content: 'Content',
          author: 'Author',
        });
      }

      const result = service.findAll(2, 2);

      expect(result.data).toHaveLength(2);
      expect(result.data[0].title).toBe('Blog 3');
      expect(result.data[1].title).toBe('Blog 4');
      expect(result.page).toBe(2);
    });
  });

  /**
   * ทดสอบ findOne()
   */
  describe('findOne', () => {
    it('ควร return blog ที่ตรงกับ ID', () => {
      const created = service.create({
        title: 'Test Blog',
        content: 'Content',
        author: 'Author',
      });

      const result = service.findOne(created.id);

      expect(result).toBeDefined();
      expect(result.id).toBe(created.id);
      expect(result.title).toBe('Test Blog');
    });

    it('ควร throw NotFoundException ถ้าไม่พบ blog', () => {
      expect(() => service.findOne('999')).toThrow(NotFoundException);
      expect(() => service.findOne('999')).toThrow('ไม่พบ Blog ที่มี ID: 999');
    });
  });

  /**
   * ทดสอบ create()
   */
  describe('create', () => {
    it('ควรสร้าง blog ใหม่พร้อม timestamps', () => {
      const dto = {
        title: 'New Blog',
        content: 'Blog content',
        author: 'John Doe',
        tags: ['nestjs', 'testing'],
        published: true,
      };

      const result = service.create(dto);

      expect(result).toBeDefined();
      expect(result.id).toBeDefined();
      expect(result.title).toBe(dto.title);
      expect(result.content).toBe(dto.content);
      expect(result.author).toBe(dto.author);
      expect(result.tags).toEqual(dto.tags);
      expect(result.published).toBe(true);
      expect(result.createdAt).toBeInstanceOf(Date);
      expect(result.updatedAt).toBeInstanceOf(Date);
    });

    it('ควรตั้ง default values (published=false, tags=[])', () => {
      const dto = {
        title: 'Blog',
        content: 'Content',
        author: 'Author',
      };

      const result = service.create(dto);

      expect(result.published).toBe(false);
      expect(result.tags).toEqual([]);
    });

    it('ควรสร้าง ID ที่ unique', () => {
      const blog1 = service.create({
        title: 'Blog 1',
        content: 'Content',
        author: 'Author',
      });
      const blog2 = service.create({
        title: 'Blog 2',
        content: 'Content',
        author: 'Author',
      });

      expect(blog1.id).not.toBe(blog2.id);
    });
  });

  /**
   * ทดสอบ update()
   */
  describe('update', () => {
    it('ควรอัพเดท blog และ updatedAt timestamp', () => {
      const created = service.create({
        title: 'Original',
        content: 'Content',
        author: 'Author',
      });

      const originalUpdatedAt = created.updatedAt;

      // รอ 1ms เพื่อให้ timestamp ต่างกัน
      setTimeout(() => {
        const updated = service.update(created.id, { title: 'Updated' });

        expect(updated.title).toBe('Updated');
        expect(updated.updatedAt.getTime()).toBeGreaterThan(
          originalUpdatedAt.getTime(),
        );
      }, 1);
    });

    it('ควรอัพเดทเฉพาะ fields ที่ส่งมา', () => {
      const created = service.create({
        title: 'Original',
        content: 'Original Content',
        author: 'Author',
        published: false,
      });

      const updated = service.update(created.id, { published: true });

      expect(updated.title).toBe('Original');
      expect(updated.content).toBe('Original Content');
      expect(updated.published).toBe(true);
    });

    it('ควร throw NotFoundException ถ้าไม่พบ blog', () => {
      expect(() => service.update('999', { title: 'Updated' })).toThrow(
        NotFoundException,
      );
    });
  });

  /**
   * ทดสอบ remove() - Bulk Delete
   */
  describe('remove', () => {
    it('ควรลบหลายรายการพร้อมกัน', () => {
      const blog1 = service.create({
        title: 'Blog 1',
        content: 'Content',
        author: 'Author',
      });
      const blog2 = service.create({
        title: 'Blog 2',
        content: 'Content',
        author: 'Author',
      });
      const blog3 = service.create({
        title: 'Blog 3',
        content: 'Content',
        author: 'Author',
      });

      const result = service.remove([blog1.id, blog2.id]);

      expect(result.deleted).toBe(2);
      expect(result.ids).toEqual([blog1.id, blog2.id]);

      // ตรวจสอบว่าลบจริง
      expect(() => service.findOne(blog1.id)).toThrow(NotFoundException);
      expect(() => service.findOne(blog2.id)).toThrow(NotFoundException);
      expect(service.findOne(blog3.id)).toBeDefined(); // blog3 ยังอยู่
    });

    it('ควร throw NotFoundException ถ้ามี ID ที่ไม่พบ', () => {
      const blog1 = service.create({
        title: 'Blog 1',
        content: 'Content',
        author: 'Author',
      });

      expect(() => service.remove([blog1.id, '999'])).toThrow(
        NotFoundException,
      );
      expect(() => service.remove([blog1.id, '999'])).toThrow(
        'ไม่พบ Blog ที่มี ID: 999',
      );

      // ตรวจสอบว่า blog1 ยังไม่ถูกลบ (เพราะ transaction failed)
      expect(service.findOne(blog1.id)).toBeDefined();
    });

    it('ควรลบ blog เดียวได้', () => {
      const blog = service.create({
        title: 'Blog',
        content: 'Content',
        author: 'Author',
      });

      const result = service.remove([blog.id]);

      expect(result.deleted).toBe(1);
      expect(result.ids).toEqual([blog.id]);
    });
  });
});
