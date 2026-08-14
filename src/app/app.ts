import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';


@Component({
  selector: 'app-root',
  imports: [
    CommonModule

  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
    //Instanciar a biblioteca HTTP CLIENT
    private http = inject(HttpClient);

    //Variável signal para armazenar o resultado da consulta
    planos = signal<any[]>([]);

    //Função reservada do angular que é executada
    //quando o componente é inicializado
    ngOnInit() {
      //Fazendo uma chamada HTTP GET para a API de consulta de planos
      this.http.get('http://localhost:8081/api/v1/planos')
        .subscribe((consulta) => { 
        //Armazenar o resultado da consulta na variável signal
          this.planos.set(consulta as any[]);
        });
    }

}
