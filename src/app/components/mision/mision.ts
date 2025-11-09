import { Component } from '@angular/core';

@Component({
  selector: 'app-mision',
  standalone: false,
  templateUrl: './mision.html',
  styleUrl: './mision.css',
})
export class Mision {

  textos = [

{

tit: "Misión",

des: "En Kinder Cascabelito formamos niños felices, curiosos y seguros de sí mismos, a través de una educación integral que combina el aprendizaje significativo, el juego, la creatividad y los valores. Nuestro compromiso es acompañar cada etapa del desarrollo infantil con amor, respeto y un ambiente seguro donde los pequeños descubran el gusto por aprender y convivir.",

ima: "../../../../img/mision.jpg",

alt: "Misión de la empresa"

},

{

tit: "Visión",

des: "Ser un referente en educación preescolar por ofrecer experiencias de aprendizaje innovadoras y humanas que inspiren a los niños a crecer con empatía, autonomía y pensamiento crítico, preparándolos para enfrentar con alegría y confianza los retos del futuro.",

ima: "../../../../img/vision.jpg",

alt: "Visión de la empresa"

}

  ]

}
