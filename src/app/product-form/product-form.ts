import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../product.interface';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css'],
})
export class ProductForm {

  newProduct: Omit<Product, 'id'> = { name: '', price: 0 };

  
  @Output() productCreated = new EventEmitter<Omit<Product, 'id'>>();

  addProduct(): void {
   
    if (this.newProduct.name.trim() && this.newProduct.price > 0) {
     
      this.productCreated.emit(this.newProduct);

     
      this.newProduct = { name: '', price: 0 };
    } else {
      alert('Por favor, ingresa un nombre o un precio válido (> 0).');
    }
  }
}
