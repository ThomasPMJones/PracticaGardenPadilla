import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Header } from './components/header/header';
import { Historia } from './components/historia/historia';
import { Mision } from './components/mision/mision';
import { Personal } from './components/personal/personal';
import { Formulario } from './components/formulario/formulario';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [

    Navbar,
    Header,
    Historia,
    Mision,
    Personal,
    Formulario,
    Footer
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [Navbar, Header, Historia, Mision, Personal, Formulario, Footer]
})
export class AppModule { }
