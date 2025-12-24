import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

/**
 * E2E Tests สำหรับ NestJS Application
 * ทดสอบ API endpoints ทั้งหมดแบบ end-to-end
 */
describe('AppController (e2e)', () => {
  let app: INestApplication;

  // สร้าง app instance ก่อนทุก test
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  // ปิด app หลังทุก test
  afterEach(async () => {
    await app.close();
  });

  /**
   * ทดสอบ Root Endpoint
   */
  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  /**
   * E2E Tests สำหรับ Tasks API
   */
  describe('Tasks API (e2e)', () => {
    let createdTaskId: string;

    it('/tasks (POST) - ควรสร้าง task ใหม่', () => {
      return request(app.getHttpServer())
        .post('/tasks')
        .send({
          title: 'E2E Test Task',
          description: 'Testing with E2E',
          completed: false,
        })
        .expect(201)
        .then((response) => {
          expect(response.body).toHaveProperty('id');
          expect(response.body.title).toBe('E2E Test Task');
          expect(response.body.description).toBe('Testing with E2E');
          expect(response.body.completed).toBe(false);
          expect(response.body).toHaveProperty('createdAt');
          createdTaskId = response.body.id;
        });
    });

    it('/tasks (GET) - ควรดึงรายการ tasks ทั้งหมด', () => {
      return request(app.getHttpServer())
        .get('/tasks')
        .expect(200)
        .then((response) => {
          expect(Array.isArray(response.body)).toBe(true);
        });
    });

    it('/tasks/:id (GET) - ควรดึง task ตาม ID', async () => {
      // สร้าง task ก่อน
      const createResponse = await request(app.getHttpServer())
        .post('/tasks')
        .send({ title: 'Task for GET test' });

      const taskId = createResponse.body.id;

      return request(app.getHttpServer())
        .get(`/tasks/${taskId}`)
        .expect(200)
        .then((response) => {
          expect(response.body.id).toBe(taskId);
          expect(response.body.title).toBe('Task for GET test');
        });
    });

    it('/tasks/:id (PATCH) - ควรอัพเดท task', async () => {
      // สร้าง task ก่อน
      const createResponse = await request(app.getHttpServer())
        .post('/tasks')
        .send({ title: 'Task to update', completed: false });

      const taskId = createResponse.body.id;

      return request(app.getHttpServer())
        .patch(`/tasks/${taskId}`)
        .send({ completed: true })
        .expect(200)
        .then((response) => {
          expect(response.body.id).toBe(taskId);
          expect(response.body.completed).toBe(true);
        });
    });

    it('/tasks/:id (DELETE) - ควรลบ task', async () => {
      // สร้าง task ก่อน
      const createResponse = await request(app.getHttpServer())
        .post('/tasks')
        .send({ title: 'Task to delete' });

      const taskId = createResponse.body.id;

      // ลบ task
      await request(app.getHttpServer()).delete(`/tasks/${taskId}`).expect(204);

      // ตรวจสอบว่าถูกลบจริง
      return request(app.getHttpServer()).get(`/tasks/${taskId}`).expect(404);
    });

    it('/tasks/:id (GET) - ควร return 404 ถ้าไม่พบ task', () => {
      return request(app.getHttpServer()).get('/tasks/999').expect(404);
    });
  });

  /**
   * E2E Tests สำหรับ Blogs API
   */
  describe('Blogs API (e2e)', () => {
    it('/blogs (POST) - ควรสร้าง blog ใหม่', () => {
      return request(app.getHttpServer())
        .post('/blogs')
        .send({
          title: 'E2E Test Blog',
          content: 'Testing blog with E2E',
          author: 'Test Author',
          tags: ['e2e', 'testing'],
          published: true,
        })
        .expect(201)
        .then((response) => {
          expect(response.body).toHaveProperty('id');
          expect(response.body.title).toBe('E2E Test Blog');
          expect(response.body.content).toBe('Testing blog with E2E');
          expect(response.body.author).toBe('Test Author');
          expect(response.body.tags).toEqual(['e2e', 'testing']);
          expect(response.body.published).toBe(true);
          expect(response.body).toHaveProperty('createdAt');
          expect(response.body).toHaveProperty('updatedAt');
        });
    });

    it('/blogs (GET) - ควรดึงรายการ blogs พร้อม pagination', async () => {
      // สร้าง blogs หลายรายการ
      for (let i = 1; i <= 5; i++) {
        await request(app.getHttpServer())
          .post('/blogs')
          .send({
            title: `Blog ${i}`,
            content: 'Content',
            author: 'Author',
          });
      }

      return request(app.getHttpServer())
        .get('/blogs')
        .expect(200)
        .then((response) => {
          expect(response.body).toHaveProperty('data');
          expect(response.body).toHaveProperty('total');
          expect(response.body).toHaveProperty('page');
          expect(response.body).toHaveProperty('limit');
          expect(response.body).toHaveProperty('totalPages');
          expect(Array.isArray(response.body.data)).toBe(true);
        });
    });

    it('/blogs?page=1&limit=2 (GET) - ควรทำ pagination ถูกต้อง', async () => {
      // สร้าง blogs 5 รายการ
      for (let i = 1; i <= 5; i++) {
        await request(app.getHttpServer())
          .post('/blogs')
          .send({
            title: `Pagination Blog ${i}`,
            content: 'Content',
            author: 'Author',
          });
      }

      return request(app.getHttpServer())
        .get('/blogs?page=1&limit=2')
        .expect(200)
        .then((response) => {
          expect(response.body.data).toHaveLength(2);
          expect(response.body.page).toBe(1);
          expect(response.body.limit).toBe(2);
          expect(response.body.total).toBeGreaterThanOrEqual(5);
        });
    });

    it('/blogs/:id (GET) - ควรดึง blog ตาม ID', async () => {
      // สร้าง blog ก่อน
      const createResponse = await request(app.getHttpServer())
        .post('/blogs')
        .send({
          title: 'Blog for GET test',
          content: 'Content',
          author: 'Author',
        });

      const blogId = createResponse.body.id;

      return request(app.getHttpServer())
        .get(`/blogs/${blogId}`)
        .expect(200)
        .then((response) => {
          expect(response.body.id).toBe(blogId);
          expect(response.body.title).toBe('Blog for GET test');
        });
    });

    it('/blogs/:id (PATCH) - ควรอัพเดท blog', async () => {
      // สร้าง blog ก่อน
      const createResponse = await request(app.getHttpServer())
        .post('/blogs')
        .send({
          title: 'Blog to update',
          content: 'Content',
          author: 'Author',
          published: false,
        });

      const blogId = createResponse.body.id;
      const originalUpdatedAt = createResponse.body.updatedAt;

      // รอเล็กน้อยเพื่อให้ timestamp ต่างกัน
      await new Promise((resolve) => setTimeout(resolve, 10));

      return request(app.getHttpServer())
        .patch(`/blogs/${blogId}`)
        .send({ published: true })
        .expect(200)
        .then((response) => {
          expect(response.body.id).toBe(blogId);
          expect(response.body.published).toBe(true);
          expect(new Date(response.body.updatedAt).getTime()).toBeGreaterThan(
            new Date(originalUpdatedAt).getTime(),
          );
        });
    });

    it('/blogs?ids=1,2 (DELETE) - ควรลบหลายรายการพร้อมกัน', async () => {
      // สร้าง blogs 3 รายการ
      const blog1 = await request(app.getHttpServer())
        .post('/blogs')
        .send({ title: 'Blog 1', content: 'Content', author: 'Author' });

      const blog2 = await request(app.getHttpServer())
        .post('/blogs')
        .send({ title: 'Blog 2', content: 'Content', author: 'Author' });

      const blog3 = await request(app.getHttpServer())
        .post('/blogs')
        .send({ title: 'Blog 3', content: 'Content', author: 'Author' });

      const id1 = blog1.body.id;
      const id2 = blog2.body.id;
      const id3 = blog3.body.id;

      // ลบ blog 1 และ 2
      await request(app.getHttpServer())
        .delete(`/blogs?ids=${id1},${id2}`)
        .expect(200)
        .then((response) => {
          expect(response.body.deleted).toBe(2);
          expect(response.body.ids).toEqual([id1, id2]);
        });

      // ตรวจสอบว่า blog 1 และ 2 ถูกลบ
      await request(app.getHttpServer()).get(`/blogs/${id1}`).expect(404);
      await request(app.getHttpServer()).get(`/blogs/${id2}`).expect(404);

      // ตรวจสอบว่า blog 3 ยังอยู่
      return request(app.getHttpServer()).get(`/blogs/${id3}`).expect(200);
    });

    it('/blogs/:id (GET) - ควร return 404 ถ้าไม่พบ blog', () => {
      return request(app.getHttpServer()).get('/blogs/999').expect(404);
    });
  });
});
