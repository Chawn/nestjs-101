import { BlogsService } from './blogs.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PaginationQueryDto } from './dto/pagination-query.dto';
export declare class BlogsController {
    private readonly blogsService;
    constructor(blogsService: BlogsService);
    findAll(paginationQuery: PaginationQueryDto): import("./blogs.service").PaginatedResponse<import("./blogs.service").Blog>;
    findOne(id: string): import("./blogs.service").Blog;
    create(createBlogDto: CreateBlogDto): import("./blogs.service").Blog;
    update(id: string, updateBlogDto: UpdateBlogDto): import("./blogs.service").Blog;
    remove(ids: string): {
        deleted: number;
        ids: string[];
    };
}
