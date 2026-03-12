import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
@Component({
  selector: 'app-galeria',
  standalone: true,
  templateUrl: './galeria.html',
  styleUrls: ['./galeria.css'],
  imports: [NgFor]
})
export class GaleriaComponent {
  categoriaSeleccionada = "todas";
  clubSeleccionado = "todos";
  imagenes = [
    
    {
      url: "imagenes/EscudoCruzAzul.jpg",
      categoria: "escudo",
      club: "Cruz Azul"
    },
    {
      url: "imagenes/EstadioToluca.jpg",
      categoria: "estadio",
      club: "Toluca"
    },
    {
      url: "imagenes/EscudoToluca.jpg",
      categoria: "escudo",
      club: "Toluca"
    },
    {
      url: "imagenes/Estadiochivas.jpg",
      categoria: "estadio",
      club: "Guadalajara"
    },
    {
      url: "imagenes/EscudoChivas.jpg",
      categoria: "escudo",
      club: "Guadalajara"
    },
    {
      url: "imagenes/EstadioPachuca.jpg",
      categoria: "estadio",
      club: "Pachuca"
    },
    {
      url: "imagenes/EscudoPachuca.jpg",
      categoria: "escudo",
      club: "Pachuca"
    },
    {
      url: "imagenes/EstadioPumas.jpg",
      categoria: "estadio",
      club: "Pumas"
    },
    {
      url: "imagenes/EscudoPumas.jpg",
      categoria: "escudo",
      club: "Pumas"
    },
    {
      url: "imagenes/EstadioTigres.jpg",
      categoria: "estadio",
      club: "Tigres"
    },
    {
      url: "imagenes/EscudoTigres.jpg",
      categoria: "escudo",
      club: "Tigres"
    },
    {
      url: "imagenes/EstadioAtlas.jpg",
      categoria: "estadio",
      club: "Atlas"
    },
    {
      url: "imagenes/EscudoAtlas.jpg",
      categoria: "escudo",
      club: "Atlas"
    },
    {
      url: "imagenes/EstadioAmerica.jpg",
      categoria: "estadio",
      club: "America"
    },
    {
      url: "imagenes/EscudoAmerica.jpg",
      categoria: "escudo",
      club: "America"
    },
    {
      url: "imagenes/EstadioMonterrey.jpg",
      categoria: "estadio",
      club: "Monterrey"
    },
    {
      url: "imagenes/EscudoMonterrey.jpg",
      categoria: "escudo",
      club: "Monterrey"
    },
    {
      url: "imagenes/EstadioPuebla.jpg",
      categoria: "estadio",
      club: "Puebla"
    },
    {
      url: "imagenes/EscudoPuebla.jpg",
      categoria: "escudo",
      club: "Puebla"
    },
    {
      url: "imagenes/EstadioAtleticoSanLuis.jpg",
      categoria: "estadio",
      club: "Atletico San Luis"
    },
    {
      url: "imagenes/EscudoAtleticoSanLuis.jpg",
      categoria: "escudo",
      club: "Atletico San Luis"
    },
    {
      url: "imagenes/EstadioJuarez.jpg",
      categoria: "estadio",
      club: "Juarez"
    },
    {
      url: "imagenes/EscudoJuarez.png",
      categoria: "escudo",
      club: "Juarez"
    },
    {
      url: "imagenes/EstadioLeon.jpg",
      categoria: "estadio",
      club: "Leon"
    },
    {
      url: "imagenes/EscudoLeon.jpg",
      categoria: "escudo",
      club: "Leon"
    },
    {
      url: "imagenes/EstadioMazatlan.jpg",
      categoria: "estadio",
      club: "Mazatlan"
    },
    {
      url: "imagenes/EscudoMazatlan.jpg",
      categoria: "escudo",
      club: "Mazatlan"
    },
    {
      url: "imagenes/EstadioTijuana.jpg",
      categoria: "estadio",
      club: "Tijuana"
    },
    {
      url: "imagenes/EscudoTijuana.jpg",
      categoria: "escudo",
      club: "Tijuana"
    },
    {
      url: "imagenes/EstadioNecaxa.jpg",
      categoria: "estadio",
      club: "Necaxa"
    },
    {
      url: "imagenes/EscudoNecaxa.jpg",
      categoria: "escudo",
      club: "Necaxa"
    },
    {
      url: "imagenes/EstadioQueretaro.jpg",
      categoria: "estadio",
      club: "Querétaro"
    },
    {
      url: "imagenes/EscudoQueretaro.png",
      categoria: "escudo",
      club: "Querétaro"
    },
    {
      url: "imagenes/EstadioSantos.jpg",
      categoria: "estadio",
      club: "Santos Laguna"
    },
    {
      url: "imagenes/escudosantos.jpg",
      categoria: "escudo",
      club: "Santos Laguna"
    }
  ];
  clubes = [...new Set(this.imagenes.map(img => img.club))];
  //funcion para cambiar categoria
  cambiarCategoria(cat:string){

    this.categoriaSeleccionada = cat;
    this.clubSeleccionado = "todos";
  }
  //funcion para seleccionar club
  seleccionarClub(club:string){
    this.clubSeleccionado =club;
  }

  //funcion para filtrar imagenes
  imagenesFiltradas(){
  let resultado = this.imagenes;
  if(this.categoriaSeleccionada !== "todas"){
    resultado = resultado.filter(img => img.categoria === this.categoriaSeleccionada);
  }
  if(this.clubSeleccionado !== "todos"){
    resultado = resultado.filter(img => img.club === this.clubSeleccionado);
  }
  return resultado;
  }
}