import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./features/Header/header";
import { Hero } from "./features/Hero/hero";
import { Projects } from "./features/Projects/project";
import { Technology } from "./features/Technology/technology";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, Hero, Projects, Technology],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Portfolio');
}
