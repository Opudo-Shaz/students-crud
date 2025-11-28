import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from './students.service';
import { Student } from './students.model';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.component.html',
  styleUrls: ['./students.css']
})
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  selected: Student | null = null;
  newStudent: Student = { id: 0, name: '', email: '', course: '' };

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.students = this.studentService.getAll();
  }

  edit(student: Student) {
    this.selected = { ...student };
  }

  save() {
    if (this.selected) {
      this.studentService.update(this.selected);
      this.selected = null;
    }
    this.students = this.studentService.getAll();
  }

  add() {
    this.studentService.add({ ...this.newStudent });
    this.newStudent = { id: 0, name: '', email: '', course: '' };
    this.students = this.studentService.getAll();
  }

  delete(id: number) {
    this.studentService.delete(id);
    this.students = this.studentService.getAll();
  }
}
