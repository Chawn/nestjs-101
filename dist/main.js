"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = new swagger_1.DocumentBuilder()
        .setTitle('NestJS 101 API')
        .setDescription('REST API สำหรับจัดการ Tasks และ Blogs')
        .setVersion('1.0')
        .addTag('tasks', 'API สำหรับจัดการ Tasks')
        .addTag('blogs', 'API สำหรับจัดการ Blogs พร้อม Pagination')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    await app.listen(3000);
    console.log('🚀 Application is running on: http://localhost:3000');
    console.log('📚 Swagger documentation: http://localhost:3000/api');
}
bootstrap();
//# sourceMappingURL=main.js.map