"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogsService = void 0;
const common_1 = require("@nestjs/common");
let BlogsService = class BlogsService {
    blogs = [];
    idCounter = 1;
    findAll(page = 1, limit = 10) {
        const pageNum = Number(page) || 1;
        const limitNum = Number(limit) || 10;
        const offset = (pageNum - 1) * limitNum;
        const data = this.blogs.slice(offset, offset + limitNum);
        const totalPages = Math.ceil(this.blogs.length / limitNum);
        return {
            data,
            total: this.blogs.length,
            page: pageNum,
            limit: limitNum,
            totalPages,
        };
    }
    findOne(id) {
        const blog = this.blogs.find((blog) => blog.id === id);
        if (!blog) {
            throw new common_1.NotFoundException(`ไม่พบ Blog ที่มี ID: ${id}`);
        }
        return blog;
    }
    create(createBlogDto) {
        const now = new Date();
        const newBlog = {
            id: String(this.idCounter++),
            title: createBlogDto.title,
            content: createBlogDto.content,
            author: createBlogDto.author,
            tags: createBlogDto.tags || [],
            published: createBlogDto.published || false,
            createdAt: now,
            updatedAt: now,
        };
        this.blogs.push(newBlog);
        return newBlog;
    }
    update(id, updateBlogDto) {
        const blog = this.findOne(id);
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
        blog.updatedAt = new Date();
        return blog;
    }
    remove(ids) {
        const notFoundIds = [];
        const deletedIds = [];
        ids.forEach((id) => {
            const index = this.blogs.findIndex((blog) => blog.id === id);
            if (index === -1) {
                notFoundIds.push(id);
            }
        });
        if (notFoundIds.length > 0) {
            throw new common_1.NotFoundException(`ไม่พบ Blog ที่มี ID: ${notFoundIds.join(', ')}`);
        }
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
};
exports.BlogsService = BlogsService;
exports.BlogsService = BlogsService = __decorate([
    (0, common_1.Injectable)()
], BlogsService);
//# sourceMappingURL=blogs.service.js.map