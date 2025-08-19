import { Component, inject, OnInit } from '@angular/core';
import { Medicines } from '../MODEL/user';
import { MedicineApiService } from '../medicine-api.service';

@Component({
  selector: 'app-medicine',
  standalone: false,
  templateUrl: './medicine.component.html',
  styleUrl: './medicine.component.css'
})
export class MedicineComponent implements OnInit{

public myForm:Medicines=new Medicines("","",0,"")
private myApi:MedicineApiService=inject(MedicineApiService)



public MedicineList:any=[]

  ngOnInit(): void {

    this.myApi.GetMedicine().subscribe((res:any)=>{
    this.MedicineList=res
    console.log(this.MedicineList)

    })
    
    
  }

  public selectMedicine:any=[]

  onSelect(mid:any){
    console.log(mid)
    this.selectMedicine=this.MedicineList.find((mObj:any)=>{
      if(mid==mObj.id){
        return mObj
      }
    })
    console.log(this.selectMedicine)

    this.myForm=new Medicines(this.selectMedicine.medicine_name,this.selectMedicine.medicine_comp,this.selectMedicine.medicine_price,this.selectMedicine.used_for)
  }

  onUpdate(){
    let mid=this.selectMedicine.id

    var dataToUpdate={
      "medicine_id":mid,
      "medicine_name":this.myForm.medicine_name,
      "medicine_comp":this.myForm.medicine_comp,
      "medicine_price":this.myForm.medicine_price,
      "used_for":this.myForm.used_for
    }
    this.myApi.UpdateMedicine(mid,dataToUpdate).subscribe((res:any)=>{
      if(!res){
        alert("error")
      }else{
        alert("one medicine has been updated successfully")
      }
    })
  }

  onDelete(){
    let mid=this.selectMedicine.id
    this.myApi.DeleteMedicine(mid).subscribe((res:any)=>{
      if(!res){
        alert("error")
      }else{
        alert("one medicine has been deleted successfully")
      }
    })
  }







public generateMedicineId(){
  return "med-"+Math.floor(Math.random()*9999)+Date.now()
}
  onSubmit(){
    console.log(this.myForm)

    var dataToAdd={
      "medicine_id":this.generateMedicineId(),
      "medicine_name":this.myForm.medicine_name,
      "medicine_comp":this.myForm.medicine_comp,
      "medicine_price":this.myForm.medicine_price,
      "used_for":this.myForm.used_for
    }
    this.myApi.AddMedicine(dataToAdd).subscribe((res:any)=>{
      if(!res){
        alert("error")
      }else{
        alert("one medicine has been added successfully")
      }
    })
  }
}
