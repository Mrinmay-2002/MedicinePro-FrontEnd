import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MedicineApiService {

  constructor() { }

  private http:HttpClient=inject(HttpClient)



  AddMedicine(minfo:any){
    return this.http.post("https://medicinedb-3dmc.onrender.com/api/medicines/add",minfo)
  }

  GetMedicine(){
    return this.http.get("https://medicinedb-3dmc.onrender.com/api/medicines/all")
  }

  UpdateMedicine(mid:any,minfo:any){
    return this.http.put("https://medicinedb-3dmc.onrender.com/api/medicines/update"+mid,minfo)
  }

  DeleteMedicine(mid:any){
    return this.http.delete("https://medicinedb-3dmc.onrender.com/api/medicines/delete"+mid)
  }
}
