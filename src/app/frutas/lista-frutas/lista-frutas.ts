import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { FrutasService } from '../../services/frutas.service';
import { Fruta } from '../../models/fruta';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-lista-frutas',
  imports: [
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatButtonModule, MatIconModule, MatSnackBarModule,
    RouterLink, CurrencyPipe,
  ],
  templateUrl: './lista-frutas.html',
  styleUrl: './lista-frutas.css',
})
export class ListaFrutas implements OnInit {
  private frutasService = inject(FrutasService);
  private snackBar = inject(MatSnackBar);

  displayedColumns = ['name', 'category', 'price', 'acoes'];
  dataSource = new MatTableDataSource<Fruta>([]);
  carregando = signal(true);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.frutasService.list().subscribe({
      next: (frutas) => {
        this.dataSource.data = frutas;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.carregando.set(false);
      },
      error: () => {
        this.carregando.set(false);
        this.mostrar('Erro ao carregar as frutas.');
      },
    });
  }

  excluir(fruta: Fruta) {
    this.frutasService.delete(fruta.id).subscribe({
      next: () => {
        this.dataSource.data = this.dataSource.data.filter((f) => f.id !== fruta.id);
        this.mostrar(`${fruta.name} removida.`);
      },
      error: () => this.mostrar('Não foi possível remover a fruta.'),
    });
  }

  private mostrar(mensagem: string) {
    this.snackBar.open(mensagem, 'Fechar', { duration: 3000 });
  }
}