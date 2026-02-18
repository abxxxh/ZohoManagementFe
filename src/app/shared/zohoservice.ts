import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Zohoservice {

  apiUrl = 'https://localhost:44319/api/Zoho'; 

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<{ success: boolean; message: string; data: any[] }> {
  return this.http.get<{ success: boolean; message: string; data: any[] }>(this.apiUrl);
}
  getUsersById(id:number):Observable<any>{
        return this.http.get<any>(`${this.apiUrl}/${id}`)
  }
  addNewUser(user:any):Observable<any>{
    return this.http.post<any>(`${this.apiUrl}`,user)
  }
  UpdateaUser(id: number, user: any) {
  return this.http.put<any>(`${this.apiUrl}/${id}`, user);
}

  deleteUser(id:number):Observable<any>{

    return this.http.delete<any>(`${this.apiUrl}/${id}`)
  }




}