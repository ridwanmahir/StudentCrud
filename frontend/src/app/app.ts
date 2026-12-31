import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student, StudentService } from './student.service';

const emptyStudent = (): Student => ({
  studentid: 0,
  studName: '',
  mobileNo: '',
  email: '',
  city: '',
  state: ''
});

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private studentService = inject(StudentService);
  // Angular 21 is zoneless by default, so refresh the view after async HTTP responses.
  private cdr = inject(ChangeDetectorRef);

  students: Student[] = [];
  student: Student = emptyStudent();
  isEdit = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadStudents();
  }

  // READ (list)
  loadStudents(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage =
          'Could not load students. Is Student.api running on http://localhost:5150 ?';
        this.cdr.detectChanges();
      }
    });
  }

  // CREATE or UPDATE
  saveStudent(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const request: import('rxjs').Observable<unknown> = this.isEdit
      ? this.studentService.updateStudent(this.student.studentid, this.student)
      : this.studentService.addStudent({ ...this.student, studentid: 0 });

    request.subscribe({
      next: () => {
        this.successMessage = this.isEdit
          ? 'Student updated successfully.'
          : 'Student added successfully.';
        this.resetForm();
        this.cdr.detectChanges();
        this.loadStudents();
      },
      error: () => {
        this.errorMessage = 'Save failed. Check the API is running and the data is valid.';
        this.cdr.detectChanges();
      }
    });
  }

  editStudent(student: Student): void {
    this.student = { ...student, city: student.city ?? '', state: student.state ?? '' };
    this.isEdit = true;
    this.successMessage = '';
    this.errorMessage = '';
  }

  // DELETE
  deleteStudent(studentId: number): void {
    if (!confirm('Are you sure you want to delete this student?')) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';
    this.studentService.deleteStudent(studentId).subscribe({
      next: () => {
        this.successMessage = 'Student deleted successfully.';
        if (this.isEdit && this.student.studentid === studentId) {
          this.resetForm();
        }
        this.cdr.detectChanges();
        this.loadStudents();
      },
      error: () => {
        this.errorMessage = 'Delete failed. Check the API is running.';
        this.cdr.detectChanges();
      }
    });
  }

  resetForm(): void {
    this.student = emptyStudent();
    this.isEdit = false;
  }
}
