import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Iproducts } from '../../Interface/iproducts';
import { Subscription } from 'rxjs';
import { Dataproducts } from '../../services/dataproducts';

@Component({
  selector: 'app-recommendation',
  imports: [],
  templateUrl: './recommendation.component.html',
  styleUrl: './recommendation.component.css',
})
export class RecommendationComponent implements OnInit, OnDestroy {
  productList: Iproducts[] = [];
  producrSub!: Subscription;
  private readonly dataproducts = inject(Dataproducts);

  ngOnInit(): void {
    this.getProductsdata();
  }

  getProductsdata(): void {
    this.producrSub = this.dataproducts.getAllproducts().subscribe({
      next: (res) => {
        this.productList = res;
        console.log(res);
      },
    });
  }

  ngOnDestroy(): void {
    this.producrSub?.unsubscribe();
  }
}
