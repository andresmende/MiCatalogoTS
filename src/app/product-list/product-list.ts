import { Component , Input, Output, EventEmitter} from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Product } from '../product.interface';


@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
})
export class ProductList {

  
  @Input() products: Product[] = [];
 
  @Output() productDeleted = new EventEmitter<number>();

  
  deleteProduct(id: number): void {
    this.productDeleted.emit(id);
  }
}
