import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardComponent } from "./card/card.component";
import { TwoWayDataBindingComponent } from "./two-way-data-binding/two-way-data-binding.component";

@Component({
  selector: 'app-root',
  imports: [ TwoWayDataBindingComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'first-angular-project';
}
      