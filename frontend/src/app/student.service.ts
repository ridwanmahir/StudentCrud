import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface Student {
  studentid: number;
  studName: string;
  mobileNo: string;
  email: string;
  city: string | null;
  state: string | null;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);

  // Student.api (Visual Studio) runs on http://localhost:5150 (see launchSettings.json).
  // Route comes from [Route("api/[controller]")] on StudentMasterController.
  private apiUrl = 'http://localhost:5150/api/StudentMaster';

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  getStudent(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/${id}`);
  }

  addStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  updateStudent(id: number, student: Student): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, student);
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
