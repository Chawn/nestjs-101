import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

/**
 * Interface สำหรับกำหนดโครงสร้างของ Blog
 */
export interface Blog {
  id: string;
  title: string;
  content: string;
  author: string;
  tags?: string[];
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface สำหรับ Pagination Response
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * BlogsService - ตัวจัดการ Business Logic ของ Blogs
 * @Injectable decorator ทำให้ class นี้สามารถถูก inject เข้าไปใน class อื่นได้
 */
@Injectable()
export class BlogsService {
  /**
   * เก็บข้อมูล blogs ใน memory (array)
   * ในการใช้งานจริงควรใช้ database แทน
   */
  private blogs: Blog[] = [];
  private idCounter = 1; // ใช้สำหรับสร้าง ID ของ blog

  /**
   * ดึงรายการ blogs พร้อม pagination
   * @param page - หมายเลขหน้า (เริ่มจาก 1)
   * @param limit - จำนวนรายการต่อหน้า
   * @returns PaginatedResponse<Blog> - ข้อมูล blogs พร้อม pagination info
   */
  findAll(page: number = 1, limit: number = 10): PaginatedResponse<Blog> {
    // แปลง string เป็น number และตั้งค่า default
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    // คำนวณ offset สำหรับ pagination
    const offset = (pageNum - 1) * limitNum;

    // ดึงข้อมูลตาม pagination
    const data = this.blogs.slice(offset, offset + limitNum);

    // คำนวณจำนวนหน้าทั้งหมด
    const totalPages = Math.ceil(this.blogs.length / limitNum);

    return {
      data,
      total: this.blogs.length,
      page: pageNum,
      limit: limitNum,
      totalPages,
    };
  }

  /**
   * ดึง blog ตาม ID
   * @param id - ID ของ blog ที่ต้องการหา
   * @returns Blog - blog ที่ตรงกับ ID
   * @throws NotFoundException - ถ้าไม่พบ blog ที่มี ID นี้
   */
  findOne(id: string): Blog {
    const blog = this.blogs.find((blog) => blog.id === id);

    if (!blog) {
      // ถ้าไม่เจอ blog ให้ throw error
      throw new NotFoundException(`ไม่พบ Blog ที่มี ID: ${id}`);
    }

    return blog;
  }

  /**
   * สร้าง blog ใหม่
   * @param createBlogDto - ข้อมูลสำหรับสร้าง blog
   * @returns Blog - blog ที่สร้างขึ้นใหม่
   */
  create(createBlogDto: CreateBlogDto): Blog {
    const now = new Date();
    const newBlog: Blog = {
      id: String(this.idCounter++), // สร้าง ID ใหม่และเพิ่มค่า counter
      title: createBlogDto.title,
      content: createBlogDto.content,
      author: createBlogDto.author,
      tags: createBlogDto.tags || [], // ถ้าไม่ระบุจะเป็น empty array
      published: createBlogDto.published || false, // ถ้าไม่ระบุจะเป็น false
      createdAt: now,
      updatedAt: now,
    };

    this.blogs.push(newBlog); // เพิ่ม blog ใหม่เข้าไปใน array
    return newBlog;
  }

  /**
   * อัพเดท blog ที่มีอยู่
   * @param id - ID ของ blog ที่ต้องการอัพเดท
   * @param updateBlogDto - ข้อมูลที่ต้องการอัพเดท
   * @returns Blog - blog ที่ถูกอัพเดทแล้ว
   * @throws NotFoundException - ถ้าไม่พบ blog ที่มี ID นี้
   */
  update(id: string, updateBlogDto: UpdateBlogDto): Blog {
    const blog = this.findOne(id); // หา blog ก่อน (จะ throw error ถ้าไม่เจอ)

    // อัพเดทเฉพาะ field ที่ส่งมา
    if (updateBlogDto.title !== undefined) {
      blog.title = updateBlogDto.title;
    }
    if (updateBlogDto.content !== undefined) {
      blog.content = updateBlogDto.content;
    }
    if (updateBlogDto.author !== undefined) {
      blog.author = updateBlogDto.author;
    }
    if (updateBlogDto.tags !== undefined) {
      blog.tags = updateBlogDto.tags;
    }
    if (updateBlogDto.published !== undefined) {
      blog.published = updateBlogDto.published;
    }

    // อัพเดทเวลา
    blog.updatedAt = new Date();

    return blog;
  }

  /**
   * ลบ blogs หลายรายการพร้อมกัน
   * @param ids - array ของ IDs ที่ต้องการลบ
   * @returns object - จำนวนรายการที่ลบสำเร็จ
   * @throws NotFoundException - ถ้าไม่พบ blog บาง ID
   */
  remove(ids: string[]): { deleted: number; ids: string[] } {
    const notFoundIds: string[] = [];
    const deletedIds: string[] = [];

    // ตรวจสอบว่าทุก ID มีอยู่จริง
    ids.forEach((id) => {
      const index = this.blogs.findIndex((blog) => blog.id === id);
      if (index === -1) {
        notFoundIds.push(id);
      }
    });

    // ถ้ามี ID ที่ไม่พบ ให้ throw error
    if (notFoundIds.length > 0) {
      throw new NotFoundException(
        `ไม่พบ Blog ที่มี ID: ${notFoundIds.join(', ')}`,
      );
    }

    // ลบ blogs ทั้งหมด
    ids.forEach((id) => {
      const index = this.blogs.findIndex((blog) => blog.id === id);
      if (index !== -1) {
        this.blogs.splice(index, 1);
        deletedIds.push(id);
      }
    });

    return {
      deleted: deletedIds.length,
      ids: deletedIds,
    };
  }
}
