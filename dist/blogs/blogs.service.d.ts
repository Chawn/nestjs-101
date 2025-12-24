import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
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
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare class BlogsService {
    private blogs;
    private idCounter;
    findAll(page?: number, limit?: number): PaginatedResponse<Blog>;
    findOne(id: string): Blog;
    create(createBlogDto: CreateBlogDto): Blog;
    update(id: string, updateBlogDto: UpdateBlogDto): Blog;
    remove(ids: string[]): {
        deleted: number;
        ids: string[];
    };
}
