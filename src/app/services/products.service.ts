import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/Product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  constructor(private http:HttpClient) { }

  getMongodata():Observable<Product[]>{
    const url = 'https://node-product-api-8r9t.onrender.com/api/products'
    return this.http.get<Product[]>(url)
  }
  
  // getData(){
  //   const url = 'https://dummyjson.com/products'
  //   return this.http.get(url)
  // }

  postMongoData(product:Product):Observable<Product>{
    const url = "https://node-product-api-8r9t.onrender.com/api/products"
    return this.http.post<Product>(url,product);
  }

  deleteMongoData(id:string):Observable<Product>{
    const url = "https://node-product-api-8r9t.onrender.com/api/products"
    return this.http.delete<Product>(url + "/" + id)
  }

  getSelectedProduct(id:string):Observable<Product>{
    const url = "https://node-product-api-8r9t.onrender.com/api/products"
    return this.http.get<Product>(url + "/" + id)
  }
  updateProduct(product:Product):Observable<Product>{
    const url = "https://node-product-api-8r9t.onrender.com/api/products"
    return this.http.put<Product>(url + "/" + product._id, product)
  }
}
