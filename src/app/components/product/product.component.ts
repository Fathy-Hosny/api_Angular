
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Dataproducts } from '../../services/dataproducts';
import { Iproducts } from '../../Interface/iproducts';
import { Subscription } from 'rxjs';
import { RecommendationComponent } from "../recommendation/recommendation.component";

@Component({
  selector: 'app-product',
  imports: [RecommendationComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit , OnDestroy {

  productList:Iproducts[]=[]
  producrSub!:Subscription;
private readonly dataproducts=inject(Dataproducts)

ngOnInit(): void {
  this.getProductsdata();
}


getProductsdata():void{
this.producrSub=  this.dataproducts.getAllproducts().subscribe({
    next:(res)=>{
this.productList=res; 
console.log(res);

    },
 
  })
}
ngOnDestroy(): void {

    this.producrSub?.unsubscribe();


}

}
