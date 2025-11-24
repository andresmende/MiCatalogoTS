import { Component } from '@angular/core';
import { Product } from './product.interface';
import { ProductForm } from './product-form/product-form';
import { ProductList } from './product-list/product-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ProductForm, ProductList,
    CommonModule],
    standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  
  products: Product[] = [];
  private nextId: number = 1;

  
  handleProductCreation(newProductData: Omit<Product, 'id'>): void {
    const newProduct: Product = {
      ...newProductData,
      id: this.nextId++ 
    };
    
    this.products = [...this.products, newProduct];
    console.log('Producto agregado:', newProduct);
  }

 
  handleProductDeletion(idToDelete: number): void {
    
    this.products = this.products.filter(product => product.id !== idToDelete);
    console.log(`Producto con ID ${idToDelete} eliminado.`);
  }
}
