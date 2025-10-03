import { Component } from '@angular/core';
import { AutoresComponent } from '../autores/autores.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AutoresComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
