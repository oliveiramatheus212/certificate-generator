import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './_components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('certificate-generator');
  showNavbar: boolean = false;

  toggleNavbar() {
    this.showNavbar = !this.showNavbar;
    console.log('A Navbar está: ', this.showNavbar);
  }
}
