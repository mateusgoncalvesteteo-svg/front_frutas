import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FrutasService } from '../../services/frutas.service';
import { Fruta } from '../../models/fruta';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';

interface FiltroFrutas {
  name: string;
  category: string;
}

@Component({
  selector: 'app-lista-frutas',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    RouterLink,
    CurrencyPipe,
    UpperCasePipe,
  ],
  templateUrl: './lista-frutas.html',
  styleUrl: './lista-frutas.css',
})
export class ListaFrutas implements OnInit {
  private frutasService = inject(FrutasService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  displayedColumns = ['name', 'category', 'price', 'acoes'];
  dataSource = new MatTableDataSource<Fruta>([]);
  carregando = signal(true);

  filtroNome = '';
  filtroCategoria = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.dataSource.filterPredicate = (fruta: Fruta, rawFilter: string) => {
      const filtro: FiltroFrutas = JSON.parse(rawFilter);
      const nomeOk =
        !filtro.name || fruta.name.toLowerCase().includes(filtro.name.toLowerCase());
      const categoriaOk =
        !filtro.category ||
        fruta.category.toLowerCase().includes(filtro.category.toLowerCase());
      return nomeOk && categoriaOk;
    };

    this.frutasService.list().subscribe({
      next: (frutas) => {
        this.dataSource.data = frutas;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.aplicarFiltroNoDataSource();
        this.carregando.set(false);
      },
      error: () => {
        this.carregando.set(false);
        this.mostrar('Erro ao carregar as frutas.');
      },
    });

    this.route.queryParamMap.subscribe((params) => {
      this.filtroNome = params.get('name') ?? '';
      this.filtroCategoria = params.get('category') ?? '';
      this.aplicarFiltroNoDataSource();
    });
  }

  onFiltroNomeChange(valor: string) {
    this.filtroNome = valor;
    this.atualizarUrl({ name: valor.trim() || null });
  }

  onFiltroCategoriaChange(valor: string) {
    this.filtroCategoria = valor;
    this.atualizarUrl({ category: valor.trim() || null });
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

  private atualizarUrl(novosParams: Record<string, string | null>) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: novosParams,
      queryParamsHandling: 'merge',
    });
  }

  private aplicarFiltroNoDataSource() {
    this.dataSource.filter = JSON.stringify({
      name: this.filtroNome.trim(),
      category: this.filtroCategoria.trim(),
    } satisfies FiltroFrutas);

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  private mostrar(mensagem: string) {
    this.snackBar.open(mensagem, 'Fechar', { duration: 3000 });
  }
}