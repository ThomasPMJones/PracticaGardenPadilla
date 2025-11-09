import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {



  btnNav = [

{

titulo: "Nuestra historia",

ref: "#historia"

},

{

titulo: "Conócenos",

ref: "#mision"

},

{

titulo: "Nuestro personal",

ref: "#personal"

},

{

titulo: "Contáctanos",

ref: "#formulario"

},

{

titulo: "Ubícanos",

ref: "#lugar"

}

  ]

}
