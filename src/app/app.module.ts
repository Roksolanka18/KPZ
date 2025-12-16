import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // Зазвичай потрібен для служб

// Імпортуйте ваші елементи з Частини 1
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module'; // Ми перейменуємо AppRoutes на AppRoutingModule
import { TitleCasePipe } from './shared/pipes/title-case-pipe'; // Якщо ви генерували
import { HighlightDirective } from './shared/directives/highlight.directive'; // Якщо ви генерували
import { HomeComponent } from './home/home.component'; // Якщо ви генерували

@NgModule({
  // Оголошення всіх компонентів, каналів, директив, які належать цьому модулю
  declarations: [
    AppComponent,
    TitleCasePipe,
    HighlightDirective,
    HomeComponent
  ],
  // Імпорт модулів (стандартних і модулів маршрутизації)
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule // Ми перейменуємо AppRoutes на AppRoutingModule
  ],
  // Реєстрація служб (залишаємо порожнім, бо служби реєструються через `providedIn: 'root'`)
  providers: [],
  // Компонент, з якого починається запуск
  bootstrap: [AppComponent]
})
export class AppModule { }