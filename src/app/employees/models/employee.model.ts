export interface EmployeeDetailsDto {
  department: string
  jobTitle: string
  joinDate: string
}


export interface Employee {
  employeeID: string
  firstName: string
  lastName: string
  employmentDetails: EmployeeDetailsDto
}

export interface ApiResponse<T> {
  data: T
  message: string
  status: boolean
}
