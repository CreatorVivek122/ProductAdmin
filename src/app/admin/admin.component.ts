import { Component, Input } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { Product } from '../models/Product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {
  @Input() title = '';
  products: Product[] = [];
  selectedProduct: Product | undefined;

  constructor(private productService: ProductsService) {}

  ngOnInit() {
    this.getProducts();
  }

  productTrackBy(index: number, item: any) {
    return item._id || item.id || index;
  }

  getProducts() {
    this.productService.getMongodata().subscribe((data: Product[]) => {
      console.log(data);
      this.products = data;
    });
  }

  addProduct(product: Product) {
    if (!this.selectedProduct) {
      this.productService.postMongoData(product).subscribe((data: Product) => {
        console.log(data);
        if (data) {
          this.getProducts();
          this.selectedProduct = undefined;
        }
      });
    } else {
      const selectedData = { ...product, _id: this.selectedProduct._id };
      this.productService.updateProduct(selectedData).subscribe((data) => {
        console.log(data);
        if (data) {
          this.getProducts();
          this.selectedProduct = undefined;
        }
      });
    }
  }

  selecteProduct(id: string) {
    this.productService.getSelectedProduct(id).subscribe((data: Product) => {
      console.log(data);
      this.selectedProduct = data;
    });
  }

  deleteData(id: string) {
    this.productService.deleteMongoData(id).subscribe((data: Product) => {
      console.log(data);
      if (data) {
        this.getProducts();
      }
    });
  }

  // helper to reset the form + selectedProduct
  resetForm(form: any) {
    form.resetForm();
    this.selectedProduct = undefined;
  }
}
