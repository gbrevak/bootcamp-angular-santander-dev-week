import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from "./components/card/card";
import { Home } from './pages/home/home';
import { LogoWhiteComponent } from '../assets/svgs/logo-white/logo-white.component';
import { CardBox } from "./components/card-box/card-box";

@Component({
  selector: 'app-root',
  imports: [Card, Home, LogoWhiteComponent, CardBox],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto-santander');
}
