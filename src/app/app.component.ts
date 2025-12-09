import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ProductComponent } from "./product/product.component";
import { AdminComponent } from "./admin/admin.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AdminComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'day10';
}
