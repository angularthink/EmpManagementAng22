import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { EmployeeModel } from '../model/classes/employee.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class EmployeeService {

    http = inject(HttpClient);

    constructor() { }

    OnCreateEmployee(obj: EmployeeModel): Observable<EmployeeModel> {
        return this.http.post<EmployeeModel>(environment.API_URL + "CreateEmployee", obj);
    }

}
