import { Injectable } from '@angular/core';
import { Student } from './students.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com', course: 'Math' },
    { id: 2, name: 'Bob', email: 'bob@example.com', course: 'Science' }
  ];

  getAll() {
    return [...this.students];
  }

  getById(id: number) {
    return this.students.find(s => s.id === id);
  }

  add(student: Student) {
    student.id = Date.now();
    this.students.push(student);
  }

  update(updated: Student) {
    const index = this.students.findIndex(s => s.id === updated.id);
    if (index !== -1) this.students[index] = updated;
  }

  delete(id: number) {
    this.students = this.students.filter(s => s.id !== id);
  }
}
