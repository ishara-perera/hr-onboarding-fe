import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {EmployeeService} from '../../services/employee.service';
import {Router} from '@angular/router';
import {futureDateValidator} from '../../../shared/validators/date.validator';
import {ApiResponse, Employee} from '../../models/employee.model';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-employee-form',
  imports: [
    ReactiveFormsModule,
    NgForOf
  ],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {

  form!: FormGroup;
  departments: string[] = [];
  jobTitles: string[] = [];
  submitted!: boolean

  private fb = inject(FormBuilder);
  private employeeService = inject(EmployeeService);
  private router = inject(Router);


  initForm() {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      employeeDetails: this.fb.group({
        department: ['', Validators.required],
        jobTitle: ['', Validators.required],
        joinDate: ['', [Validators.required, futureDateValidator()]]
      })
    })
  }

  loadLookupData() {
    this.employeeService.getDepartments().subscribe((response: ApiResponse<string[]>) => {
      this.departments = response.data;
    });

    this.employeeService.getJobTitles().subscribe((response: ApiResponse<string[]>) => {
      this.jobTitles = response.data;
    })
  }

  ngOnInit() {
    this.initForm();
    this.loadLookupData();
  }

  get employeeDetails() {
    return this.form.get('employeeDetails') as FormGroup
  }

  onSubmit(): void {
    this.submitted = true;

    if(this.form.valid) {
      this.employeeService.registerEmployee(this.form.value).subscribe((response: ApiResponse<Employee>)=> {
        if(response.status){
          this.form.reset();
          this.router.navigate(['/employees']);
        } else {
          console.error('Registration failed:', response.message);
        }
      });
    }
  }

}
