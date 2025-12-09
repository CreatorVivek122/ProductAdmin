import { Component } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

  products:any
  constructor(private productService:ProductsService){}

  // ngOnInit(){
  //   this.productService.getData().subscribe((data:any)=>{
  //     // console.log(data);
  //     this.products =data.products
      
  //   })
  // }

}
