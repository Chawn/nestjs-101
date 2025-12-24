"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
let TasksService = class TasksService {
    tasks = [];
    idCounter = 1;
    findAll() {
        return this.tasks;
    }
    findOne(id) {
        const task = this.tasks.find((task) => task.id === id);
        if (!task) {
            throw new common_1.NotFoundException(`ไม่พบ Task ที่มี ID: ${id}`);
        }
        return task;
    }
    create(createTaskDto) {
        const newTask = {
            id: String(this.idCounter++),
            title: createTaskDto.title,
            description: createTaskDto.description,
            completed: createTaskDto.completed || false,
            createdAt: new Date(),
        };
        this.tasks.push(newTask);
        return newTask;
    }
    update(id, updateTaskDto) {
        const task = this.findOne(id);
        if (updateTaskDto.title !== undefined) {
            task.title = updateTaskDto.title;
        }
        if (updateTaskDto.description !== undefined) {
            task.description = updateTaskDto.description;
        }
        if (updateTaskDto.completed !== undefined) {
            task.completed = updateTaskDto.completed;
        }
        return task;
    }
    remove(id) {
        const index = this.tasks.findIndex((task) => task.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException(`ไม่พบ Task ที่มี ID: ${id}`);
        }
        this.tasks.splice(index, 1);
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)()
], TasksService);
//# sourceMappingURL=tasks.service.js.map