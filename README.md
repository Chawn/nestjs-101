# 📚 NestJS 101 - เรียนรู้ NestJS ผ่านตัวอย่างจริง

โปรเจคนี้เป็นตัวอย่างการสร้าง REST API ด้วย NestJS พร้อมระบบ CRUD สำหรับจัดการ Tasks และ Blogs

## 🎯 NestJS คืออะไร?

**NestJS** เป็น framework สำหรับสร้าง server-side applications ด้วย Node.js ที่:
- ใช้ TypeScript เป็นหลัก (แต่รองรับ JavaScript ด้วย)
- มีโครงสร้างที่ชัดเจน เหมาะกับการทำโปรเจคขนาดใหญ่
- ได้แรงบันดาลใจจาก Angular (ใช้ Decorators และ Dependency Injection)
- รองรับการสร้าง REST API, GraphQL, WebSockets และอื่นๆ

## 🏗️ โครงสร้างโปรเจค

```
nestjs-101/
├── src/
│   ├── tasks/                    # Task Module
│   │   ├── dto/                  # Data Transfer Objects
│   │   │   ├── create-task.dto.ts    # DTO สำหรับสร้าง task
│   │   │   └── update-task.dto.ts    # DTO สำหรับอัพเดท task
│   │   ├── tasks.controller.ts   # จัดการ HTTP requests
│   │   ├── tasks.service.ts      # Business logic
│   │   └── tasks.module.ts       # Module definition
│   ├── blogs/                    # Blog Module
│   │   ├── dto/                  # Data Transfer Objects
│   │   │   ├── create-blog.dto.ts       # DTO สำหรับสร้าง blog
│   │   │   ├── update-blog.dto.ts       # DTO สำหรับอัพเดท blog
│   │   │   └── pagination-query.dto.ts  # DTO สำหรับ pagination
│   │   ├── blogs.controller.ts   # จัดการ HTTP requests
│   │   ├── blogs.service.ts      # Business logic
│   │   └── blogs.module.ts       # Module definition
│   ├── app.module.ts             # Root module
│   └── main.ts                   # Entry point
├── package.json                  # Dependencies
└── README.md                     # เอกสารนี้
```

## 💡 แนวคิดสำคัญของ NestJS

### 1. **Modules** (โมดูล)
- ใช้จัดกลุ่ม components ที่เกี่ยวข้องกัน
- ทุกแอปพลิเคชันมี Root Module อย่างน้อย 1 ตัว (`AppModule`)
- ตัวอย่าง: `TasksModule` รวม controller, service ของ Tasks ไว้ด้วยกัน

### 2. **Controllers** (คอนโทรลเลอร์)
- รับ HTTP requests และส่ง responses กลับ
- กำหนด routes และ HTTP methods (GET, POST, PATCH, DELETE)
- ตัวอย่าง: `TasksController` จัดการ endpoints ทั้งหมดของ Tasks

### 3. **Services** (เซอร์วิส)
- เก็บ business logic
- สามารถ inject เข้าไปใน controllers หรือ services อื่นได้
- ตัวอย่าง: `TasksService` จัดการการสร้าง, อ่าน, อัพเดท, ลบ tasks

### 4. **DTOs** (Data Transfer Objects)
- กำหนดโครงสร้างของข้อมูลที่รับเข้ามา
- ใช้สำหรับ validation
- ตัวอย่าง: `CreateTaskDto` กำหนดว่า task ใหม่ต้องมี fields อะไรบ้าง

## 🚀 วิธีการรันโปรเจค

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. รันในโหมด Development
```bash
npm run start:dev
```

เมื่อรันสำเร็จจะเห็นข้อความ:
```
[Nest] Application successfully started on http://localhost:3000
```

### 3. ทดสอบ API
เปิดเบราว์เซอร์ไปที่ http://localhost:3000 จะเห็นข้อความ "Hello World!"

### 4. เข้าถึง Swagger Documentation
เปิดเบราว์เซอร์ไปที่ **http://localhost:3000/api** จะเห็น Swagger UI สำหรับทดสอบ API

**Swagger UI ให้คุณ:**
- 📖 ดู API documentation ที่สวยงามและครบถ้วน
- 🧪 ทดสอบ API ได้ทันทีผ่านเว็บเบราว์เซอร์
- 📝 ดูตัวอย่าง request/response
- ✅ ดู schema ของ DTOs

![Swagger UI](file:///Users/chawput/.gemini/antigravity/brain/e9645a70-a26d-4720-af98-746702ea1e8f/swagger_ui_home_1766604277991.png)

## 🔧 API Endpoints

### ดูรายการ Tasks ทั้งหมด
```bash
GET http://localhost:3000/tasks
```

**ตัวอย่างการใช้ curl:**
```bash
curl http://localhost:3000/tasks
```

**Response:**
```json
[]
```

---

### สร้าง Task ใหม่
```bash
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "เรียน NestJS",
  "description": "อ่านเอกสารและทำตัวอย่าง",
  "completed": false
}
```

**ตัวอย่างการใช้ curl:**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "เรียน NestJS",
    "description": "อ่านเอกสารและทำตัวอย่าง",
    "completed": false
  }'
```

**Response:**
```json
{
  "id": "1",
  "title": "เรียน NestJS",
  "description": "อ่านเอกสารและทำตัวอย่าง",
  "completed": false,
  "createdAt": "2025-12-24T17:30:00.000Z"
}
```

---

### ดู Task ตาม ID
```bash
GET http://localhost:3000/tasks/1
```

**ตัวอย่างการใช้ curl:**
```bash
curl http://localhost:3000/tasks/1
```

**Response:**
```json
{
  "id": "1",
  "title": "เรียน NestJS",
  "description": "อ่านเอกสารและทำตัวอย่าง",
  "completed": false,
  "createdAt": "2025-12-24T17:30:00.000Z"
}
```

---

### อัพเดท Task
```bash
PATCH http://localhost:3000/tasks/1
Content-Type: application/json

{
  "completed": true
}
```

**ตัวอย่างการใช้ curl:**
```bash
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Response:**
```json
{
  "id": "1",
  "title": "เรียน NestJS",
  "description": "อ่านเอกสารและทำตัวอย่าง",
  "completed": true,
  "createdAt": "2025-12-24T17:30:00.000Z"
}
```

---

### ลบ Task
```bash
DELETE http://localhost:3000/tasks/1
```

**ตัวอย่างการใช้ curl:**
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

**Response:**
```
HTTP 204 No Content
```

---

## 📝 ตัวอย่างการใช้งานแบบเต็ม

### 1. สร้าง Tasks หลายตัว
```bash
# สร้าง Task 1
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "เรียน NestJS", "description": "ศึกษา Controllers และ Services"}'

# สร้าง Task 2
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "ทำโปรเจค", "description": "สร้าง REST API"}'

# สร้าง Task 3
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "ทดสอบ API", "description": "ใช้ Postman ทดสอบ"}'
```

### 2. ดูรายการทั้งหมด
```bash
curl http://localhost:3000/tasks
```

### 3. อัพเดท Task แรกให้เสร็จแล้ว
```bash
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### 4. ลบ Task
```bash
curl -X DELETE http://localhost:3000/tasks/2
```

---

## 📝 Blogs API Endpoints

### ดูรายการ Blogs พร้อม Pagination
```bash
GET http://localhost:3000/blogs?page=1&limit=10
```

**ตัวอย่างการใช้ curl:**
```bash
# ดูหน้าแรก (10 รายการ)
curl "http://localhost:3000/blogs?page=1&limit=10"

# ดูหน้าที่ 2 (5 รายการต่อหน้า)
curl "http://localhost:3000/blogs?page=2&limit=5"
```

**Response:**
```json
{
  "data": [
    {
      "id": "1",
      "title": "เรียนรู้ NestJS ฉบับสมบูรณ์",
      "content": "NestJS เป็น framework ที่ทรงพลัง...",
      "author": "John Doe",
      "tags": ["nestjs", "typescript", "backend"],
      "published": true,
      "createdAt": "2025-12-24T19:00:00.000Z",
      "updatedAt": "2025-12-24T19:00:00.000Z"
    }
  ],
  "total": 15,
  "page": 1,
  "limit": 10,
  "totalPages": 2
}
```

---

### ดู Blog ตาม ID
```bash
GET http://localhost:3000/blogs/:id
```

**ตัวอย่างการใช้ curl:**
```bash
curl http://localhost:3000/blogs/1
```

**Response:**
```json
{
  "id": "1",
  "title": "เรียนรู้ NestJS ฉบับสมบูรณ์",
  "content": "NestJS เป็น framework ที่ทรงพลัง...",
  "author": "John Doe",
  "tags": ["nestjs", "typescript", "backend"],
  "published": true,
  "createdAt": "2025-12-24T19:00:00.000Z",
  "updatedAt": "2025-12-24T19:00:00.000Z"
}
```

---

### สร้าง Blog ใหม่
```bash
POST http://localhost:3000/blogs
Content-Type: application/json

{
  "title": "เรียนรู้ NestJS ฉบับสมบูรณ์",
  "content": "NestJS เป็น framework ที่ทรงพลังสำหรับสร้าง server-side applications",
  "author": "John Doe",
  "tags": ["nestjs", "typescript", "backend"],
  "published": true
}
```

**ตัวอย่างการใช้ curl:**
```bash
curl -X POST http://localhost:3000/blogs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "เรียนรู้ NestJS ฉบับสมบูรณ์",
    "content": "NestJS เป็น framework ที่ทรงพลังสำหรับสร้าง server-side applications",
    "author": "John Doe",
    "tags": ["nestjs", "typescript", "backend"],
    "published": true
  }'
```

**Response:**
```json
{
  "id": "1",
  "title": "เรียนรู้ NestJS ฉบับสมบูรณ์",
  "content": "NestJS เป็น framework ที่ทรงพลังสำหรับสร้าง server-side applications",
  "author": "John Doe",
  "tags": ["nestjs", "typescript", "backend"],
  "published": true,
  "createdAt": "2025-12-24T19:00:00.000Z",
  "updatedAt": "2025-12-24T19:00:00.000Z"
}
```

---

### อัพเดท Blog
```bash
PATCH http://localhost:3000/blogs/:id
Content-Type: application/json

{
  "published": true,
  "tags": ["nestjs", "backend", "api"]
}
```

**ตัวอย่างการใช้ curl:**
```bash
curl -X PATCH http://localhost:3000/blogs/1 \
  -H "Content-Type: application/json" \
  -d '{
    "published": true,
    "tags": ["nestjs", "backend", "api"]
  }'
```

**Response:**
```json
{
  "id": "1",
  "title": "เรียนรู้ NestJS ฉบับสมบูรณ์",
  "content": "NestJS เป็น framework ที่ทรงพลังสำหรับสร้าง server-side applications",
  "author": "John Doe",
  "tags": ["nestjs", "backend", "api"],
  "published": true,
  "createdAt": "2025-12-24T19:00:00.000Z",
  "updatedAt": "2025-12-24T19:05:00.000Z"
}
```

---

### ลบ Blogs หลายรายการ
```bash
DELETE http://localhost:3000/blogs?ids=1,2,3
```

**ตัวอย่างการใช้ curl:**
```bash
# ลบ blog เดียว
curl -X DELETE "http://localhost:3000/blogs?ids=1"

# ลบหลายรายการพร้อมกัน
curl -X DELETE "http://localhost:3000/blogs?ids=1,2,3"
```

**Response:**
```json
{
  "deleted": 3,
  "ids": ["1", "2", "3"]
}
```

---

### ตัวอย่างการใช้งาน Blogs API แบบเต็ม

```bash
# 1. สร้าง blogs หลายรายการ
curl -X POST http://localhost:3000/blogs \
  -H "Content-Type: application/json" \
  -d '{"title":"เรียนรู้ NestJS","content":"NestJS framework guide","author":"John Doe","tags":["nestjs"],"published":true}'

curl -X POST http://localhost:3000/blogs \
  -H "Content-Type: application/json" \
  -d '{"title":"TypeScript Tips","content":"TypeScript best practices","author":"Jane Smith","tags":["typescript"]}'

curl -X POST http://localhost:3000/blogs \
  -H "Content-Type: application/json" \
  -d '{"title":"REST API Design","content":"How to design REST APIs","author":"Bob Wilson","tags":["api","rest"],"published":true}'

# 2. ดูรายการแบบ pagination (2 รายการต่อหน้า)
curl "http://localhost:3000/blogs?page=1&limit=2"

# 3. ดู blog ตาม ID
curl http://localhost:3000/blogs/1

# 4. อัพเดท blog (เผยแพร่ blog ที่ 2)
curl -X PATCH http://localhost:3000/blogs/2 \
  -H "Content-Type: application/json" \
  -d '{"published":true}'

# 5. ลบหลายรายการพร้อมกัน
curl -X DELETE "http://localhost:3000/blogs?ids=2,3"

# 6. ตรวจสอบรายการที่เหลือ
curl http://localhost:3000/blogs
```

---

## 🛠️ ใช้ Postman ทดสอบ API

### ติดตั้ง Postman
1. ดาวน์โหลดจาก https://www.postman.com/downloads/
2. ติดตั้งและเปิดโปรแกรม

### สร้าง Request ใหม่

#### GET - ดูรายการ Tasks
1. เลือก method: `GET`
2. URL: `http://localhost:3000/tasks`
3. กด **Send**

#### POST - สร้าง Task
1. เลือก method: `POST`
2. URL: `http://localhost:3000/tasks`
3. ไปที่แท็บ **Body**
4. เลือก **raw** และเปลี่ยนเป็น **JSON**
5. ใส่ข้อมูล:
```json
{
  "title": "เรียน NestJS",
  "description": "ศึกษา Modules, Controllers, Services",
  "completed": false
}
```
6. กด **Send**

#### PATCH - อัพเดท Task
1. เลือก method: `PATCH`
2. URL: `http://localhost:3000/tasks/1`
3. ไปที่แท็บ **Body**
4. เลือก **raw** และเปลี่ยนเป็น **JSON**
5. ใส่ข้อมูล:
```json
{
  "completed": true
}
```
6. กด **Send**

#### DELETE - ลบ Task
1. เลือก method: `DELETE`
2. URL: `http://localhost:3000/tasks/1`
3. กด **Send**

---

## 📖 อธิบายโค้ดสำคัญ

### TasksController (`tasks.controller.ts`)
```typescript
@Controller('tasks')  // กำหนด route prefix เป็น /tasks
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}
  
  @Get()  // GET /tasks
  findAll() {
    return this.tasksService.findAll();
  }
  
  @Post()  // POST /tasks
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }
}
```

**อธิบาย:**
- `@Controller('tasks')` - กำหนดว่า endpoints ทั้งหมดเริ่มต้นด้วย `/tasks`
- `@Get()` - รับ HTTP GET request
- `@Post()` - รับ HTTP POST request
- `@Body()` - ดึงข้อมูลจาก request body

### TasksService (`tasks.service.ts`)
```typescript
@Injectable()  // ทำให้สามารถ inject เข้าไปใน class อื่นได้
export class TasksService {
  private tasks: Task[] = [];  // เก็บข้อมูลใน memory
  
  findAll(): Task[] {
    return this.tasks;
  }
  
  create(createTaskDto: CreateTaskDto): Task {
    const newTask = {
      id: String(this.idCounter++),
      ...createTaskDto,
      completed: createTaskDto.completed || false,
      createdAt: new Date(),
    };
    this.tasks.push(newTask);
    return newTask;
  }
}
```

**อธิบาย:**
- `@Injectable()` - ทำให้ NestJS สามารถ inject service นี้ได้
- `private tasks: Task[]` - เก็บข้อมูลใน array (ในการใช้งานจริงควรใช้ database)
- Business logic ทั้งหมดอยู่ใน service

---

## 🎓 สิ่งที่เรียนรู้จากโปรเจคนี้

1. ✅ **โครงสร้างของ NestJS** - Modules, Controllers, Services
2. ✅ **การสร้าง REST API** - GET, POST, PATCH, DELETE
3. ✅ **Dependency Injection** - การ inject services
4. ✅ **DTOs** - การ validate ข้อมูล
5. ✅ **Decorators** - @Controller, @Get, @Post, @Body, @Param

---

## 🔥 คำสั่งที่ใช้บ่อย

```bash
# รันในโหมด development (auto-reload เมื่อแก้ไขโค้ด)
npm run start:dev

# รันในโหมด production
npm run start:prod

# Build โปรเจค
npm run build

# รัน tests
npm run test

# ดู code formatting
npm run format

# ตรวจสอบ linting
npm run lint
```

---

## 📚 เรียนรู้เพิ่มเติม

- [NestJS Documentation](https://docs.nestjs.com/)
- [NestJS First Steps](https://docs.nestjs.com/first-steps)
- [NestJS Controllers](https://docs.nestjs.com/controllers)
- [NestJS Providers](https://docs.nestjs.com/providers)

---

## 🎯 ขั้นตอนต่อไป

หลังจากเข้าใจพื้นฐานแล้ว ลองศึกษาเพิ่มเติม:

1. **Database Integration** - เชื่อมต่อกับ PostgreSQL, MongoDB
2. **Validation** - ใช้ `class-validator` สำหรับ validate ข้อมูล
3. **Authentication** - JWT, Passport
4. **Testing** - Unit tests, E2E tests
5. **Documentation** - Swagger/OpenAPI

---

## 🧪 การทดสอบ (Testing)

โปรเจคนี้มี Unit Tests และ E2E Tests ครบถ้วน

### รัน Tests

```bash
# รัน Unit tests
npm run test

# รัน E2E tests  
npm run test:e2e

# รัน tests พร้อม coverage report
npm run test:cov
```

### โครงสร้าง Tests

```
src/
├── tasks/
│   ├── tasks.service.spec.ts      # Unit tests สำหรับ TasksService
│   └── tasks.controller.spec.ts   # Unit tests สำหรับ TasksController
├── blogs/
│   ├── blogs.service.spec.ts      # Unit tests สำหรับ BlogsService
│   └── blogs.controller.spec.ts   # Unit tests สำหรับ BlogsController
test/
└── app.e2e-spec.ts                # E2E tests สำหรับทุก API endpoints
```

### Test Coverage

**Unit Tests (46 tests):**
- ✅ TasksService - 9 tests
- ✅ TasksController - 5 tests  
- ✅ BlogsService - 11 tests (รวม pagination และ bulk delete)
- ✅ BlogsController - 5 tests
- ✅ AppController - 16 tests

**E2E Tests (14 tests):**
- ✅ Tasks API - 6 scenarios
- ✅ Blogs API - 7 scenarios (รวม pagination และ bulk delete)

### ตัวอย่าง Test Cases

**Unit Test Example (TasksService):**
```typescript
it('ควรสร้าง task ใหม่พร้อม ID และ createdAt', () => {
  const dto = { title: 'New Task', description: 'Description' };
  const result = service.create(dto);
  
  expect(result.id).toBeDefined();
  expect(result.createdAt).toBeInstanceOf(Date);
});
```

**E2E Test Example (Blogs API):**
```typescript
it('/blogs?page=1&limit=2 (GET) - ควรทำ pagination ถูกต้อง', async () => {
  const response = await request(app.getHttpServer())
    .get('/blogs?page=1&limit=2')
    .expect(200);
    
  expect(response.body.data).toHaveLength(2);
  expect(response.body.page).toBe(1);
  expect(response.body.limit).toBe(2);
});
```

---

## 💬 สรุป

โปรเจคนี้แสดงให้เห็นพื้นฐานของ NestJS ผ่านตัวอย่าง:

### 📋 Tasks API
- CRUD operations พื้นฐาน (Create, Read, Update, Delete)
- ตัวอย่างการใช้งาน NestJS แบบง่าย

### 📝 Blogs API  
- CRUD operations ขั้นสูง
- **Pagination** - แบ่งหน้าข้อมูล (page, limit, totalPages)
- **Bulk Delete** - ลบหลายรายการพร้อมกัน
- ตัวอย่างการจัดการข้อมูลที่ซับซ้อนขึ้น

**คุณสมบัติทั้งหมด:**
- ใช้โครงสร้างที่ถูกต้องตาม NestJS best practices
- มี comments อธิบายโค้ดเป็นภาษาไทยทุกส่วน
- พร้อมใช้งานและขยายต่อได้ทันที

**Happy Coding! 🚀**
