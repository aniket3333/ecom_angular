import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  userName = 'Welcome back 👋';

  categories = [
    { id: 1, name: 'Electronics', icon: 'bi-phone' },
    { id: 2, name: 'Fashion', icon: 'bi-bag' },
    { id: 3, name: 'Home & Kitchen', icon: 'bi-house' },
    { id: 4, name: 'Sports', icon: 'bi-trophy' }
  ];

 products = [
  {
    name: 'iPhone 15 Pro',
    price: 129999,
    category: 'Electronics',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyMMbLzKIHJpq2q2bUZq197DLbz3rCZ4rqaw&s'
  },
  {
    name: 'Nike Running Shoes',
    price: 6999,
    category: 'Sports',
    image: 'https://m.media-amazon.com/images/I/614aiM56siL._AC_UY1000_.jpg'
  },
  {
    name: 'Smart Watch',
    price: 4999,
    category: 'Electronics',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUf6k7hwErcDYxY86JzQtcajXeeOHmhYzBVA&s'
  },
  {
    name: 'Modern Chair',
    price: 8999,
    category: 'Home & Kitchen',
    image: 'https://www.shutterstock.com/image-photo/modern-neutral-armchair-featuring-rich-260nw-2600728831.jpg'
  }
];

}
